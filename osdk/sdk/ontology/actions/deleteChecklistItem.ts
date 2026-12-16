import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { ChecklistItem } from '../objects/ChecklistItem.js';

export namespace deleteChecklistItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<ChecklistItem>;
    };
  };

  /**
   * memo.checklist-item.delete: delete an item that has no indented children.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<ChecklistItem>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.checklist-item.delete: delete an item that has no indented children.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteChecklistItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteChecklistItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.checklist-item.delete: delete an item that has no indented children.
 * @param {ActionParam.ObjectType<ChecklistItem>} objectToDeleteParameter
 */
export interface deleteChecklistItem extends ActionDefinition<deleteChecklistItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteChecklistItem';
    description: 'memo.checklist-item.delete: delete an item that has no indented children.';
    displayName: 'Delete item';
    modifiedEntities: {};
    parameters: deleteChecklistItem.ParamsDefinition;
    rid: 'ri.action.delete-checklist-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-checklist-item';

    signatures: deleteChecklistItem.Signatures;
  };
  apiName: 'deleteChecklistItem';
  type: 'action';
  unsanitizedApiName: 'delete-checklist-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteChecklistItem: deleteChecklistItem = {
  apiName: 'deleteChecklistItem',
  type: 'action',
  unsanitizedApiName: 'delete-checklist-item',
  osdkMetadata: $osdkMetadata,
};
