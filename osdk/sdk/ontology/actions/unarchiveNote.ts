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

export namespace unarchiveNote {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
   * memo.note.unarchive: move an archived note back to the active list.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<NoteRecord>;

    readonly state: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.note.unarchive: move an archived note back to the active list.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: unarchiveNote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<unarchiveNote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.note.unarchive: move an archived note back to the active list.
 * @param {ActionParam.ObjectType<NoteRecord>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"string">} state
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface unarchiveNote extends ActionDefinition<unarchiveNote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'unarchiveNote';
    description: 'memo.note.unarchive: move an archived note back to the active list.';
    displayName: 'Unarchive';
    modifiedEntities: {
      NoteRecord: {
        created: false;
        modified: true;
      };
    };
    parameters: unarchiveNote.ParamsDefinition;
    rid: 'ri.action.unarchive-note';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'unarchive-note';

    signatures: unarchiveNote.Signatures;
  };
  apiName: 'unarchiveNote';
  type: 'action';
  unsanitizedApiName: 'unarchive-note';
  osdkMetadata: typeof $osdkMetadata;
}

export const unarchiveNote: unarchiveNote = {
  apiName: 'unarchiveNote',
  type: 'action',
  unsanitizedApiName: 'unarchive-note',
  osdkMetadata: $osdkMetadata,
};
