import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

// Matching tests exercise each reserved page without data or authentication.
describe("Stage 00 route coverage", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  it.each(['/', '/publico', '/publico/route-contract', '/publico/route-contract/agendamento', '/publico/route-contract/confirmacao', '/publico/route-contract/reserva-produtos', '/publico/route-contract/consulta', '/publico/route-contract/cancelamento', '/publico/route-contract/reagendamento', '/empresa', '/empresa/dashboard', '/empresa/agenda', '/empresa/agendamentos', '/empresa/profissionais', '/empresa/servicos', '/empresa/combos', '/empresa/clientes', '/empresa/fidelidade', '/empresa/comissoes', '/empresa/produtos', '/empresa/reservas-produtos', '/empresa/financeiro', '/empresa/relatorios', '/empresa/lista-espera', '/empresa/notificacoes', '/empresa/configuracoes', '/empresa/assinatura', '/superadmin', '/superadmin/visao-geral', '/superadmin/empresas', '/superadmin/usuarios', '/superadmin/planos', '/superadmin/assinaturas', '/superadmin/receita-recorrente', '/superadmin/custos', '/superadmin/cupons', '/superadmin/controle-acesso', '/superadmin/configuracoes'])('resolves %s to a structural page', (path) => {
    const last = router.matchRoutes(path).at(-1);
    expect(last?.routeId).not.toBe(rootRouteId);
    expect(last?.pathname.replace(/\/$/, '') || '/').toBe(path);
  });
});
