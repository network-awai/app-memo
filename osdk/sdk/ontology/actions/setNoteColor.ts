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

export namespace setNoteColor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    color: {
      displayName: 'Color';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Note>;
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * memo.note.color: set the background color.
   */
  export interface Params {
    readonly color: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Note>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.note.color: set the background color.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: setNoteColor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<setNoteColor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.note.color: set the background color.
 * @param {ActionParam.PrimitiveType<"string">} color
 * @param {ActionParam.ObjectType<Note>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface setNoteColor extends ActionDefinition<setNoteColor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'setNoteColor';
    description: 'memo.note.color: set the background color.';
    displayName: 'Change color';
    modifiedEntities: {
      Note: {
        created: false;
        modified: true;
      };
    };
    parameters: setNoteColor.ParamsDefinition;
    rid: 'ri.action.set-note-color';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'set-note-color';

    signatures: setNoteColor.Signatures;
  };
  apiName: 'setNoteColor';
  type: 'action';
  unsanitizedApiName: 'set-note-color';
  osdkMetadata: typeof $osdkMetadata;
}

export const setNoteColor: setNoteColor = {
  apiName: 'setNoteColor',
  type: 'action',
  unsanitizedApiName: 'set-note-color',
  osdkMetadata: $osdkMetadata,
};
