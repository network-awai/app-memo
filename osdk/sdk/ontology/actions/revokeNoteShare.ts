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

export namespace revokeNoteShare {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<NoteShare>;
    };
    revokedAt: {
      displayName: 'RevokedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    state: {
      displayName: 'State';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * memo.share.revoke: stop sharing a note with a Person.
   */
  export interface Params {
    readonly objectToModifyParameter: ActionParam.ObjectType<NoteShare>;

    readonly revokedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly state: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.share.revoke: stop sharing a note with a Person.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeNoteShare.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeNoteShare.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.share.revoke: stop sharing a note with a Person.
 * @param {ActionParam.ObjectType<NoteShare>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} revokedAt
 * @param {ActionParam.PrimitiveType<"string">} state
 */
export interface revokeNoteShare extends ActionDefinition<revokeNoteShare.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeNoteShare';
    description: 'memo.share.revoke: stop sharing a note with a Person.';
    displayName: 'Remove collaborator';
    modifiedEntities: {
      NoteShare: {
        created: false;
        modified: true;
      };
    };
    parameters: revokeNoteShare.ParamsDefinition;
    rid: 'ri.action.revoke-note-share';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-note-share';

    signatures: revokeNoteShare.Signatures;
  };
  apiName: 'revokeNoteShare';
  type: 'action';
  unsanitizedApiName: 'revoke-note-share';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeNoteShare: revokeNoteShare = {
  apiName: 'revokeNoteShare',
  type: 'action',
  unsanitizedApiName: 'revoke-note-share',
  osdkMetadata: $osdkMetadata,
};
