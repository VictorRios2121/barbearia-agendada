# Design system permanente

## Referência e escopo
A referência enviada orienta o contraste entre superfícies claras, preto e verde neon, com cantos arredondados e tipografia limpa. Não reutilizar sua marca, logotipo, composição integral, imagens financeiras, gráficos ou dados. A imagem é apenas referência e não integra os arquivos servidos pelo app.

Estas diretrizes substituem a neutralidade visual provisória da Etapa 00. A aplicação permanece estrutural, sem novas funcionalidades, dados fictícios, autenticação ou persistência. Consultar este documento antes de implementar qualquer módulo e preservar as funcionalidades aprovadas.

## Paleta oficial
| Papel | Cor | Token |
| --- | --- | --- |
| Primary | #D7FE03 | --primary |
| Secondary | #83AF3B | --secondary |
| Black | #000000 | --foreground (tema claro) |
| Background | #F5F5F8 | --background |
| Surface | #FFFFFF | --card |

Os valores são convertidos para oklch em src/styles.css. Tons neutros de texto e borda são derivados para hierarquia e contraste, não uma nova paleta. Usar preto sobre neon e verde secundário, nunca texto branco nessas cores. Verde neon reservado a ações principais, seleções e destaques. Usar --popover para superfícies de menus e --accent para itens destacados. Nenhum gradiente ou sombra decorativa.

## Tipografia
Urbanist, pesos 400, 500, 600 e 700, em toda a plataforma. Carregamento global com display=swap; --font-platform e --font-sans centralizam o uso. H1 46px no computador e redução fluida até 32px no celular; H2 22px; corpo 16px. Rótulos técnicos e textos auxiliares podem ser menores, sem perder legibilidade. Não adotar outra fonte sem autorização. A família genérica sans-serif é apenas fallback de carregamento.

## Tokens e componentes
Fonte única: src/styles.css. Espaçamentos --space-1/2/3/4/6/8/10/12 correspondem a 4/8/12/16/24/32/40/48px. Raio base --radius 16px; painéis --radius-panel 24px; controles --radius-control 12px. Borda --border-width 1px. Alvos de controle --control-height 44px. Transições --motion-duration 160ms, desativadas com prefers-reduced-motion.

Reutilizar componentes existentes, sem duplicar versões por módulo. Cards arredondados somente para agrupamentos necessários; superfícies claras, destaques em preto e bordas sutis. Botões contrastantes com fundo --primary e texto --primary-foreground; ações secundárias podem usar preto e texto claro. Foco visível com --ring. Ícones, quando necessários, minimalistas e funcionais; não acrescentar decoração sem finalidade. A navegação ativa usa neon com texto preto e aria-current, sem depender só da cor.

## Adaptação e governança
Mobile-first: navegação em linhas no celular e coluna lateral no computador; títulos fluidos; conteúdo sem transbordamento horizontal. Não criar dashboards genéricos, excesso de cards, bordas ou sombras, gradientes aleatórios ou elementos decorativos sem finalidade. Não alterar componentes existentes sem necessidade. Módulos futuros devem reutilizar estes tokens e não introduzir outra identidade.

A identidade da plataforma é independente da personalização dos estabelecimentos do plano Pro. A futura personalização deve ser limitada à superfície pública daquele estabelecimento e nunca alterar os tokens globais do painel administrativo central. Essa personalização não é implementada nesta etapa.

## Tema escuro
Não há controle de tema nesta etapa; superfícies claras são o padrão oficial. O bloco .dark mantém compatibilidade dos tokens existentes, reutilizando a mesma paleta, com texto claro sobre preto e texto preto sobre neon.
