# Arquitetura do projeto — Etapa 00

## Escopo
Fundação estrutural React + TypeScript na stack padrão Lovable: TanStack Start, TanStack Router, Vite e Tailwind CSS v4. Não há regras de agendamento, persistência, autenticação, cobrança ou dados fictícios. A identidade visual posteriormente fornecida está definida em DESIGN_SYSTEM.md. Esta etapa encerra antes do Módulo 01.

## Camadas
```text
src/
  components/structural/   Contêineres e navegação compartilhados
  components/ui/          Componentes reutilizáveis da stack
  routes/                 Pages: páginas e rotas de arquivo TanStack
  layouts/                Área pública, empresa, superadmin
  modules/                Seis módulos independentes e contratos
  hooks/                  Hooks compartilhados
  services/               Entitlements e contratos de repositório
  types/                  Entidades e identificadores compartilhados
  contexts/               Contexto de empresa ainda não resolvido
  integrations/           Reserva para conexão futura
  utils/                  Chaves de consulta por empresa
  config/                 Configurações, navegação, planos e metadados
  test/                   Verificações da fundação
```
A camada Pages é `src/routes`, sem `src/pages`: evita router paralelo e mantém roteamento e carregamento sob demanda da stack. Routes compõem layouts e contêineres; lógica futura pertence ao módulo correspondente. Root mantém QueryClientProvider, Outlet e tratamento de erros. Cada página de conteúdo possui metadados técnicos e noindex nesta etapa.

## Multiempresa e segurança
`TenantEntity` exige `tenant_id`. Identidades User são globais; Membership associa usuário, empresa e Role. Role é empresarial; Permission e SubscriptionPlan são dicionários globais. Tenant representa a própria empresa e não referencia um tenant pai.

TenantContext inicia não resolvido (`null`): navegar até `/empresa` não autentica ninguém, não resolve empresa e não concede acesso. Slug público também não autoriza acesso privado. As páginas internas abertas nesta etapa mostram somente estrutura e aviso explícito; não há conteúdo empresarial a proteger nem segurança simulada.

Antes de conectar dados: autenticação real, membership verificada no servidor, autorização por função, RLS exigindo tenant_id e vínculo autorizado, relacionamentos com chave composta `(tenant_id, id)` ou validação equivalente, e storage com políticas próprias. Superadmin precisa de autorização de plataforma independente; o nome da rota não é autorização. Leitura pública usará projeções restritas; cliente final não deverá criar conta. Cancelamento, consulta e reagendamento exigirão prova segura da reserva a ser definida, nunca apenas um ID público.

## Desempenho e evolução
Repositórios exigem escopo de empresa e paginação por cursor; chaves de cache incluem tenant_id, recurso e página. Nenhuma consulta é executada nesta etapa. Implementações futuras deverão validar tamanho da página, indexar consultas por tenant_id e campos de filtro/ordenação, selecionar apenas campos necessários e evitar leituras de todas as empresas. Componentes de rota usam divisão de código automática da stack.

Arquivos serão armazenados separadamente; entidades guardam caminhos de storage, não imagens binárias ou base64. Usar Lovable Cloud quando a persistência for necessária. Sem tabelas ou migrações nesta etapa.

## Referência obrigatória
Antes de qualquer próximo prompt, ler este documento e MODULE_MAP, DATA_MODEL, ROUTES, DEPENDENCIES, IMPLEMENTATION_STATUS e DESIGN_SYSTEM. Alterar apenas o módulo solicitado, avaliar dependências antes de mudar rotas e preservar funcionalidades aprovadas.
