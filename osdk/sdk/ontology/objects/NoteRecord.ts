import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NotePin } from './NotePin.js';
import type { NoteLabel } from './NoteLabel.js';
import type { Checklist } from './Checklist.js';
import type { Reminder } from './Reminder.js';
import type { NoteShare } from './NoteShare.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace NoteRecord {
  export type PropertyKeys =
    | 'archivedAt'
    | 'body'
    | 'color'
    | 'createdAt'
    | 'derivedTitle'
    | 'kind'
    | 'noteId'
    | 'ownerHandle'
    | 'state'
    | 'trashedAt'
    | 'updatedAt';

  export interface Links {
    readonly checklists: Checklist.ObjectSet;
    readonly labels: NoteLabel.ObjectSet;
    readonly pins: NotePin.ObjectSet;
    readonly reminders: Reminder.ObjectSet;
    readonly shares: NoteShare.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArchivedAt'
     */
    readonly archivedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Body'
     */
    readonly body: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Color'
     */
    readonly color: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DerivedTitle'
     */
    readonly derivedTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Kind'
     */
    readonly kind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NoteId'
     */
    readonly noteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OwnerHandle'
     */
    readonly ownerHandle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'State'
     */
    readonly state: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TrashedAt'
     */
    readonly trashedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<NoteRecord, NoteRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NoteRecord.Props = keyof NoteRecord.Props,
  > = $Osdk.Instance<NoteRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NoteRecord.Props = keyof NoteRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NoteRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NoteRecord';
  primaryKeyApiName: 'noteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NoteRecord.ObjectSet;
    props: NoteRecord.Props;
    linksType: NoteRecord.Links;
    strictProps: NoteRecord.StrictProps;
    requiredProps: 'noteId';
    apiName: 'NoteRecord';
    description: 'A note. Text or checklist, with a color, and in one of three places: active, archive or trash. Its title is derived from the first non-blank line of the body, never stored as input.';
    displayName: 'Note';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      checklists: $ObjectMetadata.Link<Checklist, true>;
      labels: $ObjectMetadata.Link<NoteLabel, true>;
      pins: $ObjectMetadata.Link<NotePin, true>;
      reminders: $ObjectMetadata.Link<Reminder, true>;
      shares: $ObjectMetadata.Link<NoteShare, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'noteId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArchivedAt'
       */
      archivedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Body'
       */
      body: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Color'
       */
      color: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DerivedTitle'
       */
      derivedTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Kind'
       */
      kind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NoteId'
       */
      noteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnerHandle'
       */
      ownerHandle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'State'
       */
      state: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TrashedAt'
       */
      trashedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.NoteRecord';
    status: 'ACTIVE';
    titleProperty: 'derivedTitle';
    type: 'object';
    visibility: undefined;
  };
}

export const NoteRecord = {
  type: 'object',
  apiName: 'NoteRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'noteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NoteRecord',
  },
} satisfies NoteRecord & { internalDoNotUseMetadata: { rid: string } } as NoteRecord;
