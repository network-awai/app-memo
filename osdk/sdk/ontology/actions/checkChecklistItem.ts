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

export namespace checkChecklistItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isChecked: {
      displayName: 'IsChecked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<ChecklistItem>;
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * memo.checklist-item.check: tick or untick an item.
   */
  export interface Params {
    readonly checkedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isChecked: ActionParam.PrimitiveType<'boolean'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<ChecklistItem>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.checklist-item.check: tick or untick an item.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: checkChecklistItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<checkChecklistItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.checklist-item.check: tick or untick an item.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [checkedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} isChecked
 * @param {ActionParam.ObjectType<ChecklistItem>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface checkChecklistItem extends ActionDefinition<checkChecklistItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'checkChecklistItem';
    description: 'memo.checklist-item.check: tick or untick an item.';
    displayName: 'Tick / untick';
    modifiedEntities: {
      ChecklistItem: {
        created: false;
        modified: true;
      };
    };
    parameters: checkChecklistItem.ParamsDefinition;
    rid: 'ri.action.check-checklist-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'check-checklist-item';

    signatures: checkChecklistItem.Signatures;
  };
  apiName: 'checkChecklistItem';
  type: 'action';
  unsanitizedApiName: 'check-checklist-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const checkChecklistItem: checkChecklistItem = {
  apiName: 'checkChecklistItem',
  type: 'action',
  unsanitizedApiName: 'check-checklist-item',
  osdkMetadata: $osdkMetadata,
};
