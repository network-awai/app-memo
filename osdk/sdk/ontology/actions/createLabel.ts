import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createLabel {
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
    name: {
      displayName: 'Name';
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
   * memo.label.create: create a label; names are unique per owner.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly labelId: ActionParam.PrimitiveType<'string'>;

    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly ownerHandle: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.label.create: create a label; names are unique per owner.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createLabel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createLabel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.label.create: create a label; names are unique per owner.
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} labelId
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.PrimitiveType<"string">} ownerHandle
 */
export interface createLabel extends ActionDefinition<createLabel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createLabel';
    description: 'memo.label.create: create a label; names are unique per owner.';
    displayName: 'Create label';
    modifiedEntities: {
      Label: {
        created: true;
        modified: false;
      };
    };
    parameters: createLabel.ParamsDefinition;
    rid: 'ri.action.create-label';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-label';

    signatures: createLabel.Signatures;
  };
  apiName: 'createLabel';
  type: 'action';
  unsanitizedApiName: 'create-label';
  osdkMetadata: typeof $osdkMetadata;
}

export const createLabel: createLabel = {
  apiName: 'createLabel',
  type: 'action',
  unsanitizedApiName: 'create-label',
  osdkMetadata: $osdkMetadata,
};
