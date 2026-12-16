import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NoteRecord } from './NoteRecord.js';
import type { Person } from './Person.js';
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

export namespace NoteShare {
  export type PropertyKeys =
    | 'actorKind'
    | 'audience'
    | 'consentExpiresAt'
    | 'consentRecordDigest'
    | 'consentScope'
    | 'createdAt'
    | 'granteePersonId'
    | 'noteId'
    | 'ownerConfirmed'
    | 'revokedAt'
    | 'shareId'
    | 'state';

  export interface Links {
    readonly grantee: $SingleLinkAccessor<Person>;
    readonly note: $SingleLinkAccessor<NoteRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActorKind'
     */
    readonly actorKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Audience'
     */
    readonly audience: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentExpiresAt'
     */
    readonly consentExpiresAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentRecordDigest'
     */
    readonly consentRecordDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentScope'
     */
    readonly consentScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GranteePersonId'
     */
    readonly granteePersonId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NoteId'
     */
    readonly noteId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnerConfirmed'
     */
    readonly ownerConfirmed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevokedAt'
     */
    readonly revokedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShareId'
     */
    readonly shareId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'State'
     */
    readonly state: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<NoteShare, NoteShare.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NoteShare.Props = keyof NoteShare.Props,
  > = $Osdk.Instance<NoteShare, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NoteShare.Props = keyof NoteShare.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NoteShare extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NoteShare';
  primaryKeyApiName: 'shareId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NoteShare.ObjectSet;
    props: NoteShare.Props;
    linksType: NoteShare.Links;
    strictProps: NoteShare.StrictProps;
    requiredProps: 'shareId';
    apiName: 'NoteShare';
    description: 'Shares a note with a collaborator (a renrakusaki Person). Consent-gated by KOTOBA-164; stores only ids and digests.';
    displayName: 'Share';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {};
    inverseInterfaceMap: {};
    links: {
      grantee: $ObjectMetadata.Link<Person, false>;
      note: $ObjectMetadata.Link<NoteRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'shareId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActorKind'
       */
      actorKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Audience'
       */
      audience: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentExpiresAt'
       */
      consentExpiresAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentRecordDigest'
       */
      consentRecordDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentScope'
       */
      consentScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GranteePersonId'
       */
      granteePersonId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NoteId'
       */
      noteId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnerConfirmed'
       */
      ownerConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevokedAt'
       */
      revokedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShareId'
       */
      shareId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'State'
       */
      state: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.NoteShare';
    status: 'ACTIVE';
    titleProperty: 'shareId';
    type: 'object';
    visibility: undefined;
  };
}

export const NoteShare = {
  type: 'object',
  apiName: 'NoteShare',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'shareId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NoteShare',
  },
} satisfies NoteShare & { internalDoNotUseMetadata: { rid: string } } as NoteShare;
