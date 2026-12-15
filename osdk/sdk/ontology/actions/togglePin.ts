import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace togglePin {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    noteEntityId: {
      displayName: 'NoteEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pinnedAt: {
      displayName: 'PinnedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Creates or removes a pin on a note. Pinning is a view decision, not a sort decision.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly noteEntityId: ActionParam.PrimitiveType<'string'>;

    readonly pinnedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or removes a pin on a note. Pinning is a view decision, not a sort decision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: togglePin.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<togglePin.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or removes a pin on a note. Pinning is a view decision, not a sort decision.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"string">} noteEntityId
 * @param {ActionParam.PrimitiveType<"timestamp">} pinnedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface togglePin extends ActionDefinition<togglePin.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'togglePin';
    description: 'Creates or removes a pin on a note. Pinning is a view decision, not a sort decision.';
    displayName: 'Toggle Pin';
    modifiedEntities: {
      NotePin: {
        created: true;
        modified: false;
      };
    };
    parameters: togglePin.ParamsDefinition;
    rid: 'ri.action.toggle-pin';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'toggle-pin';

    signatures: togglePin.Signatures;
  };
  apiName: 'togglePin';
  type: 'action';
  unsanitizedApiName: 'toggle-pin';
  osdkMetadata: typeof $osdkMetadata;
}

export const togglePin: togglePin = {
  apiName: 'togglePin',
  type: 'action',
  unsanitizedApiName: 'toggle-pin',
  osdkMetadata: $osdkMetadata,
};
