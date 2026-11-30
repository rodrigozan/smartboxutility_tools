import { useEffect, useRef, useState } from "react";
import { Monitor, Smartphone, Moon, Sun } from "lucide-react";
import "./site/site.css";
import { Header, Footer, CookieBanner, MobileSheet, SearchDialog } from "./site/Shell";
import type { PageId } from "./site/Shell";
import { BasePage, HomePage, CategoryPage, ArticlePage, InstitutionalPage } from "./site/pages";

const pages: [PageId, string, string][] = [
  ["base", "0.1", "Layout base"],
  ["home", "0.2", "Página inicial"],
  ["categoria", "0.3", "Categoria"],
  ["artigo", "0.4", "Artigo"],
  ["institucional", "0.5", "Institucional"],
];
const ids = pages.map((p) => p[0]);
const fromHash = (): PageId => { const h = location.hash.slice(1) as PageId; return ids.includes(h) ? h : "home"; };
const hostTheme = () => {
  const a = document.documentElement.getAttribute("data-theme");
  if (a === "dark" || a === "light") return a;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export default function App() {
  const [page, setPage] = useState<PageId>(fromHash);
  const [device, setDevice] = useState<"desktop" | "mobile">(() => (innerWidth < 760 ? "mobile" : "desktop"));
  const [theme, setTheme] = useState<"light" | "dark">(hostTheme);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [cookie, setCookie] = useState(true);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => { setPage(fromHash()); scroller.current?.scrollTo({ top: 0 }); };
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) { e.preventDefault(); setSearch(true); }
      if (e.key === "Escape") { setSearch(false); setMenu(false); }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);
  const go = (p: PageId) => { location.hash = p; };

  return (
    <div className="viewer">
      <div className="vbar">
        <div className="vbar-title"><strong>Smart Utility Box</strong><span>Mockups da Sprint 0</span></div>
        <nav className="vtabs" aria-label="Mockups">
          {pages.map(([id, n, l]) => (
            <button key={id} aria-current={page === id ? "page" : undefined} onClick={() => go(id)}><span>{n}</span>{l}</button>
          ))}
        </nav>
        <div className="vtools">
          <div className="seg" role="group" aria-label="Largura">
            <button aria-pressed={device === "desktop"} onClick={() => setDevice("desktop")}><Monitor size={16} />Desktop</button>
            <button aria-pressed={device === "mobile"} onClick={() => setDevice("mobile")}><Smartphone size={16} />Celular</button>
          </div>
          <div className="seg" role="group" aria-label="Tema">
            <button aria-pressed={theme === "light"} onClick={() => setTheme("light")}><Sun size={16} />Claro</button>
            <button aria-pressed={theme === "dark"} onClick={() => setTheme("dark")}><Moon size={16} />Escuro</button>
          </div>
        </div>
      </div>
      <div className={`stage ${device}`}>
        <div className="frame">
          <div className="scroller" ref={scroller}>
            <div className="site" data-theme={theme}>
              <Header page={page} theme={theme} onTheme={() => setTheme(theme === "dark" ? "light" : "dark")} onMenu={() => setMenu(true)} onSearch={() => setSearch(true)} />
              <main>
                {page === "base" && <BasePage onOpenMenu={() => { setDevice("mobile"); setTimeout(() => setMenu(true), 60); }} onOpenSearch={() => setSearch(true)} onCookie={() => setCookie(true)} />}
                {page === "home" && <HomePage />}
                {page === "categoria" && <CategoryPage />}
                {page === "artigo" && <ArticlePage />}
                {page === "institucional" && <InstitutionalPage />}
              </main>
              <Footer />
              {cookie && <CookieBanner onClose={() => setCookie(false)} startOpen={page === "base"} />}
            </div>
          </div>
          <div className="site overlay-host" data-theme={theme}>
            <MobileSheet open={menu} onClose={() => setMenu(false)} />
            {search && <SearchDialog onClose={() => setSearch(false)} />}
          </div>
        </div>
      </div>
    </div>
  );
}
