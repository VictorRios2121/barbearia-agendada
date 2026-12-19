import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/empresa/clientes')({ head: () => pageHead('Clientes', 'Área da empresa'), component: Page });
function Page() { return <ReservedPage title="Clientes" identifier="EMPRESA / CLIENTES" />; }
