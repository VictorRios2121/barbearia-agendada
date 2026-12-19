import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/publico/$slug/agendamento')({ head: () => pageHead('Agendamento', 'Área pública'), component: Page });
function Page() { return <ReservedPage title="Agendamento" identifier="PUBLIC / AGENDAMENTO" />; }
