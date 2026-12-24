//! Keeps Memo's journal in the storage host of Awai Drive (AWAI-4117), and in Memo's own file as long
//! as there is no such host. Which of the two is used is decided in awai-app-store's `Session`.
//!
//! An error is a code, a line break and one sentence for the person.
use awai_app_store::{Error, KeyBox, Link, Opened, Place, RecoveryKey, Session, Trust};
use std::path::{Path, PathBuf};
use std::time::{SystemTime, UNIX_EPOCH};

pub const APP: &str = "network.awai.memo";
const FILE: &str = "memo/ontology-journal.v1.json";
const EMPTY: &str = r#"{"schema":"awai.ontology-journal.v1","entries":[]}"#;

pub struct Notes<L: Link, K: KeyBox> {
    session: Session<L, K>,
    own: PathBuf,
    backup: Option<Vec<u8>>,
}
#[derive(Debug, PartialEq, Eq)]
pub struct Status {
    /// Whether Awai Drive is there and this app may use it.
    pub installed: bool,
    /// Whether the notes are kept in Awai Drive.
    pub in_storage: bool,
    /// False when there was nothing on this device to compare the content with.
    pub compared: bool,
    /// Bytes used and allowed, when the storage answers.
    pub usage: Option<(u64, u64)>,
}
fn person(e: Error) -> String {
    format!("{}\n{}", e.code, e.text(true))
}
fn error(code: &'static str) -> String {
    person(Error { code, detail: String::new() })
}
fn text(data: Vec<u8>) -> Result<String, String> {
    String::from_utf8(data).ok().filter(|t| awai_journal::entries(t).is_some()).ok_or_else(|| error("content-changed"))
}
/// `stored` followed by the entries that only `own` has. None when there are none.
fn merged(stored: &str, own: &str) -> Option<String> {
    let (stored, own) = (awai_journal::entries(stored)?, awai_journal::entries(own)?);
    let mut left: Vec<&str> = stored.iter().map(|e| e.get()).collect();
    // Each stored entry stands for one own entry, so two equal entries are not taken for one.
    let extra: Vec<&str> = own.iter().map(|e| e.get()).filter(|e| match left.iter().position(|l| l == e) {
        Some(at) => { left.swap_remove(at); false }
        None => true,
    }).collect();
    if extra.is_empty() {
        return None;
    }
    let all: Vec<&str> = stored.iter().map(|e| e.get()).chain(extra).collect();
    Some(format!(r#"{{"schema":"{}","entries":[{}]}}"#, awai_journal::SCHEMA, all.join(",")))
}

impl<L: Link, K: KeyBox> Notes<L, K> {
    /// `own` is the directory of the app's own journal, `seen` a file that never leaves this device.
    pub fn new(own: PathBuf, seen: &Path, link: L, keys: K) -> Self {
        Notes { session: Session::new(APP, FILE, seen.into(), link, keys), own, backup: None }
    }
    fn own(&self) -> Result<Option<String>, String> {
        awai_journal::read(&self.own)
    }
    pub fn read(&mut self) -> Result<Option<String>, String> {
        let own = self.own()?;
        match self.session.open(own.is_some()).map_err(person)? {
            Opened::Own => Ok(own),
            Opened::Storage(data, _) => self.take_over(text(data)?, own).map(Some),
        }
    }
    /// Notes that were written without the storage, before its content was opened or restored, are added.
    fn take_over(&mut self, stored: String, own: Option<String>) -> Result<String, String> {
        match own.and_then(|own| merged(&stored, &own)) {
            Some(all) => self.write(&all).map(|()| all),
            None => Ok(stored),
        }
    }
    /// Returns only after the journal is on the device's storage.
    pub fn write(&mut self, journal: &str) -> Result<(), String> {
        if journal.len() > awai_journal::MAX_BYTES {
            return Err("journal-too-large".into());
        }
        let new: Vec<String> = awai_journal::entries(journal).ok_or("journal-invalid")?.iter().map(|e| e.get().to_owned()).collect();
        let follows = |stored: &[u8]| {
            let stored = std::str::from_utf8(stored).ok().and_then(awai_journal::entries);
            stored.is_some_and(|old| old.len() <= new.len() && old.iter().zip(&new).all(|(o, n)| o.get() == n))
        };
        let time = SystemTime::now().duration_since(UNIX_EPOCH).map_or(0, |d| d.as_millis() as u64);
        let own = self.own()?.is_some();
        match self.session.save(own, journal.as_bytes(), time, follows).map_err(person)? {
            Place::Own => awai_journal::write(&self.own, journal),
            Place::Storage(_) => Ok(()),
        }
    }
    pub fn status(&mut self) -> Status {
        let usage = self.session.usage();
        let place = self.session.place();
        Status { installed: self.session.link.installed(), in_storage: place != Place::Own, compared: place == Place::Storage(Trust::Continues), usage: usage.ok() }
    }
    pub fn key_text(&mut self) -> Result<Option<String>, String> {
        Ok(self.session.key_text().map_err(person)?.map(|k| k.to_string()))
    }
    /// Opens what an earlier installation left in the storage.
    pub fn unlock(&mut self, key: &str) -> Result<(), String> {
        let own = self.own()?;
        let data = self.session.unlock(RecoveryKey::parse(key).map_err(person)?).map_err(person)?;
        self.take_over(text(data)?, own).map(drop)
    }
    /// The storage holds another history than the one this device has seen, for instance another device's
    /// version that was loaded in Awai Drive. The person goes on with what is there.
    pub fn accept_stored(&mut self) -> Result<(), String> {
        let own = self.own()?;
        let data = self.session.accept_stored().map_err(person)?;
        self.take_over(text(data)?, own).map(drop)
    }
    /// The person has no recovery key: the notes start again in the app's own file.
    pub fn start_without_key(&mut self) -> Result<(), String> {
        if self.own()?.is_none() { awai_journal::write(&self.own, EMPTY) } else { Ok(()) }
    }
    pub fn backup(&mut self) -> Result<Vec<u8>, String> {
        self.session.backup().map_err(person)
    }
    /// Holds a chosen backup file until `restore`, which may need a second answer from the person.
    pub fn choose_backup(&mut self, file: Vec<u8>) {
        self.backup = Some(file);
    }
    pub fn restore(&mut self, key: &str, accept_older: bool) -> Result<(), String> {
        let key = RecoveryKey::parse(key).map_err(person)?;
        let own = self.own()?;
        let file = self.backup.as_deref().unwrap_or_default();
        let data = self.session.restore(key, file, accept_older).map_err(person)?;
        self.backup = None;
        self.take_over(text(data)?, own).map(drop)
    }
}
