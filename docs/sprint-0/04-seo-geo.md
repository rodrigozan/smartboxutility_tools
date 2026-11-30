# Sprint 0 · SEO técnico e GEO por template

Data: 30/11/2026. Skill: `ai-search-optimization`. Implementação na Sprint 0.5 (infra) e em cada sprint de ferramenta (conteúdo).

## Base do site (Sprint 0.5)

- `robots.ts`: liberar Googlebot, Bingbot e os robôs de busca de IA (OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot/Claude-SearchBot, Google-Extended). Conferir depois do deploy que a Vercel não bloqueia nenhum deles.
- `sitemap.ts` gerado do `toolsRegistry` + artigos, com `lastModified` real.
- `ads.txt` com a linha do publisher do AdSense (quando houver ID).
- Metadados canônicos (`alternates.canonical`), OpenGraph e Twitter por página; `metadataBase` = `https://smartboxutility.com`.
- Entidade única e consistente: "Smart Utility Box: ferramentas online gratuitas que rodam no navegador, sem cadastro. Um projeto da PhanterAI Creative Agency." A mesma frase vai no rodapé, na página Sobre, no JSON-LD `Organization` e nos perfis sociais.

## Dados estruturados por template

| Template | JSON-LD |
|---|---|
| Todas | `WebSite` (com `SearchAction` apontando para `/?q=`), `Organization` (PhanterAI Creative Agency, logo, `sameAs`) |
| Home (0.2) | `ItemList` das ferramentas em destaque |
| Categoria (0.3) | `CollectionPage` + `ItemList` das ferramentas + `BreadcrumbList` |
| Ferramenta (Sprints 1–18) | `SoftwareApplication` (`applicationCategory: UtilitiesApplication`, `operatingSystem: Web`, `offers.price: 0`, `isAccessibleForFree: true`) + `FAQPage` + `HowTo` (passos de uso) + `BreadcrumbList` |
| Artigo (0.4) | `Article` (autor nomeado, `datePublished`, `dateModified`, imagem) + `FAQPage` + `BreadcrumbList` |
| Institucional (0.5) | `AboutPage` / `ContactPage` |

Não usar `AggregateRating` sem avaliações reais.

## Conteúdo extraível (o que IA cita)

Cada página de ferramenta e cada artigo segue a ordem que os mockups já mostram:

1. Título com a tarefa ("Calculadora de datas: dias entre duas datas").
2. **Resposta rápida** (bloco TL;DR) com a resposta em 2–3 frases e um número concreto.
3. Subtítulos em forma de pergunta.
4. Tabela de exemplos prontos.
5. FAQ com 3–6 perguntas reais.
6. Autor e data de atualização visíveis.
7. Caixa ligando artigo ↔ ferramenta (links bidirecionais).

## Medição

- Auditoria de prompts mensal (10–30 perguntas em pt-BR no ChatGPT, Perplexity e Gemini, por exemplo "calculadora de dias entre datas online", "como redimensionar foto para o Instagram"), registrando se o site aparece e quais fontes são citadas. Primeira rodada depois de ter 5 ferramentas no ar.
- Tráfego de referência de `chatgpt.com` e `perplexity.ai` no analytics.
- Nada de "share of voice" inventado: só o que a auditoria mostrar.

## Menções fora do site (depois do lançamento)

Respostas úteis em Reddit (r/brdev, r/Brasil quando cabível), vídeos curtos no YouTube PhanterAI Creative mostrando ferramentas com o nome do site no título, e inclusão em listas "melhores ferramentas online grátis". Sempre participação autêntica, sem avaliação comprada.
