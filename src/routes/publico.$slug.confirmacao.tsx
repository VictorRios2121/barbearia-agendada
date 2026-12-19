import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/publico/$slug/confirmacao')({ head: () => pageHead('Confirmação', 'Área pública'), component: Page });
function Page() { return <ReservedPage title="Confirmação" identifier="PUBLIC / CONFIRMACAO" />; }
