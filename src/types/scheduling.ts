import type { EntityId, TenantEntity, ISODateTime, MoneyCents } from './common';
export interface Service extends TenantEntity { category_id: EntityId | null; name: string; duration_minutes: number; price_cents: MoneyCents }
export interface ServiceCategory extends TenantEntity { name: string }
export interface ProfessionalService extends TenantEntity {
  professional_id: EntityId;
  service_id: EntityId;
  /** When null, use the service's default price. */
  price_cents: MoneyCents | null;
  /** When null, use the service's default duration. */
  duration_minutes: number | null;
}
export type CreateProfessionalServiceInput = Pick<ProfessionalService, 'tenant_id' | 'professional_id' | 'service_id'> &
  Partial<Pick<ProfessionalService, 'price_cents' | 'duration_minutes'>>;
export type UpdateProfessionalServiceInput = Partial<Pick<ProfessionalService, 'price_cents' | 'duration_minutes'>>;
export interface ServiceCombo extends TenantEntity { name: string; price_cents: MoneyCents }
export interface ComboItem extends TenantEntity { combo_id: EntityId; service_id: EntityId; position: number }
export interface WorkingHours extends TenantEntity { professional_id: EntityId; weekday: number; starts_at: string; ends_at: string }
export interface Availability extends TenantEntity { professional_id: EntityId; starts_at: ISODateTime; ends_at: ISODateTime }
export interface ScheduleBlock extends TenantEntity { professional_id: EntityId; starts_at: ISODateTime; ends_at: ISODateTime; reason: string | null }
/** Status dictionary: transitions will be specified in Module 01. */
export interface AppointmentStatus extends TenantEntity { key: string; label: string }
export interface Appointment extends TenantEntity { customer_id: EntityId; professional_id: EntityId; status_id: EntityId; starts_at: ISODateTime; ends_at: ISODateTime }
/** Price and duration snapshots preserve historical booking facts. */
export interface AppointmentService extends TenantEntity { appointment_id: EntityId; service_id: EntityId; combo_id: EntityId | null; price_cents: MoneyCents; duration_minutes: number }
export interface Waitlist extends TenantEntity { customer_id: EntityId; service_id: EntityId; professional_id: EntityId | null; desired_date: string }
