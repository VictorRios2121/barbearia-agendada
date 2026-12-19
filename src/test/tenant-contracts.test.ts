import { describe, expect, it } from 'vitest';
import { tenantQueryKey } from '@/utils/query-keys';

describe('Tenant cache contract', () => {
  it('Separates namespaces for different companies and pages', () => {
    const first = tenantQueryKey('tenant-a', 'appointments', { limit: 25 });
    expect(first).not.toEqual(tenantQueryKey('tenant-b', 'appointments', { limit: 25 }));
    expect(first).not.toEqual(tenantQueryKey('tenant-a', 'appointments', { limit: 25, cursor: 'next' }));
  });
});
