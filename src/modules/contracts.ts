import type { EntityId, ISODateTime } from '@/types';
export type ModuleKey = 'core' | 'gestao' | 'monetizacao' | 'fidelizacao' | 'comercial' | 'automacao';
/** Producer owns booking facts. Consumers receive IDs and resolve within tenant. */
export interface AppointmentEvent {
  event_id: EntityId;
  tenant_id: EntityId;
  appointment_id: EntityId;
  occurred_at: ISODateTime;
  type: 'appointment.created' | 'appointment.updated' | 'appointment.cancelled';
  version: 1;
}
export interface AppointmentEventConsumer { handle(event: AppointmentEvent): Promise<void> }
export interface ModuleDescriptor { key: ModuleKey; stage: string; status: 'reserved'; responsibilities: readonly string[] }
/** Contracts only: no event bus, handlers, side effects or cross-module imports. */
