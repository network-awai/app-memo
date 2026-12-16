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

export namespace updateChecklistItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<ChecklistItem>;
    };
    position: {
      displayName: 'Position';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    text: {
      displayName: 'Text';
      multiplicity: false;
      nullable: true;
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
   * memo.checklist-item.update: change the text or position of an item.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<ChecklistItem>;

    readonly position?: ActionParam.PrimitiveType<'integer'> | null;

    readonly text?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.checklist-item.update: change the text or position of an item.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateChecklistItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateChecklistItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.checklist-item.update: change the text or position of an item.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.ObjectType<ChecklistItem>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"integer">} [position]
 * @param {ActionParam.PrimitiveType<"string">} [text]
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface updateChecklistItem extends ActionDefinition<updateChecklistItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateChecklistItem';
    description: 'memo.checklist-item.update: change the text or position of an item.';
    displayName: 'Edit item';
    modifiedEntities: {
      ChecklistItem: {
        created: false;
        modified: true;
      };
    };
    parameters: updateChecklistItem.ParamsDefinition;
    rid: 'ri.action.update-checklist-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-checklist-item';

    signatures: updateChecklistItem.Signatures;
  };
  apiName: 'updateChecklistItem';
  type: 'action';
  unsanitizedApiName: 'update-checklist-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateChecklistItem: updateChecklistItem = {
  apiName: 'updateChecklistItem',
  type: 'action',
  unsanitizedApiName: 'update-checklist-item',
  osdkMetadata: $osdkMetadata,
};
