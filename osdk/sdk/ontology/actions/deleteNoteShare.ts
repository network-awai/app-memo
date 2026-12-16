import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { NoteShare } from '../objects/NoteShare.js';

export namespace deleteNoteShare {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<NoteShare>;
    };
  };

  /**
   * memo.share.delete: delete a revoked share record.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<NoteShare>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.share.delete: delete a revoked share record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deleteNoteShare.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deleteNoteShare.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.share.delete: delete a revoked share record.
 * @param {ActionParam.ObjectType<NoteShare>} objectToDeleteParameter
 */
export interface deleteNoteShare extends ActionDefinition<deleteNoteShare.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deleteNoteShare';
    description: 'memo.share.delete: delete a revoked share record.';
    displayName: 'Forget share';
    modifiedEntities: {};
    parameters: deleteNoteShare.ParamsDefinition;
    rid: 'ri.action.delete-note-share';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'delete-note-share';

    signatures: deleteNoteShare.Signatures;
  };
  apiName: 'deleteNoteShare';
  type: 'action';
  unsanitizedApiName: 'delete-note-share';
  osdkMetadata: typeof $osdkMetadata;
}

export const deleteNoteShare: deleteNoteShare = {
  apiName: 'deleteNoteShare',
  type: 'action',
  unsanitizedApiName: 'delete-note-share',
  osdkMetadata: $osdkMetadata,
};
