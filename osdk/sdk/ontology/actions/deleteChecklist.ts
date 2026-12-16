import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Checklist } from '../objects/Checklist.js';

export namespace deleteChecklist {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Checklist>;
    };
  };

  /**
   * memo.checklist.delete: remove an empty checklist.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<Checklist>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.checklist.delete: remove an empty checklist.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteChecklist.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteChecklist.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.checklist.delete: remove an empty checklist.
 * @param {ActionParam.ObjectType<Checklist>} objectToDeleteParameter
 */
export interface deleteChecklist extends ActionDefinition<deleteChecklist.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteChecklist';
    description: 'memo.checklist.delete: remove an empty checklist.';
    displayName: 'Remove checklist';
    modifiedEntities: {};
    parameters: deleteChecklist.ParamsDefinition;
    rid: 'ri.action.delete-checklist';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-checklist';

    signatures: deleteChecklist.Signatures;
  };
  apiName: 'deleteChecklist';
  type: 'action';
  unsanitizedApiName: 'delete-checklist';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteChecklist: deleteChecklist = {
  apiName: 'deleteChecklist',
  type: 'action',
  unsanitizedApiName: 'delete-checklist',
  osdkMetadata: $osdkMetadata,
};
