import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace placeProcurementOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isFulfilled: {
      displayName: 'IsFulfilled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderDate: {
      displayName: 'OrderDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    orderedVolume: {
      displayName: 'OrderedVolume';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    supplierId: {
      displayName: 'SupplierId';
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
   * Initiates a new procurement order with a fuel supplier for depot restocking.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfilled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly orderedVolume: ActionParam.PrimitiveType<'double'>;

    readonly supplierId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a new procurement order with a fuel supplier for depot restocking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: placeProcurementOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<placeProcurementOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a new procurement order with a fuel supplier for depot restocking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFulfilled]
 * @param {ActionParam.PrimitiveType<"timestamp">} orderDate
 * @param {ActionParam.PrimitiveType<"double">} orderedVolume
 * @param {ActionParam.PrimitiveType<"string">} supplierId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface placeProcurementOrder extends ActionDefinition<placeProcurementOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'placeProcurementOrder';
    description: 'Initiates a new procurement order with a fuel supplier for depot restocking.';
    displayName: 'Place Procurement Order';
    modifiedEntities: {
      SupplierProcurementOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: placeProcurementOrder.ParamsDefinition;
    rid: 'ri.action.place-procurement-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'place-procurement-order';

    signatures: placeProcurementOrder.Signatures;
  };
  apiName: 'placeProcurementOrder';
  type: 'action';
  unsanitizedApiName: 'place-procurement-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const placeProcurementOrder: placeProcurementOrder = {
  apiName: 'placeProcurementOrder',
  type: 'action',
  unsanitizedApiName: 'place-procurement-order',
  osdkMetadata: $osdkMetadata,
};
