import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/empresa/relatorios')({ head: () => pageHead('Relatórios', 'Área da empresa'), component: Page });
function Page() { return <ReservedPage title="Relatórios" identifier="EMPRESA / RELATORIOS" />; }
