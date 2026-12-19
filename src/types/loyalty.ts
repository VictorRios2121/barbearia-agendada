import type { EntityId, TenantEntity, MoneyCents } from './common';
export interface LoyaltyProgram extends TenantEntity { name: string }
export interface LoyaltyTransaction extends TenantEntity { program_id: EntityId; customer_id: EntityId; appointment_id: EntityId | null; points_delta: number }
export interface Reward extends TenantEntity { program_id: EntityId; name: string; points_cost: number }
export interface CommissionRule extends TenantEntity { professional_id: EntityId; service_id: EntityId | null; calculation: 'fixed' | 'percentage'; value: number }
export interface CommissionTransaction extends TenantEntity { rule_id: EntityId; appointment_id: EntityId; professional_id: EntityId; amount_cents: MoneyCents }
