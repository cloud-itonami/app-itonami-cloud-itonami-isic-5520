import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logSiteOccupancyRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkInTimestamp: {
      displayName: 'CheckInTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    checkOutTimestamp: {
      displayName: 'CheckOutTimestamp';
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
    guestPartyId: {
      displayName: 'GuestPartyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    occupancyStatus: {
      displayName: 'OccupancyStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    siteId: {
      displayName: 'SiteId';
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
   * Create a new site occupancy record for a guest party at a specific site. Only permitted during Phase 1 and above.
   */
  export interface Params {
    readonly checkInTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly checkOutTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guestPartyId: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly occupancyStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly siteId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new site occupancy record for a guest party at a specific site. Only permitted during Phase 1 and above.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logSiteOccupancyRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logSiteOccupancyRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new site occupancy record for a guest party at a specific site. Only permitted during Phase 1 and above.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} checkInTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [checkOutTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} guestPartyId
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [occupancyStatus]
 * @param {ActionParam.PrimitiveType<"string">} siteId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logSiteOccupancyRecord extends ActionDefinition<logSiteOccupancyRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logSiteOccupancyRecord';
    description: 'Create a new site occupancy record for a guest party at a specific site. Only permitted during Phase 1 and above.';
    displayName: 'Log Site Occupancy Record';
    modifiedEntities: {
      SiteOccupancyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logSiteOccupancyRecord.ParamsDefinition;
    rid: 'ri.action.log-site-occupancy-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-site-occupancy-record';

    signatures: logSiteOccupancyRecord.Signatures;
  };
  apiName: 'logSiteOccupancyRecord';
  type: 'action';
  unsanitizedApiName: 'log-site-occupancy-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logSiteOccupancyRecord: logSiteOccupancyRecord = {
  apiName: 'logSiteOccupancyRecord',
  type: 'action',
  unsanitizedApiName: 'log-site-occupancy-record',
  osdkMetadata: $osdkMetadata,
};
