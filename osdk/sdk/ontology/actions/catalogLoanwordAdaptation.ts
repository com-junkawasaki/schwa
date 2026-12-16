import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace catalogLoanwordAdaptation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adaptedForm: {
      displayName: 'AdaptedForm';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    hasSchwaSubstitution: {
      displayName: 'HasSchwaSubstitution';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    originalForm: {
      displayName: 'OriginalForm';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceLanguage: {
      displayName: 'SourceLanguage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    syllableCount: {
      displayName: 'SyllableCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    targetLanguage: {
      displayName: 'TargetLanguage';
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
   * Records a new loanword entry documenting source-to-target language adaptation and schwa substitution behavior.
   */
  export interface Params {
    readonly adaptedForm?: ActionParam.PrimitiveType<'string'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasSchwaSubstitution?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly originalForm: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceLanguage: ActionParam.PrimitiveType<'string'>;

    readonly syllableCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly targetLanguage: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new loanword entry documenting source-to-target language adaptation and schwa substitution behavior.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: catalogLoanwordAdaptation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<catalogLoanwordAdaptation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new loanword entry documenting source-to-target language adaptation and schwa substitution behavior.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [adaptedForm]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasSchwaSubstitution]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} originalForm
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceLanguage
 * @param {ActionParam.PrimitiveType<"integer">} [syllableCount]
 * @param {ActionParam.PrimitiveType<"string">} targetLanguage
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface catalogLoanwordAdaptation extends ActionDefinition<catalogLoanwordAdaptation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'catalogLoanwordAdaptation';
    description: 'Records a new loanword entry documenting source-to-target language adaptation and schwa substitution behavior.';
    displayName: 'Catalog Loanword Adaptation';
    modifiedEntities: {
      LoanwordEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: catalogLoanwordAdaptation.ParamsDefinition;
    rid: 'ri.action.catalog-loanword-adaptation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'catalog-loanword-adaptation';

    signatures: catalogLoanwordAdaptation.Signatures;
  };
  apiName: 'catalogLoanwordAdaptation';
  type: 'action';
  unsanitizedApiName: 'catalog-loanword-adaptation';
  osdkMetadata: typeof $osdkMetadata;
}

export const catalogLoanwordAdaptation: catalogLoanwordAdaptation = {
  apiName: 'catalogLoanwordAdaptation',
  type: 'action',
  unsanitizedApiName: 'catalog-loanword-adaptation',
  osdkMetadata: $osdkMetadata,
};
