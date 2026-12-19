import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/empresa/notificacoes')({ head: () => pageHead('Notificações', 'Área da empresa'), component: Page });
function Page() { return <ReservedPage title="Notificações" identifier="EMPRESA / NOTIFICACOES" />; }
