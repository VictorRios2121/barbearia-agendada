/** UUIDs are supplied by the persistence layer, never demo identifiers. */
export type EntityId = string;
export type ISODateTime = string;
export type ISODate = string;
export type MoneyCents = number;
export interface Entity { id: EntityId; created_at: ISODateTime; updated_at: ISODateTime }
export interface TenantEntity extends Entity { tenant_id: EntityId }
export interface TenantScope { tenant_id: EntityId }
export interface FileReference { storage_path: string }
export interface PageRequest { cursor?: string; limit: number }
export interface PageResult<T> { items: T[]; next_cursor: string | null }
