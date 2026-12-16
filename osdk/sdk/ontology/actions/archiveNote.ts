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

export namespace archiveNote {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    archivedAt: {
      displayName: 'ArchivedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<NoteRecord>;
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
   * memo.note.archive: move an active note to the archive.
   */
  export interface Params {
    readonly archivedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<NoteRecord>;

    readonly state: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.note.archive: move an active note to the archive.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: archiveNote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<archiveNote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.note.archive: move an active note to the archive.
 * @param {ActionParam.PrimitiveType<"timestamp">} archivedAt
 * @param {ActionParam.ObjectType<NoteRecord>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} state
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface archiveNote extends ActionDefinition<archiveNote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'archiveNote';
    description: 'memo.note.archive: move an active note to the archive.';
    displayName: 'Archive';
    modifiedEntities: {
      NoteRecord: {
        created: false;
        modified: true;
      };
    };
    parameters: archiveNote.ParamsDefinition;
    rid: 'ri.action.archive-note';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'archive-note';

    signatures: archiveNote.Signatures;
  };
  apiName: 'archiveNote';
  type: 'action';
  unsanitizedApiName: 'archive-note';
  osdkMetadata: typeof $osdkMetadata;
}

export const archiveNote: archiveNote = {
  apiName: 'archiveNote',
  type: 'action',
  unsanitizedApiName: 'archive-note',
  osdkMetadata: $osdkMetadata,
};
