import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { NoteRecord } from '../objects/NoteRecord.js';

export namespace updateNote {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    body: {
      displayName: 'Body';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<NoteRecord>;
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * memo.note.update: change the body of a note that is not in the trash (the title follows the first line).
   */
  export interface Params {
    readonly body: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<NoteRecord>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.note.update: change the body of a note that is not in the trash (the title follows the first line).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateNote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateNote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.note.update: change the body of a note that is not in the trash (the title follows the first line).
 * @param {ActionParam.PrimitiveType<"string">} body
 * @param {ActionParam.ObjectType<NoteRecord>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface updateNote extends ActionDefinition<updateNote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateNote';
    description: 'memo.note.update: change the body of a note that is not in the trash (the title follows the first line).';
    displayName: 'Edit note';
    modifiedEntities: {
      NoteRecord: {
        created: false;
        modified: true;
      };
    };
    parameters: updateNote.ParamsDefinition;
    rid: 'ri.action.update-note';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-note';

    signatures: updateNote.Signatures;
  };
  apiName: 'updateNote';
  type: 'action';
  unsanitizedApiName: 'update-note';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateNote: updateNote = {
  apiName: 'updateNote',
  type: 'action',
  unsanitizedApiName: 'update-note',
  osdkMetadata: $osdkMetadata,
};
