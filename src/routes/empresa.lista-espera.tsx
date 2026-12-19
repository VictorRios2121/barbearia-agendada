import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/empresa/lista-espera')({ head: () => pageHead('Lista de espera', 'Área da empresa'), component: Page });
function Page() { return <ReservedPage title="Lista de espera" identifier="EMPRESA / LISTA-ESPERA" />; }
