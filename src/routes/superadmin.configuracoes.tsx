import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/superadmin/configuracoes')({ head: () => pageHead('Configurações da plataforma', 'Área superadmin'), component: Page });
function Page() { return <ReservedPage title="Configurações da plataforma" identifier="SUPERADMIN / CONFIGURACOES" />; }
