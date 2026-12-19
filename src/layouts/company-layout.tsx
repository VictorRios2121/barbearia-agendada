import { Link, Outlet } from '@tanstack/react-router';
import { AreaFrame } from '@/components/structural/area-frame';
import { COMPANY_NAV } from '@/config/navigation';
import { TenantProvider } from "@/contexts/tenant-context";
export function CompanyLayout() {
  const frame = <AreaFrame title="Área da empresa" internal navigation={COMPANY_NAV.map(item => <Link key={item.to} to={item.to} activeProps={{ 'aria-current': 'page' }}>{item.label}</Link>)}><Outlet /></AreaFrame>;
  return <TenantProvider scope={null}>{frame}</TenantProvider>;
}
