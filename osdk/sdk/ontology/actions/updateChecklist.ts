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

export namespace updateChecklist {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    hideCheckedItems: {
      displayName: 'HideCheckedItems';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Checklist>;
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * memo.checklist.update: show or hide checked items.
   */
  export interface Params {
    readonly hideCheckedItems: ActionParam.PrimitiveType<'boolean'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Checklist>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.checklist.update: show or hide checked items.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateChecklist.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateChecklist.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.checklist.update: show or hide checked items.
 * @param {ActionParam.PrimitiveType<"boolean">} hideCheckedItems
 * @param {ActionParam.ObjectType<Checklist>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface updateChecklist extends ActionDefinition<updateChecklist.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateChecklist';
    description: 'memo.checklist.update: show or hide checked items.';
    displayName: 'Checklist options';
    modifiedEntities: {
      Checklist: {
        created: false;
        modified: true;
      };
    };
    parameters: updateChecklist.ParamsDefinition;
    rid: 'ri.action.update-checklist';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-checklist';

    signatures: updateChecklist.Signatures;
  };
  apiName: 'updateChecklist';
  type: 'action';
  unsanitizedApiName: 'update-checklist';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateChecklist: updateChecklist = {
  apiName: 'updateChecklist',
  type: 'action',
  unsanitizedApiName: 'update-checklist',
  osdkMetadata: $osdkMetadata,
};
