import { createFileRoute } from '@tanstack/react-router';
import { PublicLayout } from '@/layouts/public-layout';
export const Route = createFileRoute('/publico/$slug')({ component: EstablishmentLayout });
function EstablishmentLayout() { const { slug } = Route.useParams(); return <PublicLayout slug={slug} />; }
