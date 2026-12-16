import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { Label } from '../objects/Label.js';

export namespace renameLabel {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    name: {
      displayName: 'Name';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    objectToModifyParameter: {
      displayName: 'Modify object';
      multiplicity: false;
      nullable: false;
      type: ActionMetadata.DataType.Object<Label>;
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * memo.label.rename: rename a label; names stay unique per owner.
   */
  export interface Params {
    readonly name: ActionParam.PrimitiveType<'string'>;

    readonly objectToModifyParameter: ActionParam.ObjectType<Label>;

    readonly updatedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.label.rename: rename a label; names stay unique per owner.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renameLabel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renameLabel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * memo.label.rename: rename a label; names stay unique per owner.
 * @param {ActionParam.PrimitiveType<"string">} name
 * @param {ActionParam.ObjectType<Label>} objectToModifyParameter
 * @param {ActionParam.PrimitiveType<"timestamp">} updatedAt
 */
export interface renameLabel extends ActionDefinition<renameLabel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renameLabel';
    description: 'memo.label.rename: rename a label; names stay unique per owner.';
    displayName: 'Rename label';
    modifiedEntities: {
      Label: {
        created: false;
        modified: true;
      };
    };
    parameters: renameLabel.ParamsDefinition;
    rid: 'ri.action.rename-label';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rename-label';

    signatures: renameLabel.Signatures;
  };
  apiName: 'renameLabel';
  type: 'action';
  unsanitizedApiName: 'rename-label';
  osdkMetadata: typeof $osdkMetadata;
}

export const renameLabel: renameLabel = {
  apiName: 'renameLabel',
  type: 'action',
  unsanitizedApiName: 'rename-label',
  osdkMetadata: $osdkMetadata,
};
