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

export namespace updateReminder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Reminder>;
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
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * memo.reminder.update: move a scheduled reminder or change how it repeats.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<Reminder>;

    readonly recurrence: ActionParam.PrimitiveType<'string'>;

    readonly remindAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.reminder.update: move a scheduled reminder or change how it repeats.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateReminder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateReminder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.reminder.update: move a scheduled reminder or change how it repeats.
 * @param {ActionParam.ObjectType<Reminder>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} recurrence
 * @param {ActionParam.PrimitiveType<"timestamp">} remindAt
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface updateReminder extends ActionDefinition<updateReminder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateReminder';
    description: 'memo.reminder.update: move a scheduled reminder or change how it repeats.';
    displayName: 'Change reminder';
    modifiedEntities: {
      Reminder: {
        created: false;
        modified: true;
      };
    };
    parameters: updateReminder.ParamsDefinition;
    rid: 'ri.action.update-reminder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-reminder';

    signatures: updateReminder.Signatures;
  };
  apiName: 'updateReminder';
  type: 'action';
  unsanitizedApiName: 'update-reminder';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateReminder: updateReminder = {
  apiName: 'updateReminder',
  type: 'action',
  unsanitizedApiName: 'update-reminder',
  osdkMetadata: $osdkMetadata,
};
