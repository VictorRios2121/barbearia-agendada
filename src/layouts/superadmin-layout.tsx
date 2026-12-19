import { Link, Outlet } from '@tanstack/react-router';
import { AreaFrame } from '@/components/structural/area-frame';
import { ADMIN_NAV } from '@/config/navigation';

export function SuperadminLayout() {
  const frame = <AreaFrame title="Área superadmin" internal navigation={ADMIN_NAV.map(item => <Link key={item.to} to={item.to} activeProps={{ 'aria-current': 'page' }}>{item.label}</Link>)}><Outlet /></AreaFrame>;
  return frame;
}
