import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/empresa/comissoes')({ head: () => pageHead('Comissões', 'Área da empresa'), component: Page });
function Page() { return <ReservedPage title="Comissões" identifier="EMPRESA / COMISSOES" />; }
