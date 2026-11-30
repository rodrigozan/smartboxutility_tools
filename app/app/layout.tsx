import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_NAME = "Smart Utility Box APP";
const SITE_URL = "https://smartboxutility.com";
const SITE_DESCRIPTION =
  "Ferramentas online gratuitas em um só lugar: texto, imagens, conversores, calculadoras e geradores. Tudo roda no navegador, sem cadastro.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  category: "utilities",
  keywords: [
    "ferramentas online",
    "ferramentas gratuitas",
    "formatador de texto",
    "gerador de lorem ipsum",
    "conversor de unidades",
    "calculadora de datas",
    "conversor de fuso horário",
    "conversor de moedas",
    "gerador de QR Code",
    "redimensionar imagem",
    "converter imagem",
    "download de vídeo",
  ],
  authors: [{ name: "PhanterAI Creative Agency" }],
  creator: "PhanterAI Creative Agency",
  publisher: "PhanterAI Creative Agency",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
