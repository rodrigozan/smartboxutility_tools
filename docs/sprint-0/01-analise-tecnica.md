# Sprint 0 · Análise técnica e arquitetura

Data: 30/11/2026. Skills usadas: `appplanning` (estrutura de arquitetura e fluxo de dados), `ui-ux-pro-max` (detecção de stack).

## Estado do repositório

| Item | Situação |
|---|---|
| Next.js | 16.4.6 (App Router), React 19.3, TypeScript 5 |
| Estilo | Tailwind CSS 4.3.3 via `@tailwindcss/turbopack` |
| Ícones | `lucide-react` 1.84 (sem ícones de marca: YouTube/Instagram não existem mais no pacote; usar SVG próprio ou ícone genérico) |
| Config | `cacheComponents`, `partialPrefetching` e `experimental.agentFeedback` ligados em `next.config.ts` |
| Rotas | `/`, `/_not-found`, `/opengraph-image` (página inicial ainda é o template do create-next-app) |
| Build | `next build` passa: 3 rotas estáticas, sem erros (30/11/2026) |
| `.gitignore` | Centralizado na raiz; cobre `node_modules/`, `.next/`, `dist/`, `*.tsbuildinfo` |

## Alinhamento com CLAUDE.md e AGENTS.md

- O repositório não tem `CLAUDE.md` próprio. As regras globais do Rod valem: commit + push na branch ativa a cada mudança, push por SSH (remote já está em `git@github.com:rodrigozan/smartboxutility_tools.git`) e Obsidian atualizado no mesmo turno.
- `app/AGENTS.md` (gerado pelo `next dev`) exige ler `node_modules/next/dist/docs/` antes de escrever código, porque o Next 16 mudou APIs. Vale para a Sprint 0.5 em diante.
- A skill `appplanning` manda usar `yarn`. O `app/` tem `yarn.lock` **e** `package-lock.json`. Recomendação para a 0.5: apagar `package-lock.json` e usar só `yarn`.

## Pontos a corrigir na Sprint 0.5

1. `SITE_NAME` em `app/app/layout.tsx` está como "Smart Utility Box APP"; o nome do produto é "Smart Utility Box".
2. Fontes Geist do template saem; entram Archivo + Atkinson Hyperlegible Next + JetBrains Mono (ver `design-system/smart-utility-box/MASTER.md`).
3. `themeColor` do viewport passa a usar os tokens do design system (`#c8261a` claro, `#131315` escuro).
4. `app/page.tsx` é o template padrão: será trocado pela home do mockup 0.2.

## Arquitetura proposta

Sem banco, sem login. Tudo é estático (SSG) e as ferramentas rodam no cliente. Só os downloaders (Sprints 15 a 17) têm rota de API.

```
app/app/
  layout.tsx                 cabeçalho, rodapé, banner de cookies, tema
  page.tsx                   home (mockup 0.2)
  [categoria]/page.tsx       página de categoria (mockup 0.3), gerada por generateStaticParams
  ferramentas/[slug]/page.tsx  casca da ferramenta: título, AdBanner, componente client, conteúdo, FAQ, JSON-LD
  artigos/page.tsx           hub de artigos
  artigos/[slug]/page.tsx    artigo (mockup 0.4)
  sobre | contato | termos | privacidade | cookies   (mockup 0.5)
  api/downloads/route.ts     só nas Sprints 15–17, reaproveitando /root/phantertools
  sitemap.ts, robots.ts      gerados a partir do registro
app/src/config/toolsRegistry.ts   fonte única: slug, nome, categoria, ícone, resumo, SEO, status, sprint
app/src/config/categories.ts
app/src/content/artigos/*.mdx     artigos com frontmatter (ferramentas relacionadas)
app/src/components/AdBanner.tsx   zonas: top, rect, sky; altura reservada (CLS 0)
app/src/tools/<slug>/Tool.tsx     componente "use client" de cada ferramenta
```

### Fluxo de dados

| Passo | Onde | O que acontece |
|---|---|---|
| Visitante abre `/` | servidor (build) | lê `toolsRegistry` e `categories`, gera HTML estático |
| Digita na busca | cliente | filtra o registro em memória, sem rede |
| Abre uma ferramenta | servidor + cliente | casca estática com conteúdo e JSON-LD; o componente da ferramenta hidrata e roda no navegador |
| Usa a ferramenta | cliente | processa texto/imagem/data localmente; nada é enviado |
| Baixa um vídeo (15–17) | `POST /api/downloads` | rota chama o serviço `yt-dlp` do phantertools e devolve o arquivo |
| Aceita cookies | cliente | grava a escolha em cookie essencial; só então carrega o script do AdSense com anúncios personalizados |

### Contrato do registro (proposta)

```ts
type ToolEntry = {
  slug: string;
  nome: string;
  categoria: "texto" | "imagens" | "conversores" | "geradores" | "lazer" | "creator";
  icone: string;
  resumo: string;
  seo: { titulo: string; descricao: string; palavrasChave: string[] };
  status: "disponivel" | "nova" | "em-breve";
  sprint: number;
  artigos: string[];
};
```

Os dados reais do catálogo (18 ferramentas, nomes em pt-BR, categoria e sprint) já estão em `mockups/sprint-0/src/site/data.ts` e servem de base para o registro.

## Decisões tomadas sem entrevista

A `appplanning` pede entrevista pergunta a pergunta. Como o PLANO.md já fixa stack, ausência de banco e de login, usei o que ele define e registrei aqui. O que ainda depende do Rod está em `05-mockups.md`, seção "Para aprovar".
