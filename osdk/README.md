<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-isin — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-isin-v1`
- **Display Name**: ISIN Securities Register
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `isinSecuritiesRegisterToRepositoryAnchor` -> `gov.RepositoryAnchor`, `isinSecuritiesRegisterToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `SecurityInstrument` (PK: `entityId`) — A financial instrument identified by an ISIN (ISO 6166) and registered in the itonami securities register.
- `IssuerEntity` (PK: `entityId`) — A legal entity that issues securities, identified by a LEI and archived in the itonami-lei repository family.
- `SubstrateRecord` (PK: `entityId`) — A persisted record in the etzhayyim substrate (AT Protocol PDS) representing a written or read operation on the securities register.
- `XrpcCommand` (PK: `entityId`) — A pure TypeScript function exposed as an XRPC endpoint via the Cloudflare Worker adapter, governing substrate interactions.
- `IndustryClassification` (PK: `entityId`) — An ISIC Rev.4/Rev.5 industry classification linked to a security instrument via the :CLASSIFIED_AS relation.
