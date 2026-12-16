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

export const objPhonemeRecord = defineObject({
  apiName: "PhonemeRecord",
  displayName: "Phoneme Record",
  pluralDisplayName: "Phoneme Records",
  description: "A registered phoneme entry in the schwa registry, representing a reduced vowel sound such as /ə/ or its Japanese counterpart.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ipaSymbol: str(),
    phonemeName: str(),
    reductionDegree: dbl(),
    isStressed: bool(),
    lastReviewedAt: ts(),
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

export const objLoanwordEntry = defineObject({
  apiName: "LoanwordEntry",
  displayName: "Loanword Entry",
  pluralDisplayName: "Loanword Entrys",
  description: "A recorded loanword or borrowed term that contains or is affected by schwa-type phonemes in its source or target language.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceLanguage: str(),
    targetLanguage: str(),
    originalForm: str(),
    adaptedForm: str(),
    syllableCount: int(),
    hasSchwaSubstitution: bool(),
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

export const objPhonologicalRule = defineObject({
  apiName: "PhonologicalRule",
  displayName: "Phonological Rule",
  pluralDisplayName: "Phonological Rules",
  description: "A documented phonological rule governing how schwa-type phonemes are realized, reduced, or deleted in specific environments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    environmentDescription: str(),
    appliesToPhoneme: str(),
    ruleType: str(),
    confidenceScore: dbl(),
    documentedAt: ts(),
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

export const objCorpusSample = defineObject({
  apiName: "CorpusSample",
  displayName: "Corpus Sample",
  pluralDisplayName: "Corpus Samples",
  description: "A text sample from a corpus used to observe or verify phoneme behavior in context.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceText: str(),
    sourceDocument: str(),
    wordCount: int(),
    schwaOccurrenceCount: int(),
    collectedAt: ts(),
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

export const objPhonemeVariant = defineObject({
  apiName: "PhonemeVariant",
  displayName: "Phoneme Variant",
  pluralDisplayName: "Phoneme Variants",
  description: "An allophonic or contextual variant of a registered phoneme, observed in specific phonetic environments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    variantSymbol: str(),
    triggerEnvironment: str(),
    frequencyOfOccurrence: dbl(),
    isDefaultVariant: bool(),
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

export const linkPhonemeHasVariant = defineLink({
  apiName: "phonemeHasVariant",
  one: {
    object: objPhonemeRecord,
    metadata: {
      apiName: "variants",
      displayName: "variants",
      pluralDisplayName: "variants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhonemeVariant,
    metadata: {
      apiName: "parentPhoneme",
      displayName: "parentPhoneme",
      pluralDisplayName: "parentPhoneme",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhonemeGovernedByRule = defineLink({
  apiName: "phonemeGovernedByRule",
  one: {
    object: objPhonemeRecord,
    metadata: {
      apiName: "governingRules",
      displayName: "governingRules",
      pluralDisplayName: "governingRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhonologicalRule,
    metadata: {
      apiName: "governedPhoneme",
      displayName: "governedPhoneme",
      pluralDisplayName: "governedPhoneme",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoanwordContainsPhoneme = defineLink({
  apiName: "loanwordContainsPhoneme",
  one: {
    object: objLoanwordEntry,
    metadata: {
      apiName: "containedPhonemes",
      displayName: "containedPhonemes",
      pluralDisplayName: "containedPhonemes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhonemeRecord,
    metadata: {
      apiName: "containingLoanword",
      displayName: "containingLoanword",
      pluralDisplayName: "containingLoanword",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCorpusSampleEvidencesRule = defineLink({
  apiName: "corpusSampleEvidencesRule",
  one: {
    object: objCorpusSample,
    metadata: {
      apiName: "evidencedRules",
      displayName: "evidencedRules",
      pluralDisplayName: "evidencedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhonologicalRule,
    metadata: {
      apiName: "supportingSamples",
      displayName: "supportingSamples",
      pluralDisplayName: "supportingSamples",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhonemeVariantObservedIn = defineLink({
  apiName: "phonemeVariantObservedIn",
  one: {
    object: objPhonemeVariant,
    metadata: {
      apiName: "observedInSamples",
      displayName: "observedInSamples",
      pluralDisplayName: "observedInSamples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCorpusSample,
    metadata: {
      apiName: "observingVariant",
      displayName: "observingVariant",
      pluralDisplayName: "observingVariant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "schwaPhonemeRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "schwaPhonemeRegistryGovernedRecords",
      displayName: "schwaPhonemeRegistryGovernedRecords",
      pluralDisplayName: "schwaPhonemeRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhonemeRecord,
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
  apiName: "schwaPhonemeRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "schwaPhonemeRegistryDomainItems",
      displayName: "schwaPhonemeRegistryDomainItems",
      pluralDisplayName: "schwaPhonemeRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhonemeRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterNewPhoneme = defineCreateObjectAction({
  objectType: objPhonemeRecord,
  apiName: "register-new-phoneme",
  displayName: "Register New Phoneme",
  description: "Creates a new phoneme record in the schwa registry with IPA symbol, reduction degree, and stress classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ipaSymbol: reqStr(),
    phonemeName: reqStr(),
    reductionDegree: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogLoanwordAdaptation = defineCreateObjectAction({
  objectType: objLoanwordEntry,
  apiName: "catalog-loanword-adaptation",
  displayName: "Catalog Loanword Adaptation",
  description: "Records a new loanword entry documenting source-to-target language adaptation and schwa substitution behavior.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceLanguage: reqStr(),
    targetLanguage: reqStr(),
    originalForm: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDocumentPhonologicalRule = defineCreateObjectAction({
  objectType: objPhonologicalRule,
  apiName: "document-phonological-rule",
  displayName: "Document Phonological Rule",
  description: "Adds a new phonological rule describing how a phoneme is realized, reduced, or deleted in a specific environment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    environmentDescription: reqStr(),
    appliesToPhoneme: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestCorpusSample = defineCreateObjectAction({
  objectType: objCorpusSample,
  apiName: "ingest-corpus-sample",
  displayName: "Ingest Corpus Sample",
  description: "Imports a text sample from a corpus along with word count and schwa occurrence metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceText: reqStr(),
    sourceDocument: reqStr(),
    wordCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyPhonemeVariant = defineCreateObjectAction({
  objectType: objPhonemeVariant,
  apiName: "classify-phoneme-variant",
  displayName: "Classify Phoneme Variant",
  description: "Registers an allophonic variant of a phoneme with its trigger environment and default status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    variantSymbol: reqStr(),
    triggerEnvironment: reqStr(),
    frequencyOfOccurrence: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
