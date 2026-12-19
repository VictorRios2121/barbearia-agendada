import { describe, expect, it } from 'vitest';
import { PLANS } from '@/config/plans';
import { hasEntitlement } from '@/services/entitlements';

describe('Commercial rules supplied for Stage 00', () => {
  it('Essencial costs R$ 159,99 per month', () => { expect(PLANS.essencial.monthly_price_cents).toBe(15999); });
  it('Pro costs R$ 195,75 per month', () => { expect(PLANS.pro.monthly_price_cents).toBe(19575); });
  it('Essencial does not include the product catalog', () => { expect(hasEntitlement('essencial', 'product_catalog')).toBe(false); });
  it('Essencial does not include visual customization', () => { expect(hasEntitlement('essencial', 'visual_customization')).toBe(false); });
  it('Pro includes the product catalog', () => { expect(hasEntitlement('pro', 'product_catalog')).toBe(true); });
  it('Pro includes visual customization', () => { expect(hasEntitlement('pro', 'visual_customization')).toBe(true); });
  it('An unresolved plan grants neither capability', () => {
    expect(hasEntitlement(null, 'product_catalog')).toBe(false);
    expect(hasEntitlement(null, 'visual_customization')).toBe(false);
  });
});
