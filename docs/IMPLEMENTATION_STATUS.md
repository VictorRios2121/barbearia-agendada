# Status de implementação

## Etapa 00 — escopo criado
- Estrutura React/TypeScript modular, camadas separadas e componentes reutilizáveis.
- Três layouts separados, com navegação, páginas reservadas e adaptação a telas menores.
- Seis módulos reservados com organização interna e contratos de integração sem dependências circulares.
- Todas as entidades solicitadas como interfaces TypeScript, relacionamentos por IDs e tenant_id nas entidades empresariais.
- Planos centralizados: Essencial 15999 centavos/mês, Pro 19575 centavos/mês, moeda BRL. Essencial sem catálogo e personalização; Pro com ambos. Demais permissões indefinidas.
- Repositórios paginados e cache por empresa como contratos sem I/O.
- Documentação de arquitetura, módulos, modelo, rotas, dependências e status.
- Sem dados fictícios, funcionalidades operacionais, migrações, cobrança. Design system permanente aplicado posteriormente às telas estruturais conforme docs/DESIGN_SYSTEM.md.

## Pendências para Módulo 01
1. Definir regras e critérios do agendamento público, serviços, profissionais, combos, disponibilidade e confirmação.
2. Conectar Lovable Cloud quando necessária persistência; definir schema mínimo sem tabelas especulativas e implementar storage separado quando necessário.
3. Implementar autenticação real de proprietário/profissional, resolução de tenant, membership e autorização; RLS, políticas de storage e vínculos seguros dentro do tenant antes de expor dados.
4. Definir resolução de estabelecimento por slug e projeção pública segura, sem exigir conta do cliente final.
5. Definir prova segura para consulta/alteração de reserva, validações, proteção de dados pessoais e controle de concorrência para evitar sobreposição de agendamentos.
6. Implementar repositórios e componentes reais somente do CORE, com paginação, índices necessários e testes de isolamento e comportamento.

## Outros módulos
GESTÃO, MONETIZAÇÃO, FIDELIZAÇÃO, COMERCIAL e AUTOMAÇÃO continuam reservados. Não implementar billing, comissões, pontos, estoque ou mensagens sem prompt próprio. Preço configurado não é cobrança ativa; capability não é autorização.

## Verificação
Testes mantidos em src/test cobrem preços, permissões definidas, namespace de cache empresarial e correspondência de todas as rotas. A verificação visual deve exercitar navegação entre ambientes e páginas, incluindo tela estreita. A compilação é conferida pelo registro de build da plataforma. Isso não valida segurança de persistência inexistente, pagamentos, disponibilidade ou envio de notificações.

## Resultado da verificação da Etapa 00
- 47 testes passaram (preços, entitlements, cache por empresa e rotas).
- 38 rotas abriram no navegador com HTTP 200 e título de página, sem erros de console ou execução.
- Quatro vistas em largura de celular sem transbordamento horizontal.
- Compilação da plataforma: build OK após os arquivos de aplicação.
- Não se afirma validação de isolamento em banco ou autenticação: esses serviços não existem nesta etapa.

## Limite
Parar na Etapa 00. Consultar estes seis documentos obrigatoriamente antes da etapa seguinte.

## Verificação do design system permanente
- 47 testes da fundação passaram após a aplicação visual.
- Entrada e páginas de empresa, superadmin e área pública conferidas em 1280×1800 e 390×844, sem transbordamento horizontal.
- Urbanist carregada no navegador; H1 de 46px no computador, seleções neon com aria-current e redução de movimento conferidas.
- Navegação da entrada para empresa e Agenda exercitada, sem erros de console ou execução.
- Apenas apresentação e documentação alteradas; módulos operacionais permanecem reservados.
