import type { EntityId, TenantEntity, FileReference, MoneyCents, ISODateTime } from './common';
export interface Product extends TenantEntity { category_id: EntityId | null; name: string; price_cents: MoneyCents; image: FileReference | null }
export interface ProductCategory extends TenantEntity { name: string }
export interface ProductReservation extends TenantEntity { customer_id: EntityId; product_id: EntityId; appointment_id: EntityId | null; quantity: number; expires_at: ISODateTime | null }
export interface InventoryMovement extends TenantEntity { product_id: EntityId; quantity_delta: number; reason: string }
export interface FinancialTransaction extends TenantEntity { appointment_id: EntityId | null; direction: 'income' | 'expense'; amount_cents: MoneyCents; occurred_at: ISODateTime; description: string }
