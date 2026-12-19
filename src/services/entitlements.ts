import { PLANS } from '@/config/plans';
import type { EntitlementKey, PlanKey } from '@/types';
/** Capability definition only. Not an authorization or active-subscription check. */
export function hasEntitlement(plan: PlanKey | null, entitlement: EntitlementKey): boolean {
  return plan !== null && PLANS[plan].entitlements[entitlement];
}
