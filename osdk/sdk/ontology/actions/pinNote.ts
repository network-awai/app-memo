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
    pinId: {
      displayName: 'PinId';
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
  };

  /**
   * memo.pin.create: pin a note that is not in the trash.
   */
  export interface Params {
    readonly noteId: ActionParam.PrimitiveType<'string'>;

    readonly ownerHandle: ActionParam.PrimitiveType<'string'>;

    readonly pinId: ActionParam.PrimitiveType<'string'>;

    readonly pinnedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * memo.pin.create: pin a note that is not in the trash.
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
 * memo.pin.create: pin a note that is not in the trash.
 * @param {ActionParam.PrimitiveType<"string">} noteId
 * @param {ActionParam.PrimitiveType<"string">} ownerHandle
 * @param {ActionParam.PrimitiveType<"string">} pinId
 * @param {ActionParam.PrimitiveType<"timestamp">} pinnedAt
 */
export interface pinNote extends ActionDefinition<pinNote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pinNote';
    description: 'memo.pin.create: pin a note that is not in the trash.';
    displayName: 'Pin';
    modifiedEntities: {
      NotePin: {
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
