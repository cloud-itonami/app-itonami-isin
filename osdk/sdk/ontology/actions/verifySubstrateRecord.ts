import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifySubstrateRecord {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    payloadSizeBytes: {
      displayName: 'PayloadSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    recordKey: {
      displayName: 'RecordKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordType: {
      displayName: 'RecordType';
      multiplicity: false;
      nullable: false;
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
    writtenAt: {
      displayName: 'WrittenAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Reads back a substrate record via e.read() and compares it against the expected state, updating the isVerified flag and lastVerifiedAt timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly payloadSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly recordKey: ActionParam.PrimitiveType<'string'>;

    readonly recordType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly writtenAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reads back a substrate record via e.read() and compares it against the expected state, updating the isVerified flag and lastVerifiedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifySubstrateRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifySubstrateRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reads back a substrate record via e.read() and compares it against the expected state, updating the isVerified flag and lastVerifiedAt timestamp.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"integer">} payloadSizeBytes
 * @param {ActionParam.PrimitiveType<"string">} recordKey
 * @param {ActionParam.PrimitiveType<"string">} recordType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [writtenAt]
 */
export interface verifySubstrateRecord extends ActionDefinition<verifySubstrateRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifySubstrateRecord';
    description: 'Reads back a substrate record via e.read() and compares it against the expected state, updating the isVerified flag and lastVerifiedAt timestamp.';
    displayName: 'Verify Substrate Record';
    modifiedEntities: {
      SubstrateRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifySubstrateRecord.ParamsDefinition;
    rid: 'ri.action.verify-substrate-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-substrate-record';

    signatures: verifySubstrateRecord.Signatures;
  };
  apiName: 'verifySubstrateRecord';
  type: 'action';
  unsanitizedApiName: 'verify-substrate-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifySubstrateRecord: verifySubstrateRecord = {
  apiName: 'verifySubstrateRecord',
  type: 'action',
  unsanitizedApiName: 'verify-substrate-record',
  osdkMetadata: $osdkMetadata,
};
