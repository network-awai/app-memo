import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Reminder } from '../objects/Reminder.js';

export namespace deleteReminder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Reminder>;
    };
  };

  /**
   * memo.reminder.delete: remove a reminder.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Reminder>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.reminder.delete: remove a reminder.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteReminder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteReminder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.reminder.delete: remove a reminder.
 * @param {ActionParam.ObjectType<Reminder>} objectToDeleteParameter
 */
export interface deleteReminder extends ActionDefinition<deleteReminder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteReminder';
    description: 'memo.reminder.delete: remove a reminder.';
    displayName: 'Delete reminder';
    modifiedEntities: {};
    parameters: deleteReminder.ParamsDefinition;
    rid: 'ri.action.delete-reminder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-reminder';

    signatures: deleteReminder.Signatures;
  };
  apiName: 'deleteReminder';
  type: 'action';
  unsanitizedApiName: 'delete-reminder';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteReminder: deleteReminder = {
  apiName: 'deleteReminder',
  type: 'action',
  unsanitizedApiName: 'delete-reminder',
  osdkMetadata: $osdkMetadata,
};
