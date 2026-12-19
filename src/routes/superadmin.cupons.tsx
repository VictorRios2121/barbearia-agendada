import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/superadmin/cupons')({ head: () => pageHead('Cupons', 'Área superadmin'), component: Page });
function Page() { return <ReservedPage title="Cupons" identifier="SUPERADMIN / CUPONS" />; }
