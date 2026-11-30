# Sprint 0 · Benchmark de UX e monetização

Data: 30/11/2026. Skill: `competitive-analysis`. Fonte: navegação e capturas em 1440 × 900 e 390 × 844 feitas em 30/11/2026 (pasta `benchmark/`), mais metadados das páginas.

## Resumo

Os três líderes resolvem o mesmo problema de jeitos diferentes. O 10015.io é o mais parecido com o nosso: catálogo grande, busca no topo, anúncio logo abaixo do título da ferramenta. O Omnicalculator ganha em conteúdo (autor, revisor, data, FAQ) e é o mais agressivo em anúncio. O TinyWow monetiza mais por assinatura do que por anúncio. A oportunidade para o Smart Utility Box é juntar a clareza do TinyWow, a profundidade de conteúdo do Omni e um layout de anúncio que não empurre a ferramenta para baixo da dobra, tudo em português.

## Matriz

| Critério | 10015.io | TinyWow | Omnicalculator |
|---|---|---|---|
| Catálogo | 320+ ferramentas, 9 categorias | ~200, 5 menus (PDF, Image, Write, Video, File) | 3.938 calculadoras, 14 categorias |
| Busca | Campo no cabeçalho + atalho `/` na home | Campo pequeno no cabeçalho | Campo largo no cabeçalho |
| Navegação na ferramenta | Sidebar fixa com todas as ferramentas da categoria | Mega-menu; página centrada | Abas de categoria no topo |
| Ferramenta acima da dobra (desktop) | Sim, com anúncio 728 × 90 entre descrição e ferramenta | Sim, área de upload ocupa o centro | Não: faixa de anúncio de ~320 px empurra a calculadora para baixo |
| Zonas de anúncio vistas | 5 slots (topo da ferramenta, abaixo dela, laterais) | Nenhum na amostra; plano pago "Unlimited" e "Support TinyWow" | Faixa de topo + slots no conteúdo |
| Conteúdo para SEO | Descrição curta + comentários | "How to" curto abaixo | "How to use", explicação, FAQ, autor, revisor, data, "people find this helpful" |
| Confiança / E-E-A-T | Fraca (dev solo, sem autor por página) | Aviso "arquivos apagados em 1 h" e nota 4,8 | Forte: autores e revisores nomeados, data de atualização |
| Mobile | Hero ilustrado empurra busca para o meio da tela | Simples, upload grande | Calculadora vem depois do bloco de autor |
| Tema escuro | Não visto | Sim (botão no cabeçalho) | Não visto |
| Ações na ferramenta | Reset, Copy, Share, favoritar, "link to it / cite it" | Upload, Drive | Compartilhar, embed, citar, "preferido no Google" |
| UX geral (1 a 5) | 4 | 4 | 3 (por causa do anúncio no topo) |

## O que copiar

- Atalho `/` para abrir a busca (10015).
- Ação "Copiar" e "Limpar" sempre visíveis logo abaixo do resultado (10015).
- Frase de privacidade perto da ferramenta, como o "arquivos apagados em 1 h" do TinyWow. No nosso caso é mais forte: "o arquivo não sai do seu aparelho".
- Bloco de autoria com data de atualização, "como usar" e FAQ em cada ferramenta e artigo (Omni). É o que mais pesa para o AdSense aprovar e para IA citar.
- Ações de compartilhar e citar a ferramenta (10015, Omni): geram backlinks.

## O que evitar

- Faixa de anúncio gigante antes da ferramenta (Omni). Nosso anúncio de topo fica limitado a 728 × 90 (celular 320 × 100) e nunca entre o título e os controles no celular.
- Hero ilustrado que empurra a busca para baixo no celular (10015). Nossa home mostra título, busca e o começo da "caixa" de ferramentas na primeira tela.
- Mega-menus longos (TinyWow). Seis categorias cabem numa linha no desktop e numa folha no celular.
- Ferramentas que exigem upload para servidor: o diferencial é rodar no navegador.

## Oportunidades

1. Mercado em português: os três são em inglês. Concorrentes brasileiros (como o 4devs) não entraram nesta rodada e valem uma análise curta antes da Sprint 1.
2. Conteúdo didático em pt-BR ligado a cada ferramenta (artigo ↔ ferramenta), que nenhum dos três faz de forma sistemática.
3. Ferramentas de creator (downloaders) junto de utilidades do dia a dia, o que nenhum dos três reúne.
4. Anúncio respeitoso como argumento de marca ("anúncios discretos, fora da área onde você trabalha").

## Zonas de anúncio definidas para o Smart Utility Box

| Zona | Desktop | Celular | Onde |
|---|---|---|---|
| Topo | 728 × 90 | 320 × 100 | Abaixo do cabeçalho da página (home, categoria) ou abaixo da ferramenta (página de ferramenta) |
| Entre seções | 336 × 280 | 300 × 250 | Depois do 2º item da lista, no meio do artigo, abaixo do resultado |
| Lateral fixa | 300 × 600 | não aparece | Coluna direita de categoria e artigo |

Páginas institucionais ficam sem anúncio. Toda zona tem altura reservada para não causar deslocamento de layout. Testes de posição ficam para depois da aprovação do AdSense (`experimentation-and-ab-testing`).
