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

export namespace deleteNoteForever {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<NoteRecord>;
    };
  };

  /**
   * memo.note.delete: delete a trashed note for good (only from the trash, only without pins, labels, checklist, reminders or shares left).
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<NoteRecord>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.note.delete: delete a trashed note for good (only from the trash, only without pins, labels, checklist, reminders or shares left).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteNoteForever.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteNoteForever.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.note.delete: delete a trashed note for good (only from the trash, only without pins, labels, checklist, reminders or shares left).
 * @param {ActionParam.ObjectType<NoteRecord>} objectToDeleteParameter
 */
export interface deleteNoteForever extends ActionDefinition<deleteNoteForever.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteNoteForever';
    description: 'memo.note.delete: delete a trashed note for good (only from the trash, only without pins, labels, checklist, reminders or shares left).';
    displayName: 'Delete forever';
    modifiedEntities: {};
    parameters: deleteNoteForever.ParamsDefinition;
    rid: 'ri.action.delete-note-forever';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-note-forever';

    signatures: deleteNoteForever.Signatures;
  };
  apiName: 'deleteNoteForever';
  type: 'action';
  unsanitizedApiName: 'delete-note-forever';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteNoteForever: deleteNoteForever = {
  apiName: 'deleteNoteForever',
  type: 'action',
  unsanitizedApiName: 'delete-note-forever',
  osdkMetadata: $osdkMetadata,
};
