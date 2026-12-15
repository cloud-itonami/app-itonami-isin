import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateIssuerLei {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    countryCode: {
      displayName: 'CountryCode';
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
    issuerDid: {
      displayName: 'IssuerDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    leiCode: {
      displayName: 'LeiCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    leiValid: {
      displayName: 'LeiValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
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
   * Runs isValidLei on the issuer's LEI code, updating the leiValid boolean and constructing the did:web issuer DID if validation passes.
   */
  export interface Params {
    readonly countryCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuerDid: ActionParam.PrimitiveType<'string'>;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly leiCode: ActionParam.PrimitiveType<'string'>;

    readonly leiValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs isValidLei on the issuer's LEI code, updating the leiValid boolean and constructing the did:web issuer DID if validation passes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateIssuerLei.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateIssuerLei.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs isValidLei on the issuer's LEI code, updating the leiValid boolean and constructing the did:web issuer DID if validation passes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [countryCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} issuerDid
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"string">} leiCode
 * @param {ActionParam.PrimitiveType<"boolean">} [leiValid]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateIssuerLei extends ActionDefinition<validateIssuerLei.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateIssuerLei';
    description: "Runs isValidLei on the issuer's LEI code, updating the leiValid boolean and constructing the did:web issuer DID if validation passes.";
    displayName: 'Validate Issuer LEI';
    modifiedEntities: {
      IssuerEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: validateIssuerLei.ParamsDefinition;
    rid: 'ri.action.validate-issuer-lei';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-issuer-lei';

    signatures: validateIssuerLei.Signatures;
  };
  apiName: 'validateIssuerLei';
  type: 'action';
  unsanitizedApiName: 'validate-issuer-lei';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateIssuerLei: validateIssuerLei = {
  apiName: 'validateIssuerLei',
  type: 'action',
  unsanitizedApiName: 'validate-issuer-lei',
  osdkMetadata: $osdkMetadata,
};
