import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/empresa/fidelidade')({ head: () => pageHead('Fidelidade', 'Área da empresa'), component: Page });
function Page() { return <ReservedPage title="Fidelidade" identifier="EMPRESA / FIDELIDADE" />; }
