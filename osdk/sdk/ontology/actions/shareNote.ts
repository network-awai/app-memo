import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace shareNote {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorKind: {
      displayName: 'ActorKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    audience: {
      displayName: 'Audience';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentExpiresAt: {
      displayName: 'ConsentExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    consentRecordDigest: {
      displayName: 'ConsentRecordDigest';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    granteePersonId: {
      displayName: 'GranteePersonId';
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
    ownerConfirmed: {
      displayName: 'OwnerConfirmed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    shareId: {
      displayName: 'ShareId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    state: {
      displayName: 'State';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * memo.share.create: share a note with a Person. External transmission: admitted only by the KOTOBA-164 consent gate (osdk/consent.mts).
   */
  export interface Params {
    readonly actorKind: ActionParam.PrimitiveType<'string'>;

    readonly audience: ActionParam.PrimitiveType<'string'>;

    readonly consentExpiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly consentRecordDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly granteePersonId: ActionParam.PrimitiveType<'string'>;

    readonly noteId: ActionParam.PrimitiveType<'string'>;

    readonly ownerConfirmed: ActionParam.PrimitiveType<'boolean'>;

    readonly shareId: ActionParam.PrimitiveType<'string'>;

    readonly state: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.share.create: share a note with a Person. External transmission: admitted only by the KOTOBA-164 consent gate (osdk/consent.mts).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: shareNote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<shareNote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.share.create: share a note with a Person. External transmission: admitted only by the KOTOBA-164 consent gate (osdk/consent.mts).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorKind
 * @param {ActionParam.PrimitiveType<"string">} audience
 * @param {ActionParam.PrimitiveType<"timestamp">} [consentExpiresAt]
 * @param {ActionParam.PrimitiveType<"string">} [consentRecordDigest]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} granteePersonId
 * @param {ActionParam.PrimitiveType<"string">} noteId
 * @param {ActionParam.PrimitiveType<"boolean">} ownerConfirmed
 * @param {ActionParam.PrimitiveType<"string">} shareId
 * @param {ActionParam.PrimitiveType<"string">} state
 */
export interface shareNote extends ActionDefinition<shareNote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'shareNote';
    description: 'memo.share.create: share a note with a Person. External transmission: admitted only by the KOTOBA-164 consent gate (osdk/consent.mts).';
    displayName: 'Add collaborator';
    modifiedEntities: {
      NoteShare: {
        created: true;
        modified: false;
      };
    };
    parameters: shareNote.ParamsDefinition;
    rid: 'ri.action.share-note';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'share-note';

    signatures: shareNote.Signatures;
  };
  apiName: 'shareNote';
  type: 'action';
  unsanitizedApiName: 'share-note';
  osdkMetadata: typeof $osdkMetadata;
}

export const shareNote: shareNote = {
  apiName: 'shareNote',
  type: 'action',
  unsanitizedApiName: 'share-note',
  osdkMetadata: $osdkMetadata,
};
