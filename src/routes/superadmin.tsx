import { createFileRoute } from '@tanstack/react-router';
import { SuperadminLayout } from '@/layouts/superadmin-layout';
export const Route = createFileRoute('/superadmin')({ component: SuperadminLayout });
