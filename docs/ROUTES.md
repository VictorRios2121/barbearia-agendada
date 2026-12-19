# Rotas estruturais

Cada rota abaixo possui arquivo de página próprio e contêiner reservado. Nenhuma carrega dados reais. Navegação interna usa TanStack Link; layouts pais usam Outlet. `:slug` corresponde a `$slug` nos arquivos TanStack e representa uma empresa ainda não resolvida, não uma empresa fictícia.

## Fundação
- `/`

## Área pública
- `/publico`
- `/publico/:slug`
- `/publico/:slug/agendamento`
- `/publico/:slug/confirmacao`
- `/publico/:slug/reserva-produtos`
- `/publico/:slug/consulta`
- `/publico/:slug/cancelamento`
- `/publico/:slug/reagendamento`

## Área da empresa
- `/empresa`
- `/empresa/dashboard`
- `/empresa/agenda`
- `/empresa/agendamentos`
- `/empresa/profissionais`
- `/empresa/servicos`
- `/empresa/combos`
- `/empresa/clientes`
- `/empresa/fidelidade`
- `/empresa/comissoes`
- `/empresa/produtos`
- `/empresa/reservas-produtos`
- `/empresa/financeiro`
- `/empresa/relatorios`
- `/empresa/lista-espera`
- `/empresa/notificacoes`
- `/empresa/configuracoes`
- `/empresa/assinatura`

## Área superadmin
- `/superadmin`
- `/superadmin/visao-geral`
- `/superadmin/empresas`
- `/superadmin/usuarios`
- `/superadmin/planos`
- `/superadmin/assinaturas`
- `/superadmin/receita-recorrente`
- `/superadmin/custos`
- `/superadmin/cupons`
- `/superadmin/controle-acesso`
- `/superadmin/configuracoes`

## Acesso
As páginas internas são cascas técnicas abertas sem dados, não áreas autenticadas operacionais. Não existe login simulado. Antes de implementar qualquer leitura ou escrita empresarial, criar autenticação e autorização reais no servidor e RLS. O público não requer conta; futura prova segura de reserva ainda pendente. `/publico` é entrada técnica sem lista fictícia de empresas. As páginas têm metadados técnicos próprios e noindex durante esta etapa.
