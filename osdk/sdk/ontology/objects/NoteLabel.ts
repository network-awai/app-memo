import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NoteRecord } from './NoteRecord.js';
import type { Label } from './Label.js';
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

export namespace NoteLabel {
  export type PropertyKeys = 'createdAt' | 'labelId' | 'noteId' | 'noteLabelId';

  export interface Links {
    readonly label: $SingleLinkAccessor<Label>;
    readonly note: $SingleLinkAccessor<NoteRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LabelId'
     */
    readonly labelId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NoteId'
     */
    readonly noteId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NoteLabelId'
     */
    readonly noteLabelId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<NoteLabel, NoteLabel.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NoteLabel.Props = keyof NoteLabel.Props,
  > = $Osdk.Instance<NoteLabel, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NoteLabel.Props = keyof NoteLabel.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NoteLabel extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NoteLabel';
  primaryKeyApiName: 'noteLabelId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NoteLabel.ObjectSet;
    props: NoteLabel.Props;
    linksType: NoteLabel.Links;
    strictProps: NoteLabel.StrictProps;
    requiredProps: 'noteLabelId';
    apiName: 'NoteLabel';
    description: 'Puts one label on one note (many-to-many between notes and labels).';
    displayName: 'Note Label';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      label: $ObjectMetadata.Link<Label, false>;
      note: $ObjectMetadata.Link<NoteRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'noteLabelId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LabelId'
       */
      labelId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NoteId'
       */
      noteId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NoteLabelId'
       */
      noteLabelId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.NoteLabel';
    status: 'ACTIVE';
    titleProperty: 'noteLabelId';
    type: 'object';
    visibility: undefined;
  };
}

export const NoteLabel = {
  type: 'object',
  apiName: 'NoteLabel',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'noteLabelId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NoteLabel',
  },
} satisfies NoteLabel & { internalDoNotUseMetadata: { rid: string } } as NoteLabel;
