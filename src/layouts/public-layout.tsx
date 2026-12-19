import { Link, Outlet } from '@tanstack/react-router';
import { AreaFrame } from '@/components/structural/area-frame';
import { PUBLIC_NAV } from '@/config/navigation';
export function PublicLayout({ slug }: { slug: string }) {
  return <AreaFrame title="Área pública" navigation={<>
    <Link to="/publico/$slug" params={{ slug }} activeOptions={{ exact: true }} activeProps={{ 'aria-current': 'page' }}>Estabelecimento</Link>
    {PUBLIC_NAV.map(item => <Link key={item.to} to={item.to} params={{ slug }} activeProps={{ 'aria-current': 'page' }}>{item.label}</Link>)}
  </>}><Outlet /></AreaFrame>;
}
