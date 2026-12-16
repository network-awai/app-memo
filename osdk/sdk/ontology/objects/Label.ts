import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NoteLabel } from './NoteLabel.js';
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

export namespace Label {
  export type PropertyKeys = 'createdAt' | 'labelId' | 'name' | 'ownerHandle' | 'updatedAt';

  export interface Links {
    readonly noteLabels: NoteLabel.ObjectSet;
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
    readonly labelId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Name'
     */
    readonly name: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnerHandle'
     */
    readonly ownerHandle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Label, Label.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Label.Props = keyof Label.Props,
  > = $Osdk.Instance<Label, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Label.Props = keyof Label.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Label extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Label';
  primaryKeyApiName: 'labelId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Label.ObjectSet;
    props: Label.Props;
    linksType: Label.Links;
    strictProps: Label.StrictProps;
    requiredProps: 'labelId';
    apiName: 'Label';
    description: 'A user-defined label. Names are unique per owner, compared case-insensitively.';
    displayName: 'Label';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      noteLabels: $ObjectMetadata.Link<NoteLabel, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'labelId';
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
      labelId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Name'
       */
      name: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnerHandle'
       */
      ownerHandle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.Label';
    status: 'ACTIVE';
    titleProperty: 'name';
    type: 'object';
    visibility: undefined;
  };
}

export const Label = {
  type: 'object',
  apiName: 'Label',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'labelId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Label',
  },
} satisfies Label & { internalDoNotUseMetadata: { rid: string } } as Label;
