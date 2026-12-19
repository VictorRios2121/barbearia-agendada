import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/superadmin/')({ head: () => pageHead('Administração da plataforma', 'Área superadmin'), component: Page });
function Page() { return <ReservedPage title="Administração da plataforma" identifier="SUPERADMIN / INDEX" />; }
