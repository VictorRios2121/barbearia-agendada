import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/superadmin/empresas')({ head: () => pageHead('Empresas', 'Área superadmin'), component: Page });
function Page() { return <ReservedPage title="Empresas" identifier="SUPERADMIN / EMPRESAS" />; }
