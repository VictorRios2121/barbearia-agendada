# Dependências e contratos

## Stack presente
React 19 e TypeScript; TanStack Start/Router para SSR, navegação tipada e divisão automática de componentes de rota; TanStack Query para cache futuro; Vite e Tailwind v4; componentes Radix/shadcn reutilizáveis da stack. Vitest e Testing Library disponíveis para testes. Nenhum pacote adicional foi necessário para Etapa 00. Bibliotecas presentes no template, como gráficos, não são usadas pelas páginas estruturais.

## Direção permitida
```text
routes → layouts → components estruturais
routes futuras → API pública do módulo solicitado
modules → contratos compartilhados / types / services / config
services → types / config
contexts e hooks → types / services
config de navegação → caminhos de routes (sem importação de código de rota)
```
Nenhum módulo importa internals de outro módulo. Descritores são reservas estáticas sem efeitos colaterais. CORE publica fatos; consumidores de GESTÃO, FIDELIZAÇÃO, COMERCIAL e AUTOMAÇÃO poderão aderir ao contrato de agendamento sem importação recíproca. MONETIZAÇÃO utilizará a configuração de planos central; outros módulos consultarão entitlements em vez de importar internals de monetização.

## Contratos preparados
- TenantReadRepository: leitura por tenant e ID, listagem paginada por cursor, sem adaptador real.
- PageRequest/PageResult: paginação sem consultas ativas.
- tenantQueryKey: namespace empresarial em cache.
- AppointmentEvent/AppointmentEventConsumer: integração futura por IDs e versão, sem bus ativo.
- TenantScope/TenantContext: escopo explícito, não resolvido, não autenticação.
- PLANS/hasEntitlement: preços e dois recursos definidos; não assinatura ativa nem autorização.

## Integrações pendentes
Lovable Cloud/PostgreSQL, storage e autenticação reais só serão habilitados quando necessários. Não há cliente de banco, endpoint, provedor WhatsApp, gateway de pagamento ou serviço externo conectado. Cobrança não faz parte da Etapa 00.
