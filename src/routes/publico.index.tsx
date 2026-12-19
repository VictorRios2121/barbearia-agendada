import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
import { ReservedPage } from '@/components/structural/reserved-page';
export const Route = createFileRoute('/publico/')({ head: () => pageHead('Acesso ao estabelecimento', 'Área pública'), component: PublicEntry });
function PublicEntry() { return <main className="foundation-home"><Link to="/">Ambientes</Link><ReservedPage title="Acesso ao estabelecimento" identifier="PUBLIC / ENTRY" /><p>O endereço público será resolvido pelo slug do estabelecimento. Nenhuma empresa foi cadastrada nesta etapa.</p></main>; }
