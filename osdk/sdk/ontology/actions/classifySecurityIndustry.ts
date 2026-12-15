import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifySecurityIndustry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currencyCode: {
      displayName: 'CurrencyCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    exchangeCode: {
      displayName: 'ExchangeCode';
      multiplicity: false;
      nullable: true;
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
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isinCode: {
      displayName: 'IsinCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuerLei: {
      displayName: 'IssuerLei';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    securityName: {
      displayName: 'SecurityName';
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
   * Assigns or updates the ISIC Rev.4/5 industry classification code on a security instrument, establishing the :CLASSIFIED_AS link.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly exchangeCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly isinCode: ActionParam.PrimitiveType<'string'>;

    readonly issuerLei: ActionParam.PrimitiveType<'string'>;

    readonly securityName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns or updates the ISIC Rev.4/5 industry classification code on a security instrument, establishing the :CLASSIFIED_AS link.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifySecurityIndustry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifySecurityIndustry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns or updates the ISIC Rev.4/5 industry classification code on a security instrument, establishing the :CLASSIFIED_AS link.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [currencyCode]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [exchangeCode]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [isicCode]
 * @param {ActionParam.PrimitiveType<"string">} isinCode
 * @param {ActionParam.PrimitiveType<"string">} issuerLei
 * @param {ActionParam.PrimitiveType<"string">} securityName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifySecurityIndustry extends ActionDefinition<classifySecurityIndustry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifySecurityIndustry';
    description: 'Assigns or updates the ISIC Rev.4/5 industry classification code on a security instrument, establishing the :CLASSIFIED_AS link.';
    displayName: 'Classify Security Industry';
    modifiedEntities: {
      SecurityInstrument: {
        created: true;
        modified: false;
      };
    };
    parameters: classifySecurityIndustry.ParamsDefinition;
    rid: 'ri.action.classify-security-industry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-security-industry';

    signatures: classifySecurityIndustry.Signatures;
  };
  apiName: 'classifySecurityIndustry';
  type: 'action';
  unsanitizedApiName: 'classify-security-industry';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifySecurityIndustry: classifySecurityIndustry = {
  apiName: 'classifySecurityIndustry',
  type: 'action',
  unsanitizedApiName: 'classify-security-industry',
  osdkMetadata: $osdkMetadata,
};
