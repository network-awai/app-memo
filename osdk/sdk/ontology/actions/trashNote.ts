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

export namespace trashNote {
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
    trashedAt: {
      displayName: 'TrashedAt';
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
   * memo.note.trash: move a note to the trash; it is deleted for good 7 days later.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<Note>;

    readonly state: ActionParam.PrimitiveType<'string'>;

    readonly trashedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.note.trash: move a note to the trash; it is deleted for good 7 days later.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: trashNote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<trashNote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.note.trash: move a note to the trash; it is deleted for good 7 days later.
 * @param {ActionParam.ObjectType<Note>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} state
 * @param {ActionParam.PrimitiveType<"timestamp">} trashedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface trashNote extends ActionDefinition<trashNote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'trashNote';
    description: 'memo.note.trash: move a note to the trash; it is deleted for good 7 days later.';
    displayName: 'Delete (move to trash)';
    modifiedEntities: {
      Note: {
        created: false;
        modified: true;
      };
    };
    parameters: trashNote.ParamsDefinition;
    rid: 'ri.action.trash-note';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'trash-note';

    signatures: trashNote.Signatures;
  };
  apiName: 'trashNote';
  type: 'action';
  unsanitizedApiName: 'trash-note';
  osdkMetadata: typeof $osdkMetadata;
}

export const trashNote: trashNote = {
  apiName: 'trashNote',
  type: 'action',
  unsanitizedApiName: 'trash-note',
  osdkMetadata: $osdkMetadata,
};
