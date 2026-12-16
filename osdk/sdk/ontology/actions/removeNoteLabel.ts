import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { NoteLabel } from '../objects/NoteLabel.js';

export namespace removeNoteLabel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToDeleteParameter: {
      displayName: 'Delete object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<NoteLabel>;
    };
  };

  /**
   * memo.note-label.remove: take a label off a note.
   */
  export interface Params {
    readonly objectToDeleteParameter: ActionParam.ObjectType<NoteLabel>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.note-label.remove: take a label off a note.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: removeNoteLabel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<removeNoteLabel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.note-label.remove: take a label off a note.
 * @param {ActionParam.ObjectType<NoteLabel>} objectToDeleteParameter
 */
export interface removeNoteLabel extends ActionDefinition<removeNoteLabel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'removeNoteLabel';
    description: 'memo.note-label.remove: take a label off a note.';
    displayName: 'Remove label';
    modifiedEntities: {};
    parameters: removeNoteLabel.ParamsDefinition;
    rid: 'ri.action.remove-note-label';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'remove-note-label';

    signatures: removeNoteLabel.Signatures;
  };
  apiName: 'removeNoteLabel';
  type: 'action';
  unsanitizedApiName: 'remove-note-label';
  osdkMetadata: typeof $osdkMetadata;
}

export const removeNoteLabel: removeNoteLabel = {
  apiName: 'removeNoteLabel',
  type: 'action',
  unsanitizedApiName: 'remove-note-label',
  osdkMetadata: $osdkMetadata,
};
