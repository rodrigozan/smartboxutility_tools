# Plano do Projeto — Smart Utility Box

Hub de ferramentas online gratuitas, monetizado com Google AdSense.
Projeto pertencente à **PhanterAI Creative Agency**.

## Definições do projeto

- **Stack:** Next.js
- **Sem banco de dados:** apenas um hub de ferramentas gratuitas
- **Site único:** cada ferramenta é uma página Next.js dentro do mesmo projeto
- **Artigos:** o site terá artigos que fazem menção direta às ferramentas, com link interno do artigo para a ferramenta e da ferramenta para os artigos relacionados
- **Páginas institucionais:** Sobre nós, Contato, Termos de Uso, Política de Privacidade e Política de Cookies
- **Fora do projeto:** Quiz Throne of Glass e a página MarchUbatuba2026

## Ferramentas por categoria

| Categoria | Ferramentas |
|---|---|
| Texto | Text Formatter*, Lorem Ipsum Generator*, Converterz, Keywords Generator |
| Imagens | Image Resizer, Img Converterz |
| Conversores e calculadoras | Currency Converter, Unit Converter*, Date Calculator*, Time Zone Converter* |
| Geradores | QR CodeZ, Emoji Search |
| Lazer e dia a dia | Baby Name Sorter, Realm Cartographer, Supermarket List |
| Content Creator | YouTube Downloader, Instagram Donwloader, TikTok Downloader |

\* Ferramenta nova, ainda não existe em nenhum repositório.

Total: 17 ferramentas (10 existentes a recriar como páginas Next.js + 5 novas).

## Plano de execução

### Sprint 0 — Análise e validação

- Análise das skills e do CLAUDE.md do projeto
- Criação dos mockups de layout em artefato de acordo com pesquisa de skills

### Sprint 0.5 — Fundação
  
- Projeto Next.js (sem banco), estrutura de rotas, layout base responsivo, menu e rodapé
- Página inicial com a grade de ferramentas por categoria
- Páginas de categoria
- Estrutura de artigos (listagem e página de artigo)
- Páginas institucionais: Sobre nós, Contato, Termos de Uso, Política de Privacidade, Política de Cookies
- Banner de consentimento de cookies
- Componente de espaço para anúncios, `ads.txt`, `robots.txt`, sitemap, metadados e SEO base
- Registro central das ferramentas (nome, slug, categoria, ícone, descrição)

### Sprints 1 a 15 — Uma ferramenta por sprint

| Sprint | Ferramenta | Categoria |
|---|---|---|
| 1 | Text Formatter | Texto |
| 2 | Lorem Ipsum Generator | Texto |
| 3 | Unit Converter | Conversores e calculadoras |
| 4 | Date Calculator | Conversores e calculadoras |
| 5 | Time Zone Converter | Conversores e calculadoras |
| 6 | Currency Converter | Conversores e calculadoras |
| 7 | QR CodeZ | Geradores |
| 8 | Emoji Search | Geradores |
| 9 | Image Resizer | Imagens |
| 10 | Img Converterz | Imagens |
| 11 | Converterz | Texto |
| 12 | Keywords Generator | Texto |
| 13 | Baby Name Sorter | Lazer e dia a dia |
| 14 | Supermarket List | Lazer e dia a dia |
| 15 | YouTube Downloader (downloader de vídeos longos e shorts) | Content Creators |
| 16 | Instagram Downloader (downloader de reels, posts e carrosséis) | Content Creators |
| 17 | Tiktok Downloader (downloader de vídeos curtos, longos e posts) | Content Creators |

### Entregas de cada sprint

- Ferramenta como página Next.js, rodando 100% no navegador
- Registro da ferramenta no catálogo central e na página da categoria
- Título, meta description e texto explicativo únicos (exigência de conteúdo do AdSense)
- Espaços de anúncio no layout da página
- Responsiva e acessível

### Observação sobre as ferramentas existentes

Keywords Generator, Baby Name Sorter, Image Resizer, Converterz, Img Converterz e QR CodeZ estão nos repositórios só como build compilado, sem código-fonte. Precisam ser recriadas como páginas Next.js, a menos que o código-fonte original seja localizado. No VPS onde o projeto está sendo desenvolvido existe o Phantertools, um hub de ferramentas de criadores de conteúdo. Lá existe api e web que baixam conteúdos de redes sociais, analise o que já existe e veja se existe como reaproveitar código copiando, ou é mais fácil fazer do zero.
