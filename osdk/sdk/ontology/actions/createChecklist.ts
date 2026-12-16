import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createChecklist {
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
    hideCheckedItems: {
      displayName: 'HideCheckedItems';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    noteId: {
      displayName: 'NoteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * memo.checklist.create: give a checklist note its checklist (one per note).
   */
  export interface Params {
    readonly checklistId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly hideCheckedItems: ActionParam.PrimitiveType<'boolean'>;

    readonly noteId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.checklist.create: give a checklist note its checklist (one per note).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createChecklist.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createChecklist.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.checklist.create: give a checklist note its checklist (one per note).
 * @param {ActionParam.PrimitiveType<"string">} checklistId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} hideCheckedItems
 * @param {ActionParam.PrimitiveType<"string">} noteId
 */
export interface createChecklist extends ActionDefinition<createChecklist.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createChecklist';
    description: 'memo.checklist.create: give a checklist note its checklist (one per note).';
    displayName: 'Add checklist';
    modifiedEntities: {
      Checklist: {
        created: true;
        modified: false;
      };
    };
    parameters: createChecklist.ParamsDefinition;
    rid: 'ri.action.create-checklist';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-checklist';

    signatures: createChecklist.Signatures;
  };
  apiName: 'createChecklist';
  type: 'action';
  unsanitizedApiName: 'create-checklist';
  osdkMetadata: typeof $osdkMetadata;
}

export const createChecklist: createChecklist = {
  apiName: 'createChecklist',
  type: 'action',
  unsanitizedApiName: 'create-checklist',
  osdkMetadata: $osdkMetadata,
};
