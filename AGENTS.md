<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->


## Architecture — Stage 00
- Read docs/PROJECT_ARCHITECTURE.md, MODULE_MAP.md, DATA_MODEL.md, ROUTES.md, DEPENDENCIES.md and IMPLEMENTATION_STATUS.md before future work; they define the progressive module boundaries.
- Keep TanStack Start file routes in src/routes (the Pages layer), reusable layouts in src/layouts and structural UI in src/components; this preserves the standard stack without a competing router.
- Keep six modules under src/modules with their own components, hooks, services and types; use shared contracts instead of cross-module internal imports to avoid circular dependencies.
- Use tenant_id on business entities and explicit tenant scope in repository contracts and cache keys; server membership checks, tenant-matched relationships and RLS must precede actual business data access.
- Global identities and permission/plan dictionaries are platform entities; memberships and roles are tenant scoped, and platform administration requires independent server authorization.
- Centralize plan prices in src/config/plans.ts and capabilities in src/services/entitlements.ts; entitlements are not an authorization or billing implementation.
- No persistence adapter or authentication is implemented in Stage 00; connect Lovable Cloud only when real storage or accounts are requested, and never present UI-only guards as data security.

## Permanent design system
- Read docs/DESIGN_SYSTEM.md before new modules; reuse src/styles.css semantic tokens and Urbanist, keeping establishment customization scoped away from the central platform to preserve its identity.
