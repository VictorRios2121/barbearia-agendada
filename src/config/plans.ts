import type { EntitlementKey, PlanKey } from '@/types';
interface PlanDefinition { name: string; monthly_price_cents: number; currency: 'BRL'; entitlements: Readonly<Record<EntitlementKey, boolean>> }
export const PLANS = {
  essencial: { name: 'Essencial', monthly_price_cents: 15999, currency: 'BRL', entitlements: { product_catalog: false, visual_customization: false } },
  pro: { name: 'Pro', monthly_price_cents: 19575, currency: 'BRL', entitlements: { product_catalog: true, visual_customization: true } },
} as const satisfies Record<PlanKey, PlanDefinition>;
