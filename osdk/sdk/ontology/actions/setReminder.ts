import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace setReminder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    noteId: {
      displayName: 'NoteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recurrence: {
      displayName: 'Recurrence';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reminderId: {
      displayName: 'ReminderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    state: {
      displayName: 'State';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    triggerAt: {
      displayName: 'TriggerAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    yoteiEventId: {
      displayName: 'YoteiEventId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates or updates a reminder on a note with a trigger time and optional recurrence pattern.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly noteId: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly recurrence?: ActionParam.PrimitiveType<'string'> | null;

    readonly reminderId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly state?: ActionParam.PrimitiveType<'string'> | null;

    readonly triggerAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yoteiEventId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a reminder on a note with a trigger time and optional recurrence pattern.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: setReminder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<setReminder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a reminder on a note with a trigger time and optional recurrence pattern.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} noteId
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [recurrence]
 * @param {ActionParam.PrimitiveType<"string">} reminderId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [state]
 * @param {ActionParam.PrimitiveType<"timestamp">} triggerAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} yoteiEventId
 */
export interface setReminder extends ActionDefinition<setReminder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'setReminder';
    description: 'Creates or updates a reminder on a note with a trigger time and optional recurrence pattern.';
    displayName: 'Set Reminder';
    modifiedEntities: {
      Reminder: {
        created: true;
        modified: false;
      };
    };
    parameters: setReminder.ParamsDefinition;
    rid: 'ri.action.set-reminder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'set-reminder';

    signatures: setReminder.Signatures;
  };
  apiName: 'setReminder';
  type: 'action';
  unsanitizedApiName: 'set-reminder';
  osdkMetadata: typeof $osdkMetadata;
}

export const setReminder: setReminder = {
  apiName: 'setReminder',
  type: 'action',
  unsanitizedApiName: 'set-reminder',
  osdkMetadata: $osdkMetadata,
};
