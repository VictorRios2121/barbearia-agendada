import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead } from '@/config/metadata';
export const Route = createFileRoute('/')({ head: () => pageHead('Ambientes', 'Fundação'), component: Index });
function Index() {
  return <main className="foundation-home">
    <p className="technical-label">ETAPA 00 — ESQUELETO ESTRUTURAL</p>
    <h1>SaaS de agendamentos</h1>
    <p className="home-description">Estrutura dos ambientes</p>
    <nav aria-label="Ambientes" className="environment-list">
      <Link to="/publico"><strong>Área pública</strong><span>Estrutura de atendimento ao cliente</span></Link>
      <Link to="/empresa"><strong>Área da empresa</strong><span>Estrutura administrativa do estabelecimento</span></Link>
      <Link to="/superadmin"><strong>Área superadmin</strong><span>Estrutura de administração da plataforma</span></Link>
    </nav>
    <p className="home-note">Páginas reservadas, sem dados ou funcionalidades operacionais.</p>
  </main>;
}
