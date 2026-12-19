import { createFileRoute } from '@tanstack/react-router';
import { CompanyLayout } from '@/layouts/company-layout';
export const Route = createFileRoute('/empresa')({ component: CompanyLayout });
