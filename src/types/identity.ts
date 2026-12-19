import type { Entity, EntityId, TenantEntity, FileReference } from './common';
export interface Tenant extends Entity { name: string; slug: string }
/** Global identity; business access is represented by Membership. */
export interface User extends Entity { email: string }
export interface Membership extends TenantEntity { user_id: EntityId; role_id: EntityId }
export interface Role extends TenantEntity { name: string; permission_ids: EntityId[] }
/** Global permission dictionary; role bindings remain tenant scoped. */
export interface Permission extends Entity { key: string; description: string }
export interface Professional extends TenantEntity { membership_id: EntityId | null; name: string; photo: FileReference | null }
export interface Customer extends TenantEntity { name: string; phone: string; email: string | null }
export interface BusinessSettings extends TenantEntity { timezone: string; locale: string; logo: FileReference | null }
export interface AuditLog extends TenantEntity { actor_user_id: EntityId | null; action: string; entity_type: string; entity_id: EntityId; occurred_at: string }
/** No client-side declaration grants platform administrator access. */
export interface PlatformAccessRequirement { permission_key: string }
