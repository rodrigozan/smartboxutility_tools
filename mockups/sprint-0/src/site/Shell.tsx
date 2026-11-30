import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode, CSSProperties } from "react";
import {
  Search, Menu, X, Moon, Sun, ChevronRight, Type, FileText, Repeat, KeyRound, Scaling, ImageIcon,
  Coins, Ruler, CalendarDays, Globe2, QrCode, Smile, Baby, ShoppingCart, Map, Clapperboard, Camera, Music2, Cookie,
} from "lucide-react";
import { categories, tools, toolsOf, catOf, statusLabel } from "./data";
import type { CatId, Tool } from "./data";

export type PageId = "base" | "home" | "categoria" | "artigo" | "institucional";

const icons: Record<string, typeof Type> = {
  "formatador-de-texto": Type, "gerador-lorem-ipsum": FileText, converterz: Repeat, "gerador-de-palavras-chave": KeyRound,
  "redimensionar-imagem": Scaling, "img-converterz": ImageIcon, "conversor-de-moedas": Coins, "conversor-de-unidades": Ruler,
  "calculadora-de-datas": CalendarDays, "conversor-de-fuso-horario": Globe2, "qr-codez": QrCode, "busca-de-emojis": Smile,
  "sorteador-de-nomes-de-bebe": Baby, "lista-de-supermercado": ShoppingCart, "realm-cartographer": Map,
  "youtube-downloader": Clapperboard, "instagram-downloader": Camera, "tiktok-downloader": Music2,
};
const catIcons: Record<CatId, typeof Type> = { texto: Type, imagens: ImageIcon, conversores: Ruler, geradores: QrCode, lazer: ShoppingCart, creator: Clapperboard };

export const cc = (id: CatId) => ({ "--cc": `var(--c-${id})` }) as CSSProperties;

export function ToolIcon({ tool, size = 22 }: { tool: Tool; size?: number }) {
  const I = icons[tool.slug] ?? Type;
  return <span className="top-ico" style={cc(tool.cat)} aria-hidden="true"><I size={size} /></span>;
}
export function CatIcon({ id, size = 20 }: { id: CatId; size?: number }) {
  const I = catIcons[id];
  return <span className="top-ico" style={cc(id)} aria-hidden="true"><I size={size} /></span>;
}

export function Logo() {
  return (
    <a className="logo" href="#home" aria-label="Smart Utility Box, página inicial">
      <svg className="logo-mark" viewBox="0 0 34 30" aria-hidden="true">
        <rect x="1" y="9" width="32" height="20" rx="3" fill="var(--brand)" />
        <rect x="1" y="9" width="32" height="6" fill="var(--brand-deep)" />
        <path d="M11 9V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" fill="none" stroke="var(--ink)" strokeWidth="2.4" />
        <rect x="9" y="19" width="16" height="5" rx="1" fill="var(--tape)" />
      </svg>
      <span>Smart Utility Box</span>
    </a>
  );
}

export function Ad({ kind, label }: { kind: "top" | "rect" | "sky"; label?: string }) {
  const size = { top: "728 × 90 · celular 320 × 100", rect: "336 × 280 · celular 300 × 250", sky: "300 × 600 · só desktop" }[kind];
  return (
    <div className="ad-wrap">
      <div className={`ad ad-${kind}`} role="complementary" aria-label="Espaço de anúncio">
        <div><b>{label ?? { top: "Topo", rect: "Entre seções", sky: "Lateral fixa" }[kind]}</b>{size}</div>
      </div>
    </div>
  );
}

export function Header({ page, theme, onTheme, onMenu, onSearch }: { page: PageId; theme: string; onTheme: () => void; onMenu: () => void; onSearch: () => void }) {
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Logo />
        <nav className="nav" aria-label="Categorias">
          {categories.map((c) => (
            <a key={c.id} href="#categoria" aria-current={page === "categoria" && c.id === "conversores" ? "page" : undefined}>{c.curto}</a>
          ))}
          <a href="#artigo" aria-current={page === "artigo" ? "page" : undefined}>Artigos</a>
        </nav>
        <div className="hdr-actions">
          <button className="search-trigger" onClick={onSearch}><Search size={18} aria-hidden="true" />Buscar ferramenta<kbd>/</kbd></button>
          <button className="icon-btn menu-search" onClick={onSearch} aria-label="Buscar ferramenta"><Search size={20} /></button>
          <button className="icon-btn theme-btn" onClick={onTheme} aria-label={theme === "dark" ? "Usar tema claro" : "Usar tema escuro"}>{theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}</button>
          <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Abrir menu"><Menu size={20} /></button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div>
          <Logo />
          <p className="small">Ferramentas gratuitas que rodam no seu navegador. Seus textos e arquivos não saem do seu computador.</p>
        </div>
        <div>
          <h4>Categorias</h4>
          <ul>{categories.map((c) => <li key={c.id}><a href="#categoria">{c.nome}</a></li>)}</ul>
        </div>
        <div>
          <h4>Conteúdo</h4>
          <ul><li><a href="#artigo">Artigos e guias</a></li><li><a href="#home">Todas as ferramentas</a></li><li><a href="#institucional">Sugerir ferramenta</a></li></ul>
        </div>
        <div>
          <h4>Institucional</h4>
          <ul>{["Sobre nós", "Contato", "Termos de uso", "Política de privacidade", "Política de cookies"].map((l) => <li key={l}><a href="#institucional">{l}</a></li>)}</ul>
        </div>
      </div>
      <div className="wrap ftr-base">
        <span>© 2026 Smart Utility Box · um projeto da PhanterAI Creative Agency</span>
        <a href="#institucional">Preferências de cookies</a>
      </div>
    </footer>
  );
}

export function CookieBanner({ onClose, startOpen = false }: { onClose: () => void; startOpen?: boolean }) {
  const [open, setOpen] = useState(startOpen);
  const [prefs, setPrefs] = useState({ analytics: false, ads: false });
  const Sw = ({ k, label, desc }: { k: "analytics" | "ads"; label: string; desc: string }) => (
    <div className="pref">
      <div><strong>{label}</strong><p className="hint">{desc}</p></div>
      <button className="switch" role="switch" aria-checked={prefs[k]} aria-label={label} onClick={() => setPrefs({ ...prefs, [k]: !prefs[k] })} />
    </div>
  );
  return (
    <div className="cookie" role="region" aria-label="Consentimento de cookies">
      <div className="cookie-card">
        <div className="cookie-top">
          <div style={{ display: "flex", gap: 12, alignItems: "start" }}>
            <Cookie size={24} aria-hidden="true" style={{ flex: "none", color: "var(--brand)", marginTop: 2 }} />
            <p>Usamos cookies essenciais para o site funcionar e, com sua permissão, cookies de medição e de anúncios do Google AdSense. <a className="link" href="#institucional">Política de cookies</a></p>
          </div>
          <div className="cookie-actions">
            <button className="btn btn-ghost" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Fechar preferências" : "Personalizar"}</button>
            <button className="btn btn-ghost" onClick={onClose}>Só essenciais</button>
            <button className="btn btn-primary" onClick={onClose}>Aceitar todos</button>
          </div>
        </div>
        {open && (
          <div className="prefs">
            <div className="pref"><div><strong>Essenciais</strong><p className="hint">Lembram suas escolhas de tema e de cookies. Sempre ativos.</p></div><button className="switch" role="switch" aria-checked="true" disabled aria-label="Essenciais" /></div>
            <Sw k="analytics" label="Medição de audiência" desc="Contagem anônima de visitas para sabermos quais ferramentas melhorar." />
            <Sw k="ads" label="Anúncios personalizados" desc="Permite ao Google AdSense mostrar anúncios de acordo com seus interesses." />
            <div style={{ paddingTop: 14 }}><button className="btn btn-ink" onClick={onClose}>Salvar preferências</button></div>
          </div>
        )}
      </div>
    </div>
  );
}

export function MobileSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y0: number; t0: number; dy: number } | null>(null);
  const [dy, setDy] = useState(0);
  useEffect(() => { if (open) setDy(0); }, [open]);
  const down = (e: React.PointerEvent) => { drag.current = { y0: e.clientY, t0: performance.now(), dy: 0 }; (e.target as HTMLElement).setPointerCapture(e.pointerId); };
  const move = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const d = e.clientY - drag.current.y0;
    drag.current.dy = d;
    setDy(d < 0 ? d / 6 : d);
  };
  const up = () => {
    if (!drag.current) return;
    const { dy: d, t0 } = drag.current;
    const v = d / Math.max(1, performance.now() - t0);
    drag.current = null;
    const h = ref.current?.offsetHeight ?? 500;
    if (d + v * 200 > h * 0.35) onClose();
    setDy(0);
  };
  const y = open ? `translateY(${dy}px)` : "translateY(105%)";
  return (
    <>
      <div className="scrim" style={{ opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none" }} onClick={onClose} />
      <div ref={ref} className={`sheet${drag.current ? " dragging" : ""}`} style={{ transform: y }} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open}>
        <div onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} style={{ cursor: "grab" }}>
          <div className="grabber" />
        </div>
        <div className="sheet-head" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <h2 style={{ fontSize: 22 }}>Menu</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Fechar menu"><X size={20} /></button>
        </div>
        <div className="sheet-body">
          {categories.map((c) => (
            <a key={c.id} className="sheet-cat" href="#categoria" onClick={onClose}>
              <CatIcon id={c.id} />
              <span><strong>{c.nome}</strong><br /><span className="hint">{toolsOf(c.id).length} ferramentas</span></span>
              <ChevronRight size={18} aria-hidden="true" />
            </a>
          ))}
          <a className="sheet-cat" href="#artigo" onClick={onClose}><span className="top-ico" style={cc("creator")}><FileText size={20} /></span><strong>Artigos e guias</strong><ChevronRight size={18} /></a>
          <p className="hint" style={{ paddingTop: 12 }}>Arraste para baixo para fechar.</p>
        </div>
      </div>
    </>
  );
}

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("dat");
  const [i, setI] = useState(0);
  const res = useMemo(() => {
    const n = q.trim().toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
    return tools.filter((t) => (t.nome + " " + t.resumo + " " + catOf(t.cat).nome).toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").includes(n));
  }, [q]);
  return (
    <div className="cmd" onClick={onClose}>
      <div className="cmd-card" role="dialog" aria-modal="true" aria-label="Buscar ferramenta" onClick={(e) => e.stopPropagation()}>
        <input className="input" autoFocus value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} placeholder="Buscar ferramenta, ex.: data, QR, imagem"
          onKeyDown={(e) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowDown") setI(Math.min(i + 1, res.length - 1)); if (e.key === "ArrowUp") setI(Math.max(i - 1, 0)); }} aria-label="Buscar ferramenta" />
        <div className="cmd-list" role="listbox">
          {res.length === 0 && <p className="cmd-empty">Nenhuma ferramenta com “{q}”. Tente outra palavra ou <a className="link" href="#institucional">sugira uma ferramenta</a>.</p>}
          {res.map((t, k) => (
            <a key={t.slug} href="#home" className={`cmd-item${k === i ? " on" : ""}`} role="option" aria-selected={k === i} onMouseEnter={() => setI(k)}>
              <ToolIcon tool={t} size={18} />
              <span><strong>{t.nome}</strong><br /><span className="hint">{catOf(t.cat).nome}</span></span>
              <span className={`badge ${t.status}`}>{statusLabel[t.status]}</span>
            </a>
          ))}
        </div>
        <p className="hint" style={{ padding: "10px 16px", borderTop: "1px solid var(--line)" }}><kbd>↑</kbd> <kbd>↓</kbd> para escolher, <kbd>Enter</kbd> para abrir, <kbd>Esc</kbd> para fechar</p>
      </div>
    </div>
  );
}

export function Crumbs({ items }: { items: string[] }) {
  return (
    <nav className="crumbs" aria-label="Você está em">
      {items.map((it, k) => (
        <span key={it} style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
          {k < items.length - 1 ? <a href="#home">{it}</a> : <span aria-current="page">{it}</span>}
          {k < items.length - 1 && <ChevronRight size={14} aria-hidden="true" />}
        </span>
      ))}
    </nav>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`band ${className}`}><div className="wrap">{children}</div></section>;
}
