import type { EntityId, PageRequest } from '@/types';
/** Tenant identifier is mandatory in every business cache namespace. */
export const tenantQueryKey = (tenant_id: EntityId, resource: string, page: PageRequest) =>
  ['tenant', tenant_id, resource, page] as const;
