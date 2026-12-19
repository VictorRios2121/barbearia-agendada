# Mapa dos módulos

Cada módulo possui `index.ts` (descritor), `types/index.ts` e reservas internas `components/`, `services/`, `hooks/`, com README de escopo. Nenhum serviço está implementado.

| Módulo | Pasta | Responsabilidades reservadas |
| --- | --- | --- |
| 01 CORE | core | Agendamento público, profissionais, serviços, combos, disponibilidade, confirmação |
| 02 GESTÃO | gestao | Agenda administrativa, dashboard, clientes, financeiro, relatórios, controle de faltas, lista de espera |
| 03 MONETIZAÇÃO | monetizacao | Planos, assinaturas, permissões por plano, limites, administração do SaaS |
| 04 FIDELIZAÇÃO | fidelizacao | Programa de fidelidade, pontos, recompensas, recorrência, comissões, metas |
| 05 COMERCIAL | comercial | Catálogo, estoque, reserva de produtos, intenção de compra, vendas presenciais |
| 06 AUTOMAÇÃO | automacao | WhatsApp, confirmações, lembretes, notificações, reagendamentos e futuras automações |

## Contrato de integração
`src/modules/contracts.ts` define `AppointmentEvent` com event_id, tenant_id, appointment_id, occurred_at, version e tipo de evento, e `AppointmentEventConsumer` como interface. Nenhum bus ou handler está ativo. CORE será produtor dos fatos de agendamento; consumidores recebem IDs e resolvem somente dentro da empresa correspondente. Agendamento é a entidade central; produtores não importam consumidores. Tipos compartilhados não importam módulos.

Futuros contratos além dos eventos deverão nascer na camada compartilhada, nunca por importação direta de internals. Evitar duplicação de regras. Entitlements são consumidos da camada central, não reimplementados nas páginas.
