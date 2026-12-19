import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/superadmin/planos')({ head: () => pageHead('Planos', 'Área superadmin'), component: Page });
function Page() { return <ReservedPage title="Planos" identifier="SUPERADMIN / PLANOS" />; }
