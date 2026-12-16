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

export namespace dismissReminder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Reminder>;
    };
    state: {
      displayName: 'State';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * memo.reminder.dismiss: mark a reminder done.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<Reminder>;

    readonly state: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.reminder.dismiss: mark a reminder done.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dismissReminder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dismissReminder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.reminder.dismiss: mark a reminder done.
 * @param {ActionParam.ObjectType<Reminder>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} state
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface dismissReminder extends ActionDefinition<dismissReminder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dismissReminder';
    description: 'memo.reminder.dismiss: mark a reminder done.';
    displayName: 'Mark done';
    modifiedEntities: {
      Reminder: {
        created: false;
        modified: true;
      };
    };
    parameters: dismissReminder.ParamsDefinition;
    rid: 'ri.action.dismiss-reminder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dismiss-reminder';

    signatures: dismissReminder.Signatures;
  };
  apiName: 'dismissReminder';
  type: 'action';
  unsanitizedApiName: 'dismiss-reminder';
  osdkMetadata: typeof $osdkMetadata;
}

export const dismissReminder: dismissReminder = {
  apiName: 'dismissReminder',
  type: 'action',
  unsanitizedApiName: 'dismiss-reminder',
  osdkMetadata: $osdkMetadata,
};
