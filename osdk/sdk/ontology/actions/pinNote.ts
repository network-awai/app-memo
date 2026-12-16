import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace pinNote {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    body: {
      displayName: 'Body';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPinned: {
      displayName: 'IsPinned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ownerActorId: {
      displayName: 'OwnerActorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    state: {
      displayName: 'State';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a note as pinned. Pinning is a view decision, not a sort decision — it does not override user-chosen sort order.
   */
  export interface Params {
    readonly body: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly color: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPinned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly kind: ActionParam.PrimitiveType<'string'>;

    readonly noteId: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly ownerActorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly state?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a note as pinned. Pinning is a view decision, not a sort decision — it does not override user-chosen sort order.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: pinNote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<pinNote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a note as pinned. Pinning is a view decision, not a sort decision — it does not override user-chosen sort order.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} body
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} color
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPinned]
 * @param {ActionParam.PrimitiveType<"string">} kind
 * @param {ActionParam.PrimitiveType<"string">} noteId
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [ownerActorId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [state]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface pinNote extends ActionDefinition<pinNote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pinNote';
    description: 'Marks a note as pinned. Pinning is a view decision, not a sort decision — it does not override user-chosen sort order.';
    displayName: 'Pin Note';
    modifiedEntities: {
      Note: {
        created: true;
        modified: false;
      };
    };
    parameters: pinNote.ParamsDefinition;
    rid: 'ri.action.pin-note';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'pin-note';

    signatures: pinNote.Signatures;
  };
  apiName: 'pinNote';
  type: 'action';
  unsanitizedApiName: 'pin-note';
  osdkMetadata: typeof $osdkMetadata;
}

export const pinNote: pinNote = {
  apiName: 'pinNote',
  type: 'action',
  unsanitizedApiName: 'pin-note',
  osdkMetadata: $osdkMetadata,
};
