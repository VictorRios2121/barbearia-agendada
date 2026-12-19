import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/superadmin/controle-acesso')({ head: () => pageHead('Controle de acesso', 'Área superadmin'), component: Page });
function Page() { return <ReservedPage title="Controle de acesso" identifier="SUPERADMIN / CONTROLE-ACESSO" />; }
