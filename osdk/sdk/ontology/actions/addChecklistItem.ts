import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace addChecklistItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checklistId: {
      displayName: 'ChecklistId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    itemId: {
      displayName: 'ItemId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    parentItemId: {
      displayName: 'ParentItemId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    position: {
      displayName: 'Position';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    text: {
      displayName: 'Text';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * memo.checklist-item.add: add an item, optionally indented under a top-level item.
   */
  export interface Params {
    readonly checklistId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly itemId: ActionParam.PrimitiveType<'string'>;

    readonly parentItemId?: ActionParam.PrimitiveType<'string'> | null;

    readonly position: ActionParam.PrimitiveType<'integer'>;

    readonly text: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.checklist-item.add: add an item, optionally indented under a top-level item.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: addChecklistItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<addChecklistItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.checklist-item.add: add an item, optionally indented under a top-level item.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checklistId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} itemId
 * @param {ActionParam.PrimitiveType<"string">} [parentItemId]
 * @param {ActionParam.PrimitiveType<"integer">} position
 * @param {ActionParam.PrimitiveType<"string">} text
 */
export interface addChecklistItem extends ActionDefinition<addChecklistItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'addChecklistItem';
    description: 'memo.checklist-item.add: add an item, optionally indented under a top-level item.';
    displayName: 'Add item';
    modifiedEntities: {
      ChecklistItem: {
        created: true;
        modified: false;
      };
    };
    parameters: addChecklistItem.ParamsDefinition;
    rid: 'ri.action.add-checklist-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'add-checklist-item';

    signatures: addChecklistItem.Signatures;
  };
  apiName: 'addChecklistItem';
  type: 'action';
  unsanitizedApiName: 'add-checklist-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const addChecklistItem: addChecklistItem = {
  apiName: 'addChecklistItem',
  type: 'action',
  unsanitizedApiName: 'add-checklist-item',
  osdkMetadata: $osdkMetadata,
};
