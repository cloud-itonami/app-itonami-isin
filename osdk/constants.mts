export const REPO_FULL_NAME = "cloud-itonami/app-itonami-isin" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-isin-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isinsecuritiesregister" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiIsin" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIN Securities Register" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the ISIN-keyed securities register that persists enriched security identifiers and issuer records into the etzhayyim substrate via XRPC commands." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "XrpcCommand": "entityId",
  "SubstrateRecord": "entityId",
  "IndustryClassification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-security-instrument": {
    "objectType": "SecurityInstrument",
    "primaryKey": "entityId"
  },
  "verify-substrate-record": {
    "objectType": "SubstrateRecord",
    "primaryKey": "entityId"
  },
  "validate-issuer-lei": {
    "objectType": "IssuerEntity",
    "primaryKey": "entityId"
  },
  "classify-security-industry": {
    "objectType": "SecurityInstrument",
    "primaryKey": "entityId"
  },
  "invoke-xrpc-command": {
    "objectType": "XrpcCommand",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
