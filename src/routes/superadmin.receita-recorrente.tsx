import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/superadmin/receita-recorrente')({ head: () => pageHead('Receita recorrente', 'Área superadmin'), component: Page });
function Page() { return <ReservedPage title="Receita recorrente" identifier="SUPERADMIN / RECEITA-RECORRENTE" />; }
