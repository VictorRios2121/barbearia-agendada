import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/publico/$slug/cancelamento')({ head: () => pageHead('Cancelamento', 'Área pública'), component: Page });
function Page() { return <ReservedPage title="Cancelamento" identifier="PUBLIC / CANCELAMENTO" />; }
