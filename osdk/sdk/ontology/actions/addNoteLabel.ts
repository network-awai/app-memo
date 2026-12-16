import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace addNoteLabel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    labelId: {
      displayName: 'LabelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    noteId: {
      displayName: 'NoteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    noteLabelId: {
      displayName: 'NoteLabelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * memo.note-label.add: put a label on a note of the same owner (once).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly labelId: ActionParam.PrimitiveType<'string'>;

    readonly noteId: ActionParam.PrimitiveType<'string'>;

    readonly noteLabelId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.note-label.add: put a label on a note of the same owner (once).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: addNoteLabel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<addNoteLabel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.note-label.add: put a label on a note of the same owner (once).
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} labelId
 * @param {ActionParam.PrimitiveType<"string">} noteId
 * @param {ActionParam.PrimitiveType<"string">} noteLabelId
 */
export interface addNoteLabel extends ActionDefinition<addNoteLabel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'addNoteLabel';
    description: 'memo.note-label.add: put a label on a note of the same owner (once).';
    displayName: 'Add label';
    modifiedEntities: {
      NoteLabel: {
        created: true;
        modified: false;
      };
    };
    parameters: addNoteLabel.ParamsDefinition;
    rid: 'ri.action.add-note-label';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'add-note-label';

    signatures: addNoteLabel.Signatures;
  };
  apiName: 'addNoteLabel';
  type: 'action';
  unsanitizedApiName: 'add-note-label';
  osdkMetadata: typeof $osdkMetadata;
}

export const addNoteLabel: addNoteLabel = {
  apiName: 'addNoteLabel',
  type: 'action',
  unsanitizedApiName: 'add-note-label',
  osdkMetadata: $osdkMetadata,
};
