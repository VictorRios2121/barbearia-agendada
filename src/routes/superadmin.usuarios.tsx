import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/superadmin/usuarios')({ head: () => pageHead('Usuários', 'Área superadmin'), component: Page });
function Page() { return <ReservedPage title="Usuários" identifier="SUPERADMIN / USUARIOS" />; }
