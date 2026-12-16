import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestCorpusSample {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    collectedAt: {
      displayName: 'CollectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    schwaOccurrenceCount: {
      displayName: 'SchwaOccurrenceCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sourceDocument: {
      displayName: 'SourceDocument';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceText: {
      displayName: 'SourceText';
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
    wordCount: {
      displayName: 'WordCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Imports a text sample from a corpus along with word count and schwa occurrence metadata.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly collectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly schwaOccurrenceCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sourceDocument: ActionParam.PrimitiveType<'string'>;

    readonly sourceText: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wordCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Imports a text sample from a corpus along with word count and schwa occurrence metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestCorpusSample.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestCorpusSample.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Imports a text sample from a corpus along with word count and schwa occurrence metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [collectedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [schwaOccurrenceCount]
 * @param {ActionParam.PrimitiveType<"string">} sourceDocument
 * @param {ActionParam.PrimitiveType<"string">} sourceText
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} wordCount
 */
export interface ingestCorpusSample extends ActionDefinition<ingestCorpusSample.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestCorpusSample';
    description: 'Imports a text sample from a corpus along with word count and schwa occurrence metadata.';
    displayName: 'Ingest Corpus Sample';
    modifiedEntities: {
      CorpusSample: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestCorpusSample.ParamsDefinition;
    rid: 'ri.action.ingest-corpus-sample';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-corpus-sample';

    signatures: ingestCorpusSample.Signatures;
  };
  apiName: 'ingestCorpusSample';
  type: 'action';
  unsanitizedApiName: 'ingest-corpus-sample';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestCorpusSample: ingestCorpusSample = {
  apiName: 'ingestCorpusSample',
  type: 'action',
  unsanitizedApiName: 'ingest-corpus-sample',
  osdkMetadata: $osdkMetadata,
};
