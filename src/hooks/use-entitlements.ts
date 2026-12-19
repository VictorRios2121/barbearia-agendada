import { hasEntitlement } from '@/services/entitlements';
import type { EntitlementKey, PlanKey } from '@/types';
/** Consumers must supply a server-verified plan in future modules. */
export function useEntitlements(plan: PlanKey | null) {
  return { allows: (key: EntitlementKey) => hasEntitlement(plan, key) };
}
