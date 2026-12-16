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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    noteId: {
      displayName: 'NoteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ownerHandle: {
      displayName: 'OwnerHandle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recurrence: {
      displayName: 'Recurrence';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    remindAt: {
      displayName: 'RemindAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reminderId: {
      displayName: 'ReminderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    state: {
      displayName: 'State';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    yoteiEventId: {
      displayName: 'YoteiEventId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * memo.reminder.set: add a time reminder to a note (one scheduled reminder per note).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly noteId: ActionParam.PrimitiveType<'string'>;

    readonly ownerHandle: ActionParam.PrimitiveType<'string'>;

    readonly recurrence: ActionParam.PrimitiveType<'string'>;

    readonly remindAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly reminderId: ActionParam.PrimitiveType<'string'>;

    readonly state: ActionParam.PrimitiveType<'string'>;

    readonly yoteiEventId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.reminder.set: add a time reminder to a note (one scheduled reminder per note).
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
 * memo.reminder.set: add a time reminder to a note (one scheduled reminder per note).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} noteId
 * @param {ActionParam.PrimitiveType<"string">} ownerHandle
 * @param {ActionParam.PrimitiveType<"string">} recurrence
 * @param {ActionParam.PrimitiveType<"timestamp">} remindAt
 * @param {ActionParam.PrimitiveType<"string">} reminderId
 * @param {ActionParam.PrimitiveType<"string">} state
 * @param {ActionParam.PrimitiveType<"string">} [yoteiEventId]
 */
export interface setReminder extends ActionDefinition<setReminder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'setReminder';
    description: 'memo.reminder.set: add a time reminder to a note (one scheduled reminder per note).';
    displayName: 'Remind me';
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
