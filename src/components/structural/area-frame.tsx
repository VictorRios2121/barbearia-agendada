import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
export function AreaFrame({ title, navigation, children, internal = false }: { title: string; navigation: ReactNode; children: ReactNode; internal?: boolean }) {
  return <div className="area-frame">
    <a className="skip-link" href="#conteudo">Ir para conteúdo</a>
    <header className="area-header"><Link to="/">SaaS de agendamentos</Link><span>{title}</span><span className="technical-label">ETAPA 00</span></header>
    {internal && <p className="structure-notice">Somente estrutura. Autenticação e autorização ainda não implementadas; nenhum dado empresarial é disponibilizado.</p>}
    <div className="area-body"><aside><nav aria-label={`Navegação — ${title}`}>{navigation}</nav></aside><main id="conteudo">{children}</main></div>
  </div>;
}
