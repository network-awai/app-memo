import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { NotePin } from '../objects/NotePin.js';

export namespace unpinNote {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<NotePin>;
    };
  };

  /**
   * memo.pin.delete: unpin a note.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<NotePin>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.pin.delete: unpin a note.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: unpinNote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<unpinNote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.pin.delete: unpin a note.
 * @param {ActionParam.ObjectType<NotePin>} objectToDeleteParameter
 */
export interface unpinNote extends ActionDefinition<unpinNote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'unpinNote';
    description: 'memo.pin.delete: unpin a note.';
    displayName: 'Unpin';
    modifiedEntities: {};
    parameters: unpinNote.ParamsDefinition;
    rid: 'ri.action.unpin-note';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'unpin-note';

    signatures: unpinNote.Signatures;
  };
  apiName: 'unpinNote';
  type: 'action';
  unsanitizedApiName: 'unpin-note';
  osdkMetadata: typeof $osdkMetadata;
}

export const unpinNote: unpinNote = {
  apiName: 'unpinNote',
  type: 'action',
  unsanitizedApiName: 'unpin-note',
  osdkMetadata: $osdkMetadata,
};
