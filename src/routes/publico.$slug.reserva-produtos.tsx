import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/publico/$slug/reserva-produtos')({ head: () => pageHead('Reserva de produtos', 'Área pública'), component: Page });
function Page() { return <ReservedPage title="Reserva de produtos" identifier="PUBLIC / RESERVA-PRODUTOS" />; }
