import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/superadmin/custos')({ head: () => pageHead('Custos', 'Área superadmin'), component: Page });
function Page() { return <ReservedPage title="Custos" identifier="SUPERADMIN / CUSTOS" />; }
