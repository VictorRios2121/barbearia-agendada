import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/empresa/profissionais')({ head: () => pageHead('Profissionais', 'Área da empresa'), component: Page });
function Page() { return <ReservedPage title="Profissionais" identifier="EMPRESA / PROFISSIONAIS" />; }
