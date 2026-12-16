import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerNewPhoneme {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    ipaSymbol: {
      displayName: 'IpaSymbol';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isStressed: {
      displayName: 'IsStressed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastReviewedAt: {
      displayName: 'LastReviewedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    phonemeName: {
      displayName: 'PhonemeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reductionDegree: {
      displayName: 'ReductionDegree';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Creates a new phoneme record in the schwa registry with IPA symbol, reduction degree, and stress classification.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ipaSymbol: ActionParam.PrimitiveType<'string'>;

    readonly isStressed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastReviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly phonemeName: ActionParam.PrimitiveType<'string'>;

    readonly reductionDegree: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new phoneme record in the schwa registry with IPA symbol, reduction degree, and stress classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerNewPhoneme.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerNewPhoneme.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new phoneme record in the schwa registry with IPA symbol, reduction degree, and stress classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ipaSymbol
 * @param {ActionParam.PrimitiveType<"boolean">} [isStressed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} phonemeName
 * @param {ActionParam.PrimitiveType<"double">} reductionDegree
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerNewPhoneme extends ActionDefinition<registerNewPhoneme.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerNewPhoneme';
    description: 'Creates a new phoneme record in the schwa registry with IPA symbol, reduction degree, and stress classification.';
    displayName: 'Register New Phoneme';
    modifiedEntities: {
      PhonemeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerNewPhoneme.ParamsDefinition;
    rid: 'ri.action.register-new-phoneme';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-new-phoneme';

    signatures: registerNewPhoneme.Signatures;
  };
  apiName: 'registerNewPhoneme';
  type: 'action';
  unsanitizedApiName: 'register-new-phoneme';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerNewPhoneme: registerNewPhoneme = {
  apiName: 'registerNewPhoneme',
  type: 'action',
  unsanitizedApiName: 'register-new-phoneme',
  osdkMetadata: $osdkMetadata,
};
