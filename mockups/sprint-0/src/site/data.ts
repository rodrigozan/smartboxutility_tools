export type CatId = "texto" | "imagens" | "conversores" | "geradores" | "lazer" | "creator";
export type Status = "disponivel" | "nova" | "em-breve";

export type Category = { id: CatId; nome: string; curto: string; descricao: string };
export type Tool = { slug: string; nome: string; cat: CatId; resumo: string; status: Status; sprint: number };
export type Article = { slug: string; titulo: string; resumo: string; cat: CatId; minutos: number; data: string; tool: string };

export const categories: Category[] = [
  { id: "texto", nome: "Texto", curto: "Texto", descricao: "Formate, gere e transforme textos sem copiar para outro programa." },
  { id: "imagens", nome: "Imagens", curto: "Imagens", descricao: "Redimensione e converta fotos no próprio navegador, sem enviar o arquivo." },
  { id: "conversores", nome: "Conversores e calculadoras", curto: "Conversores", descricao: "Moedas, unidades, datas e fusos horários com a conta mostrada passo a passo." },
  { id: "geradores", nome: "Geradores", curto: "Geradores", descricao: "QR Codes e emojis prontos para copiar e colar." },
  { id: "lazer", nome: "Lazer e dia a dia", curto: "Dia a dia", descricao: "Lista de mercado, nomes de bebê e mapas de mundos de fantasia." },
  { id: "creator", nome: "Content Creator", curto: "Creator", descricao: "Baixe vídeos públicos do YouTube, Instagram e TikTok para editar e repostar com crédito." },
];

export const tools: Tool[] = [
  { slug: "formatador-de-texto", nome: "Formatador de texto", cat: "texto", resumo: "Maiúsculas, minúsculas, espaços extras e quebras de linha em um clique.", status: "disponivel", sprint: 1 },
  { slug: "gerador-lorem-ipsum", nome: "Gerador de Lorem Ipsum", cat: "texto", resumo: "Parágrafos, frases ou palavras de texto de preenchimento.", status: "disponivel", sprint: 2 },
  { slug: "converterz", nome: "Converterz", cat: "texto", resumo: "Converta texto entre Markdown, HTML, CSV e JSON.", status: "em-breve", sprint: 11 },
  { slug: "gerador-de-palavras-chave", nome: "Gerador de palavras-chave", cat: "texto", resumo: "Variações de busca a partir de um tema para títulos e SEO.", status: "em-breve", sprint: 12 },
  { slug: "redimensionar-imagem", nome: "Redimensionar imagem", cat: "imagens", resumo: "Ajuste largura, altura e proporção para cada rede social.", status: "em-breve", sprint: 9 },
  { slug: "img-converterz", nome: "Img Converterz", cat: "imagens", resumo: "JPG, PNG e WebP entre si, com controle de qualidade.", status: "em-breve", sprint: 10 },
  { slug: "conversor-de-moedas", nome: "Conversor de moedas", cat: "conversores", resumo: "Real, dólar, euro e mais de 30 moedas com a cotação do dia.", status: "em-breve", sprint: 6 },
  { slug: "conversor-de-unidades", nome: "Conversor de unidades", cat: "conversores", resumo: "Comprimento, peso, volume, temperatura e área.", status: "nova", sprint: 3 },
  { slug: "calculadora-de-datas", nome: "Calculadora de datas", cat: "conversores", resumo: "Dias entre duas datas, dias úteis e somar prazos.", status: "nova", sprint: 4 },
  { slug: "conversor-de-fuso-horario", nome: "Conversor de fuso horário", cat: "conversores", resumo: "Marque reuniões entre cidades sem errar o horário.", status: "em-breve", sprint: 5 },
  { slug: "qr-codez", nome: "QR CodeZ", cat: "geradores", resumo: "QR Code de link, Wi-Fi, Pix ou texto, em PNG ou SVG.", status: "em-breve", sprint: 7 },
  { slug: "busca-de-emojis", nome: "Busca de emojis", cat: "geradores", resumo: "Ache o emoji pelo nome em português e copie.", status: "em-breve", sprint: 8 },
  { slug: "sorteador-de-nomes-de-bebe", nome: "Sorteador de nomes de bebê", cat: "lazer", resumo: "Sorteie e favorite nomes por origem e significado.", status: "em-breve", sprint: 13 },
  { slug: "lista-de-supermercado", nome: "Lista de supermercado", cat: "lazer", resumo: "Lista por corredor que fica salva no seu celular.", status: "em-breve", sprint: 14 },
  { slug: "realm-cartographer", nome: "Realm Cartographer", cat: "lazer", resumo: "Gere mapas de reinos de fantasia para RPG e livros.", status: "em-breve", sprint: 18 },
  { slug: "youtube-downloader", nome: "YouTube Downloader", cat: "creator", resumo: "Baixe vídeos e Shorts públicos em MP4.", status: "em-breve", sprint: 15 },
  { slug: "instagram-downloader", nome: "Instagram Downloader", cat: "creator", resumo: "Reels e posts públicos em MP4 ou JPG.", status: "em-breve", sprint: 16 },
  { slug: "tiktok-downloader", nome: "TikTok Downloader", cat: "creator", resumo: "Vídeos públicos do TikTok em MP4.", status: "em-breve", sprint: 17 },
];

export const articles: Article[] = [
  { slug: "como-calcular-dias-entre-datas", titulo: "Como calcular quantos dias faltam entre duas datas", resumo: "A conta à mão, o atalho no navegador e o que muda quando o prazo é em dias úteis.", cat: "conversores", minutos: 6, data: "28 nov 2026", tool: "calculadora-de-datas" },
  { slug: "tamanho-de-imagem-instagram", titulo: "Tamanhos de imagem para Instagram em 2026", resumo: "Feed, Stories e Reels: as medidas certas e como redimensionar sem perder nitidez.", cat: "imagens", minutos: 5, data: "25 nov 2026", tool: "redimensionar-imagem" },
  { slug: "lorem-ipsum-de-onde-vem", titulo: "Lorem Ipsum: de onde vem e quando usar", resumo: "O texto de Cícero que virou padrão de layout, e quando trocar por conteúdo real.", cat: "texto", minutos: 4, data: "21 nov 2026", tool: "gerador-lorem-ipsum" },
  { slug: "qr-code-pix", titulo: "Como criar um QR Code de Pix para sua loja", resumo: "Chave, valor fixo ou aberto, e o tamanho mínimo para impressão.", cat: "geradores", minutos: 7, data: "18 nov 2026", tool: "qr-codez" },
];

export const catOf = (id: CatId) => categories.find((c) => c.id === id)!;
export const toolsOf = (id: CatId) => tools.filter((t) => t.cat === id);
export const statusLabel: Record<Status, string> = { disponivel: "Disponível", nova: "Nova", "em-breve": "Em breve" };
