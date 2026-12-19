# Modelo de dados — contratos TypeScript

São interfaces de projeto, não tabelas existentes. UUIDs são representados por EntityId; timestamps ISO e valores monetários em centavos. Entity contém id, created_at, updated_at. TenantEntity acrescenta tenant_id obrigatório. Não existem registros de demonstração.

| Arquivo em src/types | Entidades | Relacionamentos por IDs |
| --- | --- | --- |
| identity.ts | Tenant, User, Membership, Role, Permission, Professional, Customer, BusinessSettings, AuditLog | Membership → User/Role/Tenant; Role → Permission; Professional → Membership opcional; AuditLog → ator/entidade |
| scheduling.ts | Service, ServiceCategory, ProfessionalService, ServiceCombo, ComboItem, WorkingHours, Availability, ScheduleBlock, Appointment, AppointmentService, AppointmentStatus, Waitlist | Service → categoria; ProfessionalService → profissional/serviço; ComboItem → combo/serviço; horários/disponibilidade/bloqueio → profissional; Appointment → cliente/profissional/status; AppointmentService → agendamento/serviço/combo opcional; Waitlist → cliente/serviço/profissional opcional |
| loyalty.ts | LoyaltyProgram, LoyaltyTransaction, Reward, CommissionRule, CommissionTransaction | Transação de pontos → programa/cliente/agendamento opcional; Reward → programa; regra → profissional/serviço opcional; comissão → regra/agendamento/profissional |
| commercial.ts | Product, ProductCategory, ProductReservation, InventoryMovement, FinancialTransaction | Produto → categoria; reserva → produto/cliente/agendamento opcional; movimento → produto; financeiro → agendamento opcional |
| platform.ts | SubscriptionPlan, Subscription, Notification, Automation | Subscription → empresa/plano; Notification → destinatário/agendamento/automação opcionais |

## Escopo
Globais: Tenant (a própria empresa), User (identidade), Permission (dicionário), SubscriptionPlan (dicionário). Todas as demais entidades exigem tenant_id, inclusive Role, AppointmentStatus, Subscription, AuditLog e configurações. O tipo PlatformAccessRequirement é somente um requisito técnico futuro, não uma permissão concedida.

## Normalização e histórico
Referências entre entidades utilizam IDs. Nomes e contatos não são duplicados em agendamentos. AppointmentService guarda preço e duração como snapshots intencionais para preservar histórico, não como duplicação casual. Status é referenciado por ID; transições e valores finais ainda não definidos. Availability é um contrato de leitura: não implica criação de tabela materializada. Role.permission_ids é contrato de transporte; futura normalização SQL pode usar vínculo associativo. Tipos não determinam migrações automaticamente.

## PostgreSQL futuro
Chaves estrangeiras empresariais precisam verificar o mesmo tenant_id, inclusive relações indiretas. Índices por empresa e campos de consulta serão definidos por necessidade do módulo; não criar tabelas especulativas. RLS, grants, constraints, políticas de storage e testes de isolamento ainda pendentes. UUIDs serão gerados na camada de persistência. Nenhuma migration foi executada.

## Arquivos e valores
FileReference contém storage_path; logo e fotos não são guardados no banco como binário/base64. Fuso horário e locale pertencem a BusinessSettings. Precisão, validação de intervalos, restrições de comissões e status serão definidas nos módulos responsáveis. Não há fórmulas financeiras, cálculo de pontos ou disponibilidade nesta etapa.
