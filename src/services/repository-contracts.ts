import type { EntityId, PageRequest, PageResult, TenantEntity, TenantScope } from '@/types';
/** Implementation must verify membership on server and enforce database RLS.
 * All foreign-key lookups must match tenant_id, not only the record id.
 * No implementation or database call is provided in Stage 00. */
export interface TenantReadRepository<T extends TenantEntity> {
  list(scope: TenantScope, page: PageRequest): Promise<PageResult<T>>;
  findById(scope: TenantScope, id: EntityId): Promise<T | null>;
}
