import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NoteRecord } from './NoteRecord.js';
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

export namespace NotePin {
  export type PropertyKeys = 'noteId' | 'ownerHandle' | 'pinId' | 'pinnedAt';

  export interface Links {
    readonly note: $SingleLinkAccessor<NoteRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'NoteId'
     */
    readonly noteId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnerHandle'
     */
    readonly ownerHandle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PinId'
     */
    readonly pinId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PinnedAt'
     */
    readonly pinnedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<NotePin, NotePin.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NotePin.Props = keyof NotePin.Props,
  > = $Osdk.Instance<NotePin, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NotePin.Props = keyof NotePin.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NotePin extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NotePin';
  primaryKeyApiName: 'pinId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NotePin.ObjectSet;
    props: NotePin.Props;
    linksType: NotePin.Links;
    strictProps: NotePin.StrictProps;
    requiredProps: 'pinId';
    apiName: 'NotePin';
    description: 'Pins a note to the top of the list. Pinning is a view decision, not a sort key; unpinning deletes the pin.';
    displayName: 'Pin';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      note: $ObjectMetadata.Link<NoteRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'pinId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'NoteId'
       */
      noteId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnerHandle'
       */
      ownerHandle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PinId'
       */
      pinId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PinnedAt'
       */
      pinnedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.NotePin';
    status: 'ACTIVE';
    titleProperty: 'pinId';
    type: 'object';
    visibility: undefined;
  };
}

export const NotePin = {
  type: 'object',
  apiName: 'NotePin',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'pinId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NotePin',
  },
} satisfies NotePin & { internalDoNotUseMetadata: { rid: string } } as NotePin;
