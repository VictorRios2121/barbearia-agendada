import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/empresa/reservas-produtos')({ head: () => pageHead('Reservas de produtos', 'Área da empresa'), component: Page });
function Page() { return <ReservedPage title="Reservas de produtos" identifier="EMPRESA / RESERVAS-PRODUTOS" />; }
