# Plano do Projeto — Smart Utility Box

Hub de ferramentas online gratuitas, monetizado com Google AdSense.
Projeto pertencente à **PhanterAI Creative Agency**.

---

## 1. Diretrizes e Definições Centrais

- **Stack principal:** Next.js (App Router, TypeScript, Tailwind CSS).
- **Arquitetura Client-side:** Ferramentas utilitárias executadas 100% no navegador (sem banco de dados relacional para o usuário), garantindo velocidade instantânea, privacidade e baixo custo de infraestrutura.
- **Content Creator Tools (Downloaders):** Para YouTube, Instagram e TikTok Downloaders, reaproveitamento da infraestrutura e lógica do `phantertools` (`/root/phantertools`), utilizando rotas de API dedicadas (`/api/downloads`) que acionam `yt-dlp`.
- **Monetização com Google AdSense:** Todo o layout é concebido com zonas planejadas de anúncio (topo, sidebar e entre seções de conteúdo), sem comprometer a experiência de uso.
- **Conteúdo e SEO para AdSense:** Cada ferramenta possui título, meta description e texto didático/explicativo exclusivos (exigência de originalidade do Google). O site conta com seção de artigos conectados por links bidirecionais (artigo ↔ ferramenta).
- **Páginas institucionais obrigatórias:** Sobre nós, Contato, Termos de Uso, Política de Privacidade e Política de Cookies (com banner de consentimento LGPD/GDPR).
- **Escopo negativo (fora do projeto):** Quiz Throne of Glass e página MarchUbatuba2026.

---

## 2. Regra de Ouro: Uso Obrigatório de Skills e Criação Prévia de Mockups

Para garantir padrão de código profissional, design autoral anti-slop, conformidade com AdSense e estabilidade:

1. **Mockups Obrigatórios antes do Código:** É **estritamente obrigatório** criar o mockup visual/interativo de cada página (Home, páginas institucionais, artigos e páginas de cada ferramenta) em artefato ou preview isolado antes de iniciar a codificação da funcionalidade no Next.js. O mockup deve contemplar:
   - Layout responsivo (desktop e mobile).
   - Estados dos inputs, controles e área de resultados.
   - Espaços reservados para os blocos de anúncios AdSense.
   - Bloco de conteúdo didático e FAQ para ranqueamento.
2. **Execução Obrigatória de Skills:** O desenvolvimento deve seguir rigidamente o pipeline de skills catalogadas em `/root/.claude/skills`, acionando as skills especificadas em cada etapa do fluxo.

---

## 3. Catálogo de Ferramentas por Categoria

| Categoria | Ferramentas | Quantidade |
|---|---|---|
| **Texto** | Text Formatter\*, Lorem Ipsum Generator\*, Converterz, Keywords Generator | 4 |
| **Imagens** | Image Resizer, Img Converterz | 2 |
| **Conversores e calculadoras** | Currency Converter, Unit Converter\*, Date Calculator\*, Time Zone Converter\* | 4 |
| **Geradores** | QR CodeZ, Emoji Search | 2 |
| **Lazer e dia a dia** | Baby Name Sorter, Supermarket List, Realm Cartographer | 3 |
| **Content Creator** | YouTube Downloader\*, Instagram Downloader\*, TikTok Downloader\* | 3 |

\* Ferramenta nova ou módulo a ser implementado/integrado do zero.
**Total:** 18 ferramentas.

---

## 4. Matriz de Skills Obrigatórias

Todas as skills listadas abaixo são de uso obrigatório nas fases indicadas:

| Skill | Caminho | Função Obrigatória |
|---|---|---|
| `ui-ux-pro-max` | `/root/.claude/skills/ui-ux-pro-max` | Design system, tokens, paleta de cores, tipografia, contraste WCAG e layout responsivo de todas as telas. |
| `frontend-design` | `/root/.claude/skills/frontend-design` | Direção de arte autoral e identidade estética marcante (anti-slop). |
| `design-taste-frontend` | `/root/.claude/skills/design-taste-frontend` | Curadoria e inspeção visual no padrão de sites premiados (Awwwards/One Page Love). |
| `apple-design` | `/root/.claude/skills/apple-design` | Transições táteis, drawer/sheets mobile, profundidade e feedback gestual. |
| `motion` | `/root/.claude/skills/motion` | Animações com Framer Motion (`motion/react`) e micro-interações de feedback. |
| `web-artifacts-builder` | `/root/.claude/skills/synced/.../web-artifacts-builder` | Criação obrigatória de mockups e componentes interativos antes do desenvolvimento. |
| `appplanning` | `/root/.claude/skills/synced/.../appplanning` | Estruturação de arquitetura técnica, fluxo de dados e padronização do registro central. |
| `competitive-analysis` | `/root/.claude/skills/competitive-analysis` | Análise de UX de produtos concorrentes e benchmark de anúncios. |
| `quick-research` | `/root/.claude/skills/quick-research` | Levantamento técnico de APIs públicas, bibliotecas client-side e fórmulas. |
| `file-converter` | `/root/.claude/skills/synced/.../file-converter` | Lógica client-side para conversores e formatadores de texto/documentos. |
| `canvas-design` | `/root/.claude/skills/synced/.../canvas-design` | Manipulação gráfica via `<canvas>` para ferramentas de imagem e mapas. |
| `ai-image-editing` | `/root/.claude/skills/ai-image-editing` | Regras de redimensionamento, proporções (aspect ratio) e compressão de imagens. |
| `fantasy-world-building` | `/root/.claude/skills/synced/.../fantasy-world-building` | Geração de geografia, nomes e biomas fantásticos para o Realm Cartographer. |
| `infographic-and-data-viz` | `/root/.claude/skills/infographic-and-data-viz` | Apresentação visual de grandezas, métricas e taxas de conversão. |
| `ai-search-optimization` | `/root/.claude/skills/ai-search-optimization` | SEO técnico, dados estruturados JSON-LD (SoftwareApplication) e visibilidade em IAs (GEO). |
| `educational-content-and-how-to` | `/root/.claude/skills/educational-content-and-how-to` | Redação dos tutoriais de uso e artigos didáticos (exigência AdSense). |
| `writing-style-and-tone` | `/root/.claude/skills/writing-style-and-tone` | Redação das páginas institucionais e garantia de textos únicos por ferramenta. |
| `listicle-and-roundup` | `/root/.claude/skills/listicle-and-roundup` | Estruturação de artigos comparativos e guias de ferramentas. |
| `suporte-diagnostico` | `/root/.claude/skills/suporte-diagnostico` | Checklist técnico de QA em cada sprint (console errors, rede, mobile e deploy Vercel). |
| `experimentation-and-ab-testing` | `/root/.claude/skills/experimentation-and-ab-testing` | Otimização de posicionamento e CTR dos blocos de anúncios AdSense. |

---

## 5. Plano de Execução Detalhado

### Sprint 0 — Análise, Validação e Mockups Fundamentais
*Skills obrigatórias:* `appplanning`, `competitive-analysis`, `ui-ux-pro-max`, `frontend-design`, `apple-design`, `web-artifacts-builder`, `ai-search-optimization`.

- [X] Análise técnica do repositório, configuração do ambiente e alinhamento com `CLAUDE.md`. → `docs/sprint-0/01-analise-tecnica.md`
- [X] Benchmarking de UX e monetização com `competitive-analysis` analisando os maiores hubs de ferramentas gratuitos (10015.io, TinyWow, Omnicalculator). → `docs/sprint-0/02-benchmark.md`
- [X] Definição do Design System (tokens, paletas dark/light, tipografia e espaçamentos) com `ui-ux-pro-max`. → `design-system/smart-utility-box/MASTER.md` e `tokens.css`
- [X] **Criação de Mockups Obrigatórios (em artefatos interativos com `web-artifacts-builder`):** → `mockups/sprint-0/`, `docs/sprint-0/05-mockups.md`, https://claude.ai/artifact/FcfEYvtbGYHAy86pAMhfbR
  - **Mockup 0.1:** Layout base (Navbar com drawer estilo Apple, Footer e Banner de consentimento de cookies).
  - **Mockup 0.2:** Página Inicial (Hero, barra de pesquisa rápida de ferramentas, grade categorizada e espaços de anúncio).
  - **Mockup 0.3:** Páginas de Categoria (listagem filtrada, badges de ferramentas e anúncios laterais).
  - **Mockup 0.4:** Template de Artigo e Hub de Conteúdo (leitura fluida, links para ferramentas e banners in-content).
  - **Mockup 0.5:** Template de Páginas Institucionais (Sobre nós, Contato, Termos e Privacidade).
- [ ] Validação e aprovação dos mockups antes de prosseguir para a fundação. (aguardando o Rod; itens em `docs/sprint-0/05-mockups.md`, seção "Para aprovar")
- [X] Estrutura de SEO/GEO por template com `ai-search-optimization`. → `docs/sprint-0/04-seo-geo.md`

---

### Sprint 0.5 — Fundação Next.js
*Skills obrigatórias:* `ui-ux-pro-max`, `motion`, `writing-style-and-tone`, `ai-search-optimization`, `suporte-diagnostico`.

- [X] Setup do projeto Next.js (App Router, Tailwind CSS, TypeScript, ícones Lucide).
- [ ] Implementação do layout responsivo fiel aos mockups aprovados na Sprint 0.
- [ ] Componente centralizado de anúncio AdSense (`AdBanner`) com tamanhos responsivos e fallbacks visuais durante o desenvolvimento.
- [ ] Implementação das páginas institucionais com redação cuidada via `writing-style-and-tone`:
  - Sobre nós, Contato, Termos de Uso, Política de Privacidade e Política de Cookies.
- [ ] Banner flutuante de consentimento de cookies em conformidade com LGPD/GDPR.
- [ ] Infraestrutura de SEO base com `ai-search-optimization`: `robots.txt`, `ads.txt`, gerador de `sitemap.xml`, OpenGraph tags e metadados canônicos.
- [ ] Registro central de ferramentas (`src/config/toolsRegistry.ts`): slug, nome, categoria, ícone, descrição curta, metadados SEO e status.
- [ ] Estrutura base de rotas e listagem para os Artigos.
- [ ] **QA Técnico Obrigatório:** Execução de `suporte-diagnostico` para verificar integridade de rotas, ausência de erros no console do navegador e validação de build/deploy inicial.

---

### Sprints 1 a 18 — Desenvolvimento das Ferramentas (Uma por Sprint)

#### Protocolo Obrigatório de Cada Sprint de Ferramenta:
1. **Passo 1 (Mockup Obrigatório):** Antes de codificar, criar o mockup interativo da ferramenta usando `web-artifacts-builder` e `ui-ux-pro-max`, validando a área de inputs, saídas, botões de ação e os espaços reservados para AdSense.
2. **Passo 2 (Desenvolvimento Client-side / API):** Construção da página Next.js no caminho correspondente (ex: `/tools/[slug]`), garantindo funcionamento 100% no navegador (ou rota dedicada nos downloaders).
3. **Passo 3 (Conteúdo AdSense & SEO):** Redação do texto explicativo original, guia de "como usar" e FAQ com `educational-content-and-how-to` e `writing-style-and-tone`. Inclusão de dados estruturados Schema.org via `ai-search-optimization`.
4. **Passo 4 (Catálogo & Interligação):** Registro oficial no catálogo central, adição na página da categoria e inclusão de links bidirecionais com artigos relacionados.
5. **Passo 5 (Micro-interações):** Adição de feedback visual e animações de estado com `motion` e `apple-design`.
6. **Passo 6 (QA & Diagnóstico Técnico):** Execução do checklist de `suporte-diagnostico` (checagem de erros no console, responsividade mobile/desktop e ausência de travamentos no client-side).

---

#### Tabela de Sprints e Skills Especializadas Obrigatórias:

| Sprint | Ferramenta | Categoria | Skills Obrigatórias Específicas |
|---|---|---|---|
| **1** | **Text Formatter** | Texto | `file-converter`, `ui-ux-pro-max`, `motion` |
| **2** | **Lorem Ipsum Generator** | Texto | `ui-ux-pro-max`, `apple-design`, `motion` |
| **3** | **Unit Converter** | Conversores | `infographic-and-data-viz`, `quick-research`, `ui-ux-pro-max` |
| **4** | **Date Calculator** | Conversores | `infographic-and-data-viz`, `quick-research`, `ui-ux-pro-max` |
| **5** | **Time Zone Converter** | Conversores | `apple-design`, `quick-research`, `ui-ux-pro-max`, `motion` |
| **6** | **Currency Converter** | Conversores | `infographic-and-data-viz`, `quick-research`, `ui-ux-pro-max` |
| **7** | **QR CodeZ** | Geradores | `quick-research`, `motion`, `ui-ux-pro-max` |
| **8** | **Emoji Search** | Geradores | `frontend-design`, `motion`, `ui-ux-pro-max` |
| **9** | **Image Resizer** | Imagens | `canvas-design`, `ai-image-editing`, `ui-ux-pro-max` |
| **10** | **Img Converterz** | Imagens | `canvas-design`, `ai-image-editing`, `ui-ux-pro-max` |
| **11** | **Converterz** | Texto | `file-converter`, `quick-research`, `ui-ux-pro-max` |
| **12** | **Keywords Generator** | Texto | `quick-research`, `ai-search-optimization`, `ui-ux-pro-max` |
| **13** | **Baby Name Sorter** | Lazer e dia a dia | `apple-design`, `motion`, `ui-ux-pro-max` |
| **14** | **Supermarket List** | Lazer e dia a dia | `apple-design`, `motion`, `ui-ux-pro-max` |
| **15** | **YouTube Downloader** | Content Creator | `quick-research`, `suporte-diagnostico` (reaproveitar `/root/phantertools`) |
| **16** | **Instagram Downloader** | Content Creator | `quick-research`, `suporte-diagnostico` (reaproveitar `/root/phantertools`) |
| **17** | **TikTok Downloader** | Content Creator | `quick-research`, `suporte-diagnostico` (reaproveitar `/root/phantertools`) |
| **18** | **Realm Cartographer** | Lazer e dia a dia | `fantasy-world-building`, `canvas-design`, `frontend-design`, `ui-ux-pro-max` |

---

## 6. Estratégia de Conteúdo e Artigos (Transversal)

*Skills obrigatórias:* `educational-content-and-how-to`, `listicle-and-roundup`, `writing-style-and-tone`, `ai-search-optimization`.

Para atender aos rígidos critérios de aprovação e RPM do Google AdSense:
- **Artigos Tutoriais ("Como Fazer"):** Guias completos ensinando tarefas práticas que direcionam para o uso das ferramentas (ex: "Como calcular a diferença exata entre duas datas", "Guia para redimensionar fotos para Instagram sem perder nitidez").
- **Artigos Comparativos / Listicles:** Listas de melhores ferramentas e práticas de produtividade produzidas com `listicle-and-roundup`.
- **Links Internos Bidirecionais:** Cada artigo deve ter caixas de destaque levando para a ferramenta interativa correspondente; e cada página de ferramenta deve listar artigos relacionados para aumentar o tempo de permanência do usuário no site.

---

## 7. Monitoramento, Otimização de AdSense e Deploy em Produção

*Skills obrigatórias:* `suporte-diagnostico`, `experimentation-and-ab-testing`.

- **Checklist de Deploy Contínuo (Vercel):** A cada release, rodar `suporte-diagnostico` para verificar headers HTTP, validade do certificado SSL, ausência de requisições 404/500 e performance no Lighthouse.
- **Otimização de Monetização:** Após aprovação do AdSense, usar `experimentation-and-ab-testing` para testar posições dos blocos de anúncios (topo vs lateral vs sticky footer) medindo o impacto no CTR de anúncios sem degradar a retenção dos usuários.

---

## 8. Orientações sobre Código Existente e Reaproveitamento

1. **Ferramentas com build compilado nos repositórios antigos:** (Keywords Generator, Baby Name Sorter, Image Resizer, Converterz, Img Converterz e QR CodeZ) estão sem o código-fonte original. Devem ser recriadas do zero como páginas Next.js modernas, utilizando os componentes do novo Design System.
2. **Downloaders de Redes Sociais:** No VPS existe o projeto `/root/phantertools` com a API em `phantertools_api/src/services/videoDownloads.ts` validada para download de vídeos e extração de URLs do YouTube, Instagram e TikTok via `yt-dlp`. Avaliar o reaproveitamento direto desse serviço ou módulo de rota para as Sprints 15, 16 e 17, poupando esforço de engenharia reversa.
