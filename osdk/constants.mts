export const REPO_FULL_NAME = "cloud-itonami/app-itonami-isin" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-isin-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isinsecuritiesregister" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIsin" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIN Securities Register" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIN-keyed securities registration, LEI issuer validation, substrate record persistence, and XRPC command governance within the itonami finance domain." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "isinSecuritiesRegisterToRepositoryAnchor",
    "fromObject": "SecurityInstrument",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "isinSecuritiesRegisterToCanonicalParent",
    "fromObject": "SecurityInstrument",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/isin-securities-register-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SecurityInstrument": "entityId",
  "IssuerEntity": "entityId",
  "SubstrateRecord": "entityId",
  "XrpcCommand": "entityId",
  "IndustryClassification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-security-instrument": {
    "objectType": "SecurityInstrument",
    "primaryKey": "entityId"
  },
  "validate-issuer-lei": {
    "objectType": "IssuerEntity",
    "primaryKey": "entityId"
  },
  "verify-substrate-record": {
    "objectType": "SubstrateRecord",
    "primaryKey": "entityId"
  },
  "classify-security-industry": {
    "objectType": "IndustryClassification",
    "primaryKey": "entityId"
  },
  "invoke-xrpc-command": {
    "objectType": "XrpcCommand",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
