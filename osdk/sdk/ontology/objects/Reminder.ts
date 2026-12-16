import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Note } from './Note.js';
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

export namespace Reminder {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'noteId'
    | 'ontologyVerificationState'
    | 'recurrence'
    | 'reminderId'
    | 'repositoryAnchorId'
    | 'state'
    | 'triggerAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'yoteiEventId';

  export interface Links {
    readonly remindedNote: $SingleLinkAccessor<Note>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NoteId'
     */
    readonly noteId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Recurrence'
     */
    readonly recurrence: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReminderId'
     */
    readonly reminderId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'State'
     */
    readonly state: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TriggerAt'
     */
    readonly triggerAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'YoteiEventId'
     */
    readonly yoteiEventId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Reminder, Reminder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Reminder.Props = keyof Reminder.Props,
  > = $Osdk.Instance<Reminder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Reminder.Props = keyof Reminder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Reminder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Reminder';
  primaryKeyApiName: 'reminderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Reminder.ObjectSet;
    props: Reminder.Props;
    linksType: Reminder.Links;
    strictProps: Reminder.StrictProps;
    requiredProps: 'reminderId';
    apiName: 'Reminder';
    description: 'A time-based reminder attached to a note. Supports recurrence patterns: none, daily, weekly, monthly, yearly. States: scheduled, dismissed.';
    displayName: 'Reminder';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      remindedNote: $ObjectMetadata.Link<Note, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'reminderId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NoteId'
       */
      noteId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Recurrence'
       */
      recurrence: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReminderId'
       */
      reminderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'State'
       */
      state: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TriggerAt'
       */
      triggerAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'YoteiEventId'
       */
      yoteiEventId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.Reminder';
    status: 'ACTIVE';
    titleProperty: 'reminderId';
    type: 'object';
    visibility: undefined;
  };
}

export const Reminder = {
  type: 'object',
  apiName: 'Reminder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'reminderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Reminder',
  },
} satisfies Reminder & { internalDoNotUseMetadata: { rid: string } } as Reminder;
