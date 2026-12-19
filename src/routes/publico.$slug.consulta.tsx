import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/publico/$slug/consulta')({ head: () => pageHead('Consulta de agendamento', 'Área pública'), component: Page });
function Page() { return <ReservedPage title="Consulta de agendamento" identifier="PUBLIC / CONSULTA" />; }
