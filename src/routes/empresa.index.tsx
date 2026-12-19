import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/empresa/')({ head: () => pageHead('Ambiente da empresa', 'Área da empresa'), component: Page });
function Page() { return <ReservedPage title="Ambiente da empresa" identifier="EMPRESA / INDEX" />; }
