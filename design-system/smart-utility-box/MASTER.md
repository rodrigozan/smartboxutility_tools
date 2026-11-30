# Design System · Smart Utility Box (MASTER)

Fonte da verdade visual. Páginas com regra própria ganham arquivo em `pages/<pagina>.md`, que sobrescreve este.
Skills: `ui-ux-pro-max` (tokens, contraste, checklist), `frontend-design` (direção de arte), `apple-design` (movimento e folha mobile).
Tokens prontos para uso: `tokens.css` nesta pasta. Implementação de referência: `mockups/sprint-0/src/site/site.css`.

## Direção de arte

**Ideia:** uma caixa organizadora de verdade. Cada categoria é um compartimento; cada compartimento tem uma etiqueta de rotulador (fita amarela em relevo). A home abre com a caixa aberta e a busca filtra os compartimentos ao vivo.

**Por que não a sugestão automática:** o `ui-ux-pro-max --design-system` sugeriu fundo creme `#FFFBEB`, acento âmbar `#D97706` e Inter. É exatamente o padrão mais comum de página gerada por IA (creme + acento quente + Inter), e os concorrentes usam azul (10015 `#474bff`, TinyWow e Omni azuis). Troquei por vermelho de caixa de ferramentas com fita amarela, que nenhum dos três usa e vem do próprio objeto.

Elemento memorável (um só): a fita de etiqueta (`.tape`). Todo o resto é quieto.

## Cores

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--bg` | `#ffffff` | `#131315` | Fundo |
| `--surface` | `#f6f3f2` | `#1c1b1e` | Painéis, campos de busca, linhas de tabela |
| `--surface-2` | `#ece7e5` | `#26252a` | Badge "Em breve", trilho de switch |
| `--ink` | `#17181c` | `#f2efee` | Texto principal |
| `--ink-2` | `#4b4d55` | `#aeaaa8` | Texto secundário (AA sobre `--bg` e `--surface`) |
| `--line` | `#e2dcda` | `#2e2c31` | Bordas e divisórias |
| `--brand` | `#c8261a` | `#ff5a46` | Faixas grandes (hero), botão primário, links |
| `--brand-ink` | `#ffffff` | `#17181c` | Texto sobre `--brand` |
| `--brand-deep` | `#9e1d13` | `#ff8173` | Hover do primário, fundo da "caixa" |
| `--tape` | `#ffd23f` | `#f5c518` | Fita de etiqueta, badge "Nova", destaque do TL;DR |
| `--ok` | `#17734a` | `#4cc38a` | Sucesso, "Disponível" |
| `--err` | `#b42318` | `#ff7b6e` | Erro (sempre com ícone + texto, nunca só cor) |
| `--focus` | `#1b5fd6` | `#7aa7ff` | Anel de foco (azul, para não se confundir com a marca) |

Cores de categoria (fita da categoria, ícones, borda dos cards de artigo):

| Categoria | Claro | Escuro |
|---|---|---|
| Texto | `#2b59c3` | `#8fb0ff` |
| Imagens | `#0e7c66` | `#4fd1b0` |
| Conversores e calculadoras | `#7a4cc2` | `#c4a2ff` |
| Geradores | `#9a6412` | `#f0b75a` |
| Lazer e dia a dia | `#b83269` | `#ff8fbd` |
| Content Creator | `#30343c` | `#c9ccd3` |

Regras: vermelho em campos grandes e no CTA, nunca em texto corrido; amarelo só na fita e em destaques curtos; texto sobre cor de categoria é branco no claro e quase preto no escuro.

## Tipografia

| Papel | Fonte | Peso | Tamanho |
|---|---|---|---|
| Títulos (h1–h3), logo, fita | Archivo, largura 112–125% | 700–800 | h1 32–52 px (`clamp`), h2 22–28 px, h3 18 px |
| Texto | Atkinson Hyperlegible Next | 400 / 700 | 16 px (artigo 17 px), linha 1,55 (artigo 1,7) |
| Resultado de ferramenta, código, tamanhos de anúncio | JetBrains Mono | 500–600 | 13–16 px |

Títulos: `letter-spacing: -.02em`, `line-height: 1.05`, até 15 caracteres de largura por linha no hero. Rótulos em caixa normal (nada de CAIXA ALTA espaçada). Texto corrido até 68 caracteres por linha. Nada abaixo de 12 px.

Google Fonts: `Archivo:wdth,wght@100..125,500..900`, `Atkinson+Hyperlegible+Next:wght@400;700`, `JetBrains+Mono:wght@500;600`. No Next, carregar com `next/font/google`.

## Espaço, cantos e sombras

- Escala de espaço: 4, 8, 12, 16, 20, 24, 28, 32, 48, 56, 72 px. Seções: `clamp(28px, 4vw, 56px)` em cima e embaixo.
- Gutter lateral: `max(5vw, 16px)`; conteúdo até 1240 px.
- Cantos: 6 px (chips, badges, anúncio), 10 px (botões, campos), 16 px (cartões grandes, banner de cookies, caixa), 20 px (folha mobile). Não usar o mesmo raio em tudo.
- Sombra: só em elementos que flutuam (banner de cookies, busca, folha). Cartões comuns usam borda de 1 px.

## Componentes

- **Botões:** primário (vermelho), fantasma (borda), tinta (preto/branco). Altura mínima 44 px, `scale(.97)` ao pressionar.
- **Campos:** 48 px de altura, borda 1,5 px, rótulo visível acima, erro abaixo do campo com ícone, dica em `--ink-2`.
- **Fita (`.tape`):** etiqueta com pontas recortadas; amarela por padrão, cor da categoria em `.tape.cat`.
- **Chip de ferramenta:** ponto da cor da categoria; "Em breve" em peso normal e cor secundária.
- **Badges de status:** Disponível (verde), Nova (fita amarela), Em breve (cinza).
- **AdBanner:** fundo listrado no desenvolvimento, rótulo "Publicidade" acima, tamanhos `top` 728 × 90 / 320 × 100, `rect` 336 × 280 / 300 × 250, `sky` 300 × 600 (só desktop), altura sempre reservada.
- **Busca:** campo grande no hero; no resto do site, botão no cabeçalho que abre diálogo (atalho `/`, setas, Enter, Esc).
- **Banner de cookies:** Aceitar todos / Só essenciais / Personalizar (essenciais travado, medição, anúncios personalizados). Fixo no rodapé, sobe com mola.
- **Folha mobile (menu):** sobe de baixo, segue o dedo, fecha se arrastada além de 35% da altura ou com velocidade para baixo; puxar para cima tem resistência (1/6).

## Movimento

- Curva padrão `cubic-bezier(.32,.72,0,1)` (mola amortecida), 200–500 ms.
- Movimento só em resposta ao usuário (abrir folha, diálogo, banner, alternar switch, filtrar a caixa). Nada de entrada animada em cada seção.
- `prefers-reduced-motion: reduce` desliga todas as transições e animações.

## Layout responsivo

- Breakpoints (container queries no mockup, media queries no Next): 640, 760, 900, 1000 px.
- Abaixo de 1000 px o menu de categorias vira botão de menu + folha.
- Coluna lateral (300 px) aparece a partir de 1000 px.

## Checklist antes de entregar (do `ui-ux-pro-max`)

- [ ] Contraste AA (4,5:1) em texto nos dois temas
- [ ] Foco visível em todo elemento clicável
- [ ] Alvos de toque de 44 × 44 px
- [ ] Sem rolagem horizontal em 360 px
- [ ] Ícones SVG (Lucide), nunca emoji como ícone
- [ ] `prefers-reduced-motion` respeitado
- [ ] Espaço de anúncio reservado (CLS < 0,1)
- [ ] Testado em 375, 768, 1024 e 1440 px
