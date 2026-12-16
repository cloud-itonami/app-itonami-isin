import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSecurityInstrument = defineObject({
  apiName: "SecurityInstrument",
  displayName: "Security Instrument",
  pluralDisplayName: "Security Instruments",
  description: "A financial instrument identified by an ISIN (ISO 6166) and registered in the itonami securities register.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isinCode: str(),
    issuerLei: str(),
    instrumentType: str(),
    faceValue: dbl(),
    currencyCode: str(),
    registrationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIssuerEntity = defineObject({
  apiName: "IssuerEntity",
  displayName: "Issuer Entity",
  pluralDisplayName: "Issuer Entitys",
  description: "A legal entity that issues securities, identified by a LEI and archived in the itonami-lei repository family.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    leiCode: str(),
    legalName: str(),
    jurisdictionCode: str(),
    leiValidationDigest: str(),
    registrationDate: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubstrateRecord = defineObject({
  apiName: "SubstrateRecord",
  displayName: "Substrate Record",
  pluralDisplayName: "Substrate Records",
  description: "A persisted record in the etzhayyim substrate (AT Protocol PDS) representing a written or read operation on the securities register.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cid: str(),
    operationType: str(),
    payloadDigest: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    blockerCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcCommand = defineObject({
  apiName: "XrpcCommand",
  displayName: "XRPC Command",
  pluralDisplayName: "XRPC Commands",
  description: "A pure TypeScript function exposed as an XRPC endpoint via the Cloudflare Worker adapter, governing substrate interactions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commandName: str(),
    endpointPath: str(),
    invocationCount: int(),
    lastInvokedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIndustryClassification = defineObject({
  apiName: "IndustryClassification",
  displayName: "Industry Classification",
  pluralDisplayName: "Industry Classifications",
  description: "An ISIC Rev.4/Rev.5 industry classification linked to a security instrument via the :CLASSIFIED_AS relation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isicCode: str(),
    classificationLevel: int(),
    sectionDescription: str(),
    isCurrent: bool(),
    effectiveFrom: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIssuedByIssuer = defineLink({
  apiName: "issuedByIssuer",
  one: {
    object: objSecurityInstrument,
    metadata: {
      apiName: "instruments",
      displayName: "instruments",
      pluralDisplayName: "instruments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIssuerEntity,
    metadata: {
      apiName: "issuer",
      displayName: "issuer",
      pluralDisplayName: "issuer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPersistedInSubstrate = defineLink({
  apiName: "persistedInSubstrate",
  one: {
    object: objSecurityInstrument,
    metadata: {
      apiName: "substrateRecords",
      displayName: "substrateRecords",
      pluralDisplayName: "substrateRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubstrateRecord,
    metadata: {
      apiName: "instrument",
      displayName: "instrument",
      pluralDisplayName: "instrument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutedViaCommand = defineLink({
  apiName: "executedViaCommand",
  one: {
    object: objSubstrateRecord,
    metadata: {
      apiName: "commands",
      displayName: "commands",
      pluralDisplayName: "commands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcCommand,
    metadata: {
      apiName: "substrateRecord",
      displayName: "substrateRecord",
      pluralDisplayName: "substrateRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClassifiedAsIndustry = defineLink({
  apiName: "classifiedAsIndustry",
  one: {
    object: objSecurityInstrument,
    metadata: {
      apiName: "classifications",
      displayName: "classifications",
      pluralDisplayName: "classifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryClassification,
    metadata: {
      apiName: "instrument",
      displayName: "instrument",
      pluralDisplayName: "instrument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidatedByIssuer = defineLink({
  apiName: "validatedByIssuer",
  one: {
    object: objXrpcCommand,
    metadata: {
      apiName: "validatedIssuers",
      displayName: "validatedIssuers",
      pluralDisplayName: "validatedIssuers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIssuerEntity,
    metadata: {
      apiName: "command",
      displayName: "command",
      pluralDisplayName: "command",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "isinSecuritiesRegisterToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "isinSecuritiesRegisterGovernedRecords",
      displayName: "isinSecuritiesRegisterGovernedRecords",
      pluralDisplayName: "isinSecuritiesRegisterGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecurityInstrument,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "isinSecuritiesRegisterToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "isinSecuritiesRegisterDomainItems",
      displayName: "isinSecuritiesRegisterDomainItems",
      pluralDisplayName: "isinSecuritiesRegisterDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecurityInstrument,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSecurityInstrument = defineCreateObjectAction({
  objectType: objSecurityInstrument,
  apiName: "register-security-instrument",
  displayName: "Register Security Instrument",
  description: "Registers a new ISIN-keyed security instrument in the substrate with LEI issuer validation and check-digit verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isinCode: reqStr(),
    issuerLei: reqStr(),
    instrumentType: reqStr(),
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
  description: "Validates the LEI check digits and GLEIF Golden Copy status for an issuer entity, producing a validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    leiCode: reqStr(),
    legalName: reqStr(),
    jurisdictionCode: reqStr(),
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
  description: "Verifies the integrity of a substrate record by recomputing the payload digest and checking blocker state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cid: reqStr(),
    operationType: reqStr(),
    payloadDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifySecurityIndustry = defineCreateObjectAction({
  objectType: objIndustryClassification,
  apiName: "classify-security-industry",
  displayName: "Classify Security Industry",
  description: "Assigns an ISIC Rev.4/Rev.5 industry classification to a security instrument based on enriched business activity data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isicCode: reqStr(),
    classificationLevel: reqInt(),
    sectionDescription: reqStr(),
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
  description: "Invokes a pure TypeScript XRPC command function with governed execution mode and egress policy enforcement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commandName: reqStr(),
    endpointPath: reqStr(),
    invocationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
