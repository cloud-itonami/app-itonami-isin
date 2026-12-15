import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-isin under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSecurityInstrument = defineObject({
  apiName: "SecurityInstrument",
  displayName: "Security Instrument",
  pluralDisplayName: "Security Instruments",
  description: "A financial security identified by its ISIN (ISO 6166), representing the core record in the securities register.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isinCode: str(),
    securityName: str(),
    issuerLei: str(),
    isicCode: str(),
    exchangeCode: str(),
    currencyCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIssuerEntity = defineObject({
  apiName: "IssuerEntity",
  displayName: "Issuer Entity",
  pluralDisplayName: "Issuer Entitys",
  description: "The legal entity that issues securities, identified by LEI, with a derived did:web issuer DID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    leiCode: str(),
    legalName: str(),
    issuerDid: str(),
    countryCode: str(),
    registrationDate: ts(),
    leiValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcCommand = defineObject({
  apiName: "XrpcCommand",
  displayName: "XRPC Command",
  pluralDisplayName: "XRPC Commands",
  description: "A pure TypeScript function exposed as an XRPC command in the kotoba package, performing substrate read or write operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commandName: str(),
    operationType: str(),
    isEnriched: bool(),
    lastInvokedAt: ts(),
    invocationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubstrateRecord = defineObject({
  apiName: "SubstrateRecord",
  displayName: "Substrate Record",
  pluralDisplayName: "Substrate Records",
  description: "A persisted record in the etzhayyim substrate (AT Protocol PDS) written via e.write() or read via e.read().",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordKey: str(),
    recordType: str(),
    payloadSizeBytes: int(),
    writtenAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIndustryClassification = defineObject({
  apiName: "IndustryClassification",
  displayName: "Industry Classification",
  pluralDisplayName: "Industry Classifications",
  description: "An UN ISIC Rev.4/5 classification node linked to securities via the :CLASSIFIED_AS relationship.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    classificationLabel: str(),
    hierarchyLevel: int(),
    parentCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIssuedByIssuer = defineLink({
  apiName: "issuedByIssuer",
  one: {
    object: objSecurityInstrument,
    metadata: {
      apiName: "issuedSecurities",
      displayName: "issuedSecurities",
      pluralDisplayName: "issuedSecurities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIssuerEntity,
    metadata: {
      apiName: "issuingEntity",
      displayName: "issuingEntity",
      pluralDisplayName: "issuingEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClassifiedAs = defineLink({
  apiName: "classifiedAs",
  one: {
    object: objSecurityInstrument,
    metadata: {
      apiName: "classifiedSecurities",
      displayName: "classifiedSecurities",
      pluralDisplayName: "classifiedSecurities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryClassification,
    metadata: {
      apiName: "classificationNode",
      displayName: "classificationNode",
      pluralDisplayName: "classificationNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPersistedViaCommand = defineLink({
  apiName: "persistedViaCommand",
  one: {
    object: objSubstrateRecord,
    metadata: {
      apiName: "persistedRecords",
      displayName: "persistedRecords",
      pluralDisplayName: "persistedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcCommand,
    metadata: {
      apiName: "writingCommand",
      displayName: "writingCommand",
      pluralDisplayName: "writingCommand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferencedByCommand = defineLink({
  apiName: "referencedByCommand",
  one: {
    object: objXrpcCommand,
    metadata: {
      apiName: "referencedSecurities",
      displayName: "referencedSecurities",
      pluralDisplayName: "referencedSecurities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecurityInstrument,
    metadata: {
      apiName: "referencingCommand",
      displayName: "referencingCommand",
      pluralDisplayName: "referencingCommand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClassifiedByIssuer = defineLink({
  apiName: "classifiedByIssuer",
  one: {
    object: objIssuerEntity,
    metadata: {
      apiName: "classifiedIssuers",
      displayName: "classifiedIssuers",
      pluralDisplayName: "classifiedIssuers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryClassification,
    metadata: {
      apiName: "classificationNodeRef5",
      displayName: "classificationNodeRef5",
      pluralDisplayName: "classificationNodeRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSecurityInstrument = defineCreateObjectAction({
  objectType: objSecurityInstrument,
  apiName: "register-security-instrument",
  displayName: "Register Security Instrument",
  description: "Creates or updates a security instrument record in the register using pre-enriched ISIN fields, validating the check digit and linking to the issuer entity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isinCode: reqStr(),
    securityName: reqStr(),
    issuerLei: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySubstrateRecord = defineCreateObjectAction({
  objectType: objSubstrateRecord,
  apiName: "verify-substrate-record",
  displayName: "Verify Substrate Record",
  description: "Reads back a substrate record via e.read() and compares it against the expected state, updating the isVerified flag and lastVerifiedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordKey: reqStr(),
    recordType: reqStr(),
    payloadSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateIssuerLei = defineCreateObjectAction({
  objectType: objIssuerEntity,
  apiName: "validate-issuer-lei",
  displayName: "Validate Issuer LEI",
  description: "Runs isValidLei on the issuer's LEI code, updating the leiValid boolean and constructing the did:web issuer DID if validation passes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    leiCode: reqStr(),
    legalName: reqStr(),
    issuerDid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifySecurityIndustry = defineCreateObjectAction({
  objectType: objSecurityInstrument,
  apiName: "classify-security-industry",
  displayName: "Classify Security Industry",
  description: "Assigns or updates the ISIC Rev.4/5 industry classification code on a security instrument, establishing the :CLASSIFIED_AS link.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isinCode: reqStr(),
    securityName: reqStr(),
    issuerLei: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInvokeXrpcCommand = defineCreateObjectAction({
  objectType: objXrpcCommand,
  apiName: "invoke-xrpc-command",
  displayName: "Invoke XRPC Command",
  description: "Records an invocation of an XRPC command, incrementing the invocation count and updating the lastInvokedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commandName: reqStr(),
    operationType: reqStr(),
    isEnriched: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
