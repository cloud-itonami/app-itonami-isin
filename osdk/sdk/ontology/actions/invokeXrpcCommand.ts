import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace invokeXrpcCommand {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commandName: {
      displayName: 'CommandName';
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
    invocationCount: {
      displayName: 'InvocationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    isEnriched: {
      displayName: 'IsEnriched';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastInvokedAt: {
      displayName: 'LastInvokedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operationType: {
      displayName: 'OperationType';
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
  };

  /**
   * Records an invocation of an XRPC command, incrementing the invocation count and updating the lastInvokedAt timestamp.
   */
  export interface Params {
    readonly commandName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invocationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly isEnriched: ActionParam.PrimitiveType<'boolean'>;

    readonly lastInvokedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an invocation of an XRPC command, incrementing the invocation count and updating the lastInvokedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: invokeXrpcCommand.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<invokeXrpcCommand.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an invocation of an XRPC command, incrementing the invocation count and updating the lastInvokedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} commandName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [invocationCount]
 * @param {ActionParam.PrimitiveType<"boolean">} isEnriched
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInvokedAt]
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface invokeXrpcCommand extends ActionDefinition<invokeXrpcCommand.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'invokeXrpcCommand';
    description: 'Records an invocation of an XRPC command, incrementing the invocation count and updating the lastInvokedAt timestamp.';
    displayName: 'Invoke XRPC Command';
    modifiedEntities: {
      XrpcCommand: {
        created: true;
        modified: false;
      };
    };
    parameters: invokeXrpcCommand.ParamsDefinition;
    rid: 'ri.action.invoke-xrpc-command';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'invoke-xrpc-command';

    signatures: invokeXrpcCommand.Signatures;
  };
  apiName: 'invokeXrpcCommand';
  type: 'action';
  unsanitizedApiName: 'invoke-xrpc-command';
  osdkMetadata: typeof $osdkMetadata;
}

export const invokeXrpcCommand: invokeXrpcCommand = {
  apiName: 'invokeXrpcCommand',
  type: 'action',
  unsanitizedApiName: 'invoke-xrpc-command',
  osdkMetadata: $osdkMetadata,
};
