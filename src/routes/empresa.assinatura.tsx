import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/empresa/assinatura')({ head: () => pageHead('Assinatura', 'Área da empresa'), component: Page });
function Page() { return <ReservedPage title="Assinatura" identifier="EMPRESA / ASSINATURA" />; }
