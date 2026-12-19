import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/superadmin/visao-geral')({ head: () => pageHead('Visão geral', 'Área superadmin'), component: Page });
function Page() { return <ReservedPage title="Visão geral" identifier="SUPERADMIN / VISAO-GERAL" />; }
