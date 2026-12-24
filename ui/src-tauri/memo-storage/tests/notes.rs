//! Memo's journal on a device with a real storage host in this process.
use awai_app_store::{Error, KeyBox, Link, RecoveryKey, Transport};
use awai_disk_host::{handle, Caller, Options, Service};
use memo_storage::{Notes, APP};
use std::cell::RefCell;
use std::path::PathBuf;
use std::rc::Rc;
use std::sync::atomic::{AtomicUsize, Ordering};

struct State { dir: PathBuf, host: Option<Service>, key: Option<[u8; 32]> }
#[derive(Clone)]
struct Device(Rc<RefCell<State>>);
impl Drop for State {
    fn drop(&mut self) { let _ = std::fs::remove_dir_all(&self.dir); }
}
impl Device {
    fn new() -> Self {
        static N: AtomicUsize = AtomicUsize::new(0);
        let dir = std::env::temp_dir().join(format!("memo-storage-{}-{}", std::process::id(), N.fetch_add(1, Ordering::Relaxed)));
        std::fs::create_dir_all(&dir).unwrap();
        Device(Rc::new(RefCell::new(State { dir, host: None, key: None })))
    }
    fn with_drive() -> Self {
        let d = Self::new();
        d.install_drive();
        d
    }
    fn install_drive(&self) {
        let mut s = self.0.borrow_mut();
        // The filesystem of a CI container is tmpfs, which the host refuses.
        let mut o = Options::new(&s.dir.join("host"), 0);
        o.fs_type = Some("ext4".into());
        s.host = Some(Service::open(o).unwrap());
    }
    fn remove_drive(&self) {
        let mut s = self.0.borrow_mut();
        s.host = None;
        let _ = std::fs::remove_dir_all(s.dir.join("host"));
    }
    fn reinstall_memo(&self) {
        let mut s = self.0.borrow_mut();
        s.key = None;
        let _ = std::fs::remove_dir_all(s.dir.join("own"));
        let _ = std::fs::remove_file(s.dir.join("seen"));
    }
    fn memo(&self) -> Notes<Device, Device> {
        let dir = self.0.borrow().dir.clone();
        Notes::new(dir.join("own"), &dir.join("seen"), self.clone(), self.clone())
    }
}
impl Transport for Device {
    fn call(&mut self, request: &str, bytes: &[u8]) -> Result<(String, Vec<u8>), String> {
        let mut s = self.0.borrow_mut();
        Ok(handle(s.host.as_mut().ok_or("not installed")?, &Caller { app: APP, signer: "s", quota: 64 << 20 }, request, bytes))
    }
}
impl Link for Device {
    fn installed(&mut self) -> bool { self.0.borrow().host.is_some() }
}
impl KeyBox for Device {
    fn load(&mut self) -> Result<Option<RecoveryKey>, Error> { self.0.borrow().key.map(|k| RecoveryKey::from_bytes(&k)).transpose() }
    fn keep(&mut self, key: &RecoveryKey) -> Result<(), Error> { self.0.borrow_mut().key = Some(*key.as_bytes()); Ok(()) }
}
fn journal(titles: &[&str]) -> String {
    let entries: Vec<String> = titles.iter().map(|t| format!(r#"{{"a":"create-note","p":{{"body":"{t}"}},"t":"2026-12-25T00:00:00.000Z"}}"#)).collect();
    format!(r#"{{"schema":"awai.ontology-journal.v1","entries":[{}]}}"#, entries.join(","))
}
fn code<T: std::fmt::Debug>(r: Result<T, String>) -> String {
    let e = r.unwrap_err();
    let (code, sentence) = e.split_once('\n').unwrap_or((&e, "journal"));
    assert!(!sentence.is_empty());
    code.into()
}

#[test]
fn notes_move_into_awai_drive_when_it_is_installed() {
    let d = Device::new();
    assert_eq!(d.memo().read(), Ok(None));
    d.memo().write(&journal(&["a"])).unwrap();
    assert!(!d.memo().status().installed && d.memo().key_text().unwrap().is_none());
    d.install_drive();
    let mut memo = d.memo();
    assert_eq!(memo.read(), Ok(Some(journal(&["a"]))));
    memo.write(&journal(&["a", "b"])).unwrap();
    let mut again = d.memo();
    assert_eq!(again.read(), Ok(Some(journal(&["a", "b"]))));
    let status = again.status();
    assert!(status.in_storage && status.compared && status.usage.unwrap().0 > 0);
    // Without Awai Drive the old file must not come back as if it were the newest.
    d.remove_drive();
    assert_eq!(code(d.memo().read()), "storage-missing");
    assert_eq!(code(d.memo().write(&journal(&["a", "c"]))), "storage-missing");
}

#[test]
fn a_backup_and_the_key_bring_the_notes_to_another_device() {
    let (a, b) = (Device::with_drive(), Device::with_drive());
    let mut memo = a.memo();
    memo.write(&journal(&["買い物", "旅行"])).unwrap();
    let (file, key) = (memo.backup().unwrap(), memo.key_text().unwrap().unwrap());
    let mut other = b.memo();
    assert_eq!(code(other.restore(&key, false)), "backup-changed", "no file was chosen");
    other.choose_backup(file.clone());
    assert_eq!(code(other.restore("0000", false)), "key-mistyped");
    assert_eq!(code(other.restore(&RecoveryKey::from_bytes(&[1; 32]).unwrap().to_text(), false)), "wrong-key");
    assert_eq!(other.read(), Ok(None));
    other.restore(&key, false).unwrap();
    assert_eq!(b.memo().read(), Ok(Some(journal(&["買い物", "旅行"]))));
    // A second restore does not replace anything.
    let mut other = b.memo();
    other.choose_backup(file);
    assert_eq!(code(other.restore(&key, false)), "not-empty");
}

#[test]
fn a_device_that_lost_its_drive_restores_an_older_backup_after_asking() {
    let d = Device::new();
    d.memo().write(&journal(&["a"])).unwrap();
    d.install_drive();
    let mut memo = d.memo();
    memo.write(&journal(&["a", "b"])).unwrap();
    let (file, key) = (memo.backup().unwrap(), memo.key_text().unwrap().unwrap());
    memo.write(&journal(&["a", "b", "c"])).unwrap();
    d.remove_drive();
    d.install_drive();
    let mut memo = d.memo();
    assert_eq!(code(memo.read()), "rolled-back");
    memo.choose_backup(file);
    assert_eq!(code(memo.restore(&key, false)), "backup-older");
    memo.restore(&key, true).unwrap();
    assert_eq!(d.memo().read(), Ok(Some(journal(&["a", "b"]))));
}

#[test]
fn a_reinstalled_memo_asks_for_the_key_and_keeps_what_was_written_since() {
    let d = Device::with_drive();
    d.memo().write(&journal(&["old", "same"])).unwrap();
    let key = d.memo().key_text().unwrap().unwrap();
    d.reinstall_memo();
    let mut memo = d.memo();
    assert_eq!(code(memo.read()), "needs-key");
    memo.start_without_key().unwrap();
    assert_eq!(memo.read(), Ok(Some(journal(&[]))));
    memo.write(&journal(&["same", "same", "new"])).unwrap();
    // The key turns up later. Nothing of either side is lost.
    memo.unlock(&key).unwrap();
    let all = journal(&["old", "same", "same", "new"]);
    assert_eq!(d.memo().read(), Ok(Some(all.clone())));
    assert_eq!(d.memo().read(), Ok(Some(all)), "the own file is added only once");
}

#[test]
fn a_journal_that_drops_an_entry_is_refused() {
    let d = Device::with_drive();
    d.memo().write(&journal(&["a", "b"])).unwrap();
    for other in [journal(&[]), journal(&["a"]), journal(&["a", "c"])] {
        assert_eq!(code(d.memo().write(&other)), "history-split");
    }
    assert_eq!(code(d.memo().write("[]")), "journal-invalid");
    assert_eq!(d.memo().read(), Ok(Some(journal(&["a", "b"]))));
}

#[test]
fn another_devices_notes_open_only_after_a_person_goes_on_with_them() {
    let (a, b) = (Device::with_drive(), Device::with_drive());
    a.memo().write(&journal(&["both", "only a"])).unwrap();
    b.0.borrow_mut().key = a.0.borrow().key;
    b.memo().write(&journal(&["both", "only b"])).unwrap();
    // Awai Drive has loaded the version of the other device.
    a.0.borrow_mut().host = b.0.borrow_mut().host.take();
    let mut memo = a.memo();
    assert_eq!(code(memo.read()), "history-split");
    assert_eq!(code(memo.write(&journal(&["both", "only a", "new"]))), "history-split");
    memo.accept_stored().unwrap();
    assert_eq!(memo.read(), Ok(Some(journal(&["both", "only b"]))));
    memo.write(&journal(&["both", "only b", "new"])).unwrap();
    assert_eq!(a.memo().read(), Ok(Some(journal(&["both", "only b", "new"]))));
}
