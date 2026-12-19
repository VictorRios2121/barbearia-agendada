import type { Entity, EntityId, TenantEntity, MoneyCents, ISODateTime } from './common';
export type PlanKey = 'essencial' | 'pro';
export type EntitlementKey = 'product_catalog' | 'visual_customization';
export interface SubscriptionPlan extends Entity { key: PlanKey; monthly_price_cents: MoneyCents; currency: 'BRL' }
export interface Subscription extends TenantEntity { plan_id: EntityId; starts_at: ISODateTime; ends_at: ISODateTime | null }
export interface Notification extends TenantEntity { customer_id: EntityId | null; user_id: EntityId | null; appointment_id: EntityId | null; automation_id: EntityId | null; channel: string; scheduled_at: ISODateTime | null }
export interface Automation extends TenantEntity { name: string; trigger_key: string; enabled: boolean }
