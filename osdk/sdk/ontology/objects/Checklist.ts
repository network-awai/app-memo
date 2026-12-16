import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NoteRecord } from './NoteRecord.js';
import type { ChecklistItem } from './ChecklistItem.js';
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

export namespace Checklist {
  export type PropertyKeys = 'checklistId' | 'createdAt' | 'hideCheckedItems' | 'noteId' | 'updatedAt';

  export interface Links {
    readonly items: ChecklistItem.ObjectSet;
    readonly note: $SingleLinkAccessor<NoteRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChecklistId'
     */
    readonly checklistId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HideCheckedItems'
     */
    readonly hideCheckedItems: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NoteId'
     */
    readonly noteId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Checklist, Checklist.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Checklist.Props = keyof Checklist.Props,
  > = $Osdk.Instance<Checklist, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Checklist.Props = keyof Checklist.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Checklist extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Checklist';
  primaryKeyApiName: 'checklistId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Checklist.ObjectSet;
    props: Checklist.Props;
    linksType: Checklist.Links;
    strictProps: Checklist.StrictProps;
    requiredProps: 'checklistId';
    apiName: 'Checklist';
    description: 'The checklist body of a checklist note (at most one per note).';
    displayName: 'Checklist';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      items: $ObjectMetadata.Link<ChecklistItem, true>;
      note: $ObjectMetadata.Link<NoteRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'checklistId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChecklistId'
       */
      checklistId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HideCheckedItems'
       */
      hideCheckedItems: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NoteId'
       */
      noteId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.Checklist';
    status: 'ACTIVE';
    titleProperty: 'checklistId';
    type: 'object';
    visibility: undefined;
  };
}

export const Checklist = {
  type: 'object',
  apiName: 'Checklist',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'checklistId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Checklist',
  },
} satisfies Checklist & { internalDoNotUseMetadata: { rid: string } } as Checklist;
