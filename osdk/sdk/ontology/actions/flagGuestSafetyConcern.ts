import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagGuestSafetyConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concernId: {
      displayName: 'ConcernId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    description: {
      displayName: 'Description';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    reportedTimestamp: {
      displayName: 'ReportedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requiresEscalation: {
      displayName: 'RequiresEscalation';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    resolvedTimestamp: {
      displayName: 'ResolvedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Report a guest safety concern with severity level and description for governor review.
   */
  export interface Params {
    readonly concernId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly description?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reportedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly requiresEscalation?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly resolvedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Report a guest safety concern with severity level and description for governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagGuestSafetyConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagGuestSafetyConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Report a guest safety concern with severity level and description for governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} concernId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [description]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} reportedTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresEscalation]
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolvedTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagGuestSafetyConcern extends ActionDefinition<flagGuestSafetyConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagGuestSafetyConcern';
    description: 'Report a guest safety concern with severity level and description for governor review.';
    displayName: 'Flag Guest Safety Concern';
    modifiedEntities: {
      GuestSafetyConcern: {
        created: true;
        modified: false;
      };
    };
    parameters: flagGuestSafetyConcern.ParamsDefinition;
    rid: 'ri.action.flag-guest-safety-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-guest-safety-concern';

    signatures: flagGuestSafetyConcern.Signatures;
  };
  apiName: 'flagGuestSafetyConcern';
  type: 'action';
  unsanitizedApiName: 'flag-guest-safety-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagGuestSafetyConcern: flagGuestSafetyConcern = {
  apiName: 'flagGuestSafetyConcern',
  type: 'action',
  unsanitizedApiName: 'flag-guest-safety-concern',
  osdkMetadata: $osdkMetadata,
};
