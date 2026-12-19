import { createContext, useContext, type ReactNode } from 'react';
import type { TenantScope } from '@/types';
/** No tenant is inferred from navigation; server resolution is pending. */
const TenantContext = createContext<TenantScope | null>(null);
export function TenantProvider({ scope, children }: { scope: TenantScope | null; children: ReactNode }) {
  return <TenantContext.Provider value={scope}>{children}</TenantContext.Provider>;
}
export function useTenantScope(): TenantScope | null { return useContext(TenantContext); }
