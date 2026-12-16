<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/schwa — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-schwa-v1`
- **Display Name**: Schwa Phoneme Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `schwaPhonemeRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `schwaPhonemeRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `PhonemeRecord` (PK: `entityId`) — A registered phoneme entry in the schwa registry, representing a reduced vowel sound such as /ə/ or its Japanese counterpart.
- `LoanwordEntry` (PK: `entityId`) — A recorded loanword or borrowed term that contains or is affected by schwa-type phonemes in its source or target language.
- `PhonologicalRule` (PK: `entityId`) — A documented phonological rule governing how schwa-type phonemes are realized, reduced, or deleted in specific environments.
- `CorpusSample` (PK: `entityId`) — A text sample from a corpus used to observe or verify phoneme behavior in context.
- `PhonemeVariant` (PK: `entityId`) — An allophonic or contextual variant of a registered phoneme, observed in specific phonetic environments.
