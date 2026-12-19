import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/superadmin/assinaturas')({ head: () => pageHead('Assinaturas', 'Área superadmin'), component: Page });
function Page() { return <ReservedPage title="Assinaturas" identifier="SUPERADMIN / ASSINATURAS" />; }
