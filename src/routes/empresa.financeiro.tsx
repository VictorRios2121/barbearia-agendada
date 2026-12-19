import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/empresa/financeiro')({ head: () => pageHead('Financeiro', 'Área da empresa'), component: Page });
function Page() { return <ReservedPage title="Financeiro" identifier="EMPRESA / FINANCEIRO" />; }
