import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Note } from '../objects/Note.js';

export namespace restoreNote {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Note>;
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
   * memo.note.restore: move a trashed note back to the active list.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<Note>;

    readonly state: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.note.restore: move a trashed note back to the active list.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: restoreNote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<restoreNote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.note.restore: move a trashed note back to the active list.
 * @param {ActionParam.ObjectType<Note>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} state
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface restoreNote extends ActionDefinition<restoreNote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'restoreNote';
    description: 'memo.note.restore: move a trashed note back to the active list.';
    displayName: 'Restore';
    modifiedEntities: {
      Note: {
        created: false;
        modified: true;
      };
    };
    parameters: restoreNote.ParamsDefinition;
    rid: 'ri.action.restore-note';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'restore-note';

    signatures: restoreNote.Signatures;
  };
  apiName: 'restoreNote';
  type: 'action';
  unsanitizedApiName: 'restore-note';
  osdkMetadata: typeof $osdkMetadata;
}

export const restoreNote: restoreNote = {
  apiName: 'restoreNote',
  type: 'action',
  unsanitizedApiName: 'restore-note',
  osdkMetadata: $osdkMetadata,
};
