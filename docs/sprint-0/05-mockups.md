# Sprint 0 · Mockups 0.1 a 0.5

Data: 30/11/2026. Skills: `web-artifacts-builder` (projeto React + Tailwind + shadcn/ui empacotado em HTML único), `ui-ux-pro-max`, `frontend-design`, `apple-design`.

- **Artefato:** https://claude.ai/artifact/FcfEYvtbGYHAy86pAMhfbR (privado; para outra pessoa ver, compartilhar pelo menu Share)
- **Arquivo local:** `mockups/sprint-0/bundle.html`
- **Código:** `mockups/sprint-0/src/` (como rodar em `mockups/sprint-0/README.md`)
- **Capturas de conferência:** `docs/sprint-0/screens/`

O visualizador tem abas 0.1 a 0.5, alternância Desktop/Celular (moldura de 390 px) e Claro/Escuro. Os layouts usam container queries, então o modo Celular mostra o layout mobile de verdade.

## O que cada mockup cobre

| Mockup | Conteúdo | Estados testáveis |
|---|---|---|
| **0.1 Layout base** | Cabeçalho fixo (logo, 6 categorias, Artigos, busca com `/`, tema), rodapé com institucionais, banner de cookies, mapa das zonas de anúncio | Folha de menu mobile com arrasto; diálogo de busca com setas/Enter/Esc e estado vazio; banner com preferências abertas |
| **0.2 Página inicial** | Faixa vermelha com título e busca; a "caixa organizadora" com 6 compartimentos e 18 ferramentas; anúncio de topo; mais usadas + anúncio 336 × 280; guias; faixa de promessas (privado, sem espera, grátis) | Busca filtra a caixa ao vivo (compartimentos sem resultado esmaecem, chips que batem ficam destacados, contador "x de 18") |
| **0.3 Categoria** | Faixa na cor da categoria, fita, descrição, anúncio de topo, filtros (Todas/Novas/Disponíveis/Em breve), lista com badges, anúncio após o 2º item, texto didático, artigos da categoria, lateral 300 × 600 fixa | Filtros com contagem e estado vazio |
| **0.4 Artigo** | Breadcrumb, título, autor e data, Resposta rápida, H2 em pergunta, caixa "Abrir calculadora", anúncio no meio do texto, tabela de exemplos, FAQ, sumário lateral + 300 × 600, ferramentas citadas | FAQ abre/fecha |
| **0.5 Institucional** | Sobre nós, Contato, Termos, Privacidade e Cookies com navegação lateral (abas roláveis no celular); sem anúncios | Formulário de contato com erro de e-mail, erro de mensagem curta, enviando e sucesso |

Textos, números de uso e status das ferramentas são de exemplo e estão marcados como tal nas telas.

## Para aprovar (Rod)

1. **Direção de arte:** caixa organizadora com fita de rotulador, vermelho de caixa de ferramentas `#c8261a` + amarelo `#ffd23f`, fontes Archivo + Atkinson Hyperlegible Next.
2. **Zonas de anúncio:** topo 728 × 90, entre seções 336 × 280, lateral 300 × 600 só no desktop; institucionais sem anúncio.
3. **Nomes das ferramentas em pt-BR** usados nos mockups (ex.: "Calculadora de datas", "Redimensionar imagem"), mantendo marcas próprias como Converterz, Img Converterz e QR CodeZ.
4. **Lote de páginas institucionais** e o texto-base de Termos/Privacidade/Cookies (será reescrito com `writing-style-and-tone` na Sprint 0.5).

A Sprint 0.5 só começa depois dessa aprovação (regra do PLANO.md).
