# Integrações reservadas
PostgreSQL e storage separado serão conectados via Lovable Cloud quando um módulo exigir persistência real. Etapa 00 não abre conexão, não cria tabelas e não oferece autenticação.
Antes de disponibilizar dados: autenticação real, membership verificada no servidor, RLS por tenant_id e acesso superadmin autorizado no servidor. Slug público não é autorização. Somente projeções públicas explícitas podem ser lidas anonimamente. Storage requer políticas próprias.
