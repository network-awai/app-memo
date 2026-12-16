import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createNote {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    body: {
      displayName: 'Body';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    color: {
      displayName: 'Color';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    kind: {
      displayName: 'Kind';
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
    ownerHandle: {
      displayName: 'OwnerHandle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * memo.note.create: create a text or checklist note in the active list.
   */
  export interface Params {
    readonly body?: ActionParam.PrimitiveType<'string'> | null;

    readonly color: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly kind: ActionParam.PrimitiveType<'string'>;

    readonly noteId: ActionParam.PrimitiveType<'string'>;

    readonly ownerHandle: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.note.create: create a text or checklist note in the active list.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createNote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createNote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.note.create: create a text or checklist note in the active list.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [body]
 * @param {ActionParam.PrimitiveType<"string">} color
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} kind
 * @param {ActionParam.PrimitiveType<"string">} noteId
 * @param {ActionParam.PrimitiveType<"string">} ownerHandle
 */
export interface createNote extends ActionDefinition<createNote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createNote';
    description: 'memo.note.create: create a text or checklist note in the active list.';
    displayName: 'Create note';
    modifiedEntities: {
      NoteRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: createNote.ParamsDefinition;
    rid: 'ri.action.create-note';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-note';

    signatures: createNote.Signatures;
  };
  apiName: 'createNote';
  type: 'action';
  unsanitizedApiName: 'create-note';
  osdkMetadata: typeof $osdkMetadata;
}

export const createNote: createNote = {
  apiName: 'createNote',
  type: 'action',
  unsanitizedApiName: 'create-note',
  osdkMetadata: $osdkMetadata,
};
