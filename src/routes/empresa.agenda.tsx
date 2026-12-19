import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/empresa/agenda')({ head: () => pageHead('Agenda', 'Área da empresa'), component: Page });
function Page() { return <ReservedPage title="Agenda" identifier="EMPRESA / AGENDA" />; }
