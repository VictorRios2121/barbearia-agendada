import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/empresa/agendamentos')({ head: () => pageHead('Agendamentos', 'Área da empresa'), component: Page });
function Page() { return <ReservedPage title="Agendamentos" identifier="EMPRESA / AGENDAMENTOS" />; }
