import { useMemo, useState } from "react";
import { Search, ShieldCheck, Zap, Gift, Plus, CheckCircle2, AlertCircle, Clock, ArrowRight, LayoutTemplate } from "lucide-react";
import { categories, tools, toolsOf, articles, catOf, statusLabel } from "./data";
import type { Status } from "./data";
import { Ad, Crumbs, Section, ToolIcon, cc } from "./Shell";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

/* 0.1 base layout: the shell itself, with notes on each region */
export function BasePage({ onOpenMenu, onOpenSearch, onCookie }: { onOpenMenu: () => void; onOpenSearch: () => void; onCookie: () => void }) {
  const parts = [
    ["Cabeçalho fixo", "Logo, seis categorias, Artigos, busca com atalho /, tema claro/escuro. Abaixo de 1000 px vira logo, busca, tema e menu."],
    ["Menu em folha (mobile)", "Sobe de baixo com mola, acompanha o dedo e fecha ao arrastar para baixo ou tocar fora."],
    ["Banner de cookies", "Aceitar todos, Só essenciais e Personalizar com três categorias. Anúncios personalizados só depois do consentimento."],
    ["Rodapé", "Categorias, conteúdo, páginas institucionais obrigatórias do AdSense e link fixo para rever os cookies."],
  ];
  return (
    <Section>
      <div className="page-head" style={{ marginBottom: 28 }}>
        <h1>Layout base</h1>
        <p className="muted" style={{ maxWidth: "60ch" }}>A moldura comum a todas as páginas. Teste o menu no modo celular, a busca e o banner de cookies pelos botões abaixo.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button className="btn btn-primary" onClick={onOpenMenu}>Abrir menu em folha</button>
          <button className="btn btn-ghost" onClick={onOpenSearch}><Search size={18} />Abrir busca</button>
          <button className="btn btn-ghost" onClick={onCookie}>Mostrar banner de cookies</button>
        </div>
      </div>
      <Ad kind="top" />
      <div className="promise-grid" style={{ marginTop: 32 }}>
        {parts.map(([t, d]) => (
          <div key={t} className="shell-note"><LayoutTemplate size={22} aria-hidden="true" style={{ color: "var(--brand)" }} /><h3>{t}</h3><p className="muted">{d}</p></div>
        ))}
        <div className="shell-note"><h3>Zonas de anúncio</h3><p className="muted">Topo (728 × 90, celular 320 × 100), entre seções (336 × 280) e lateral fixa (300 × 600, só desktop). Altura reservada para não empurrar o conteúdo.</p></div>
        <div className="shell-note"><h3>Acessibilidade</h3><p className="muted">Foco visível em azul, alvos de toque de 44 px, contraste AA nos dois temas e animações desligadas com “reduzir movimento”.</p></div>
      </div>
    </Section>
  );
}

/* 0.2 home */
export function HomePage() {
  const [q, setQ] = useState("");
  const n = norm(q.trim());
  const match = (t: (typeof tools)[number]) => !n || norm(t.nome + " " + t.resumo).includes(n);
  const total = tools.filter(match).length;
  const widths: Record<string, string> = { texto: "w2", imagens: "w2", conversores: "w2", geradores: "w2", lazer: "w2", creator: "w2" };
  const top = ["calculadora-de-datas", "conversor-de-unidades", "formatador-de-texto", "gerador-lorem-ipsum"].map((s) => tools.find((t) => t.slug === s)!);
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div style={{ display: "grid", gap: 16 }}>
              <h1>Ferramentas gratuitas que resolvem na hora</h1>
              <p>Texto, imagens, conversões e downloads. Tudo roda no seu navegador, sem cadastro e sem enviar seus arquivos.</p>
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              <div className="hero-search">
                <Search className="lead" size={22} aria-hidden="true" />
                <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="O que você precisa fazer? Ex.: converter, data, QR" aria-label="Buscar ferramenta" id="home-search" />
                <kbd>/</kbd>
              </div>
              <div className="hero-meta" aria-live="polite">
                <span><Gift size={18} aria-hidden="true" />{n ? `${total} de ${tools.length} ferramentas` : `${tools.length} ferramentas grátis`}</span>
                <span><ShieldCheck size={18} aria-hidden="true" />Arquivos ficam no seu aparelho</span>
              </div>
            </div>
          </div>
          <div className="box" aria-label="Ferramentas por categoria">
            {categories.map((c) => {
              const ts = toolsOf(c.id);
              const hits = ts.filter(match).length;
              return (
                <div key={c.id} className={`bin ${widths[c.id]}${n && !hits ? " dim" : ""}`} style={cc(c.id)}>
                  <div className="bin-head"><span className="tape cat">{c.curto}</span><span className="bin-count">{n ? `${hits}/${ts.length}` : ts.length}</span></div>
                  <div className="bin-tools">
                    {ts.map((t) => (
                      <a key={t.slug} href="#categoria" className={`chip${t.status === "em-breve" ? " soon" : ""}${n ? (match(t) ? " hit" : " miss") : ""}`}>
                        <span className="dot" aria-hidden="true" />{t.nome}
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <div className="wrap"><Ad kind="top" /></div>
      <Section>
        <div className="cols">
          <div>
            <div className="sec-head"><h2>Mais usadas esta semana</h2><a className="link" href="#categoria">Ver todas</a></div>
            <div className="top-list">
              {top.map((t, k) => (
                <a key={t.slug} className="top-row" href="#categoria">
                  <ToolIcon tool={t} />
                  <span><h3>{t.nome}</h3><span className="muted small">{t.resumo}</span></span>
                  <span className="uses">{["12,4 mil", "9,8 mil", "7,1 mil", "5,3 mil"][k]} usos</span>
                </a>
              ))}
            </div>
            <p className="hint" style={{ marginTop: 8 }}>Números de uso são exemplos do mockup.</p>
          </div>
          <aside className="aside"><Ad kind="rect" /></aside>
        </div>
      </Section>
      <Section>
        <div className="sec-head"><h2>Guias para usar as ferramentas</h2><a className="link" href="#artigo">Todos os artigos</a></div>
        <div className="art-grid">
          {articles.map((a) => (
            <a key={a.slug} href="#artigo" className="art-card" style={cc(a.cat)}>
              <span className="meta"><span>{catOf(a.cat).nome}</span><span className="nowrap">{a.minutos} min de leitura</span></span>
              <h3>{a.titulo}</h3>
              <p className="muted">{a.resumo}</p>
            </a>
          ))}
        </div>
      </Section>
      <section className="band promise">
        <div className="wrap promise-grid">
          {[
            [ShieldCheck, "Privado por padrão", "Formatadores, conversores e editores de imagem rodam no seu navegador. Nada é enviado para servidor."],
            [Zap, "Sem espera", "Sem fila de upload nem cadastro. A ferramenta abre pronta para usar, inclusive no celular."],
            [Gift, "Grátis de verdade", "O site se mantém com anúncios discretos, fora da área onde você trabalha."],
          ].map(([I, t, d]) => {
            const Ico = I as typeof Zap;
            return <div key={t as string} className="promise-item"><Ico size={28} aria-hidden="true" /><h3>{t as string}</h3><p className="muted">{d as string}</p></div>;
          })}
        </div>
      </section>
    </>
  );
}

/* 0.3 category */
export function CategoryPage() {
  const cat = catOf("conversores");
  const [f, setF] = useState<"todas" | Status>("todas");
  const list = toolsOf(cat.id).filter((t) => f === "todas" || t.status === f);
  const opts: ["todas" | Status, string][] = [["todas", "Todas"], ["nova", "Novas"], ["disponivel", "Disponíveis"], ["em-breve", "Em breve"]];
  return (
    <>
      <section className="band cat-band" style={cc(cat.id)}>
        <div className="wrap">
          <Crumbs items={["Início", "Categorias", cat.nome]} />
          <div className="page-head">
            <span><span className="tape cat">{cat.curto}</span></span>
            <h1>{cat.nome}</h1>
            <p className="muted" style={{ maxWidth: "62ch", fontSize: 18 }}>{cat.descricao} Cada resultado mostra a conta feita, para você conferir.</p>
          </div>
        </div>
      </section>
      <div className="wrap"><Ad kind="top" /></div>
      <Section>
        <div className="cols">
          <div>
            <div className="filters" role="group" aria-label="Filtrar ferramentas">
              {opts.map(([k, l]) => <button key={k} className="pill" aria-pressed={f === k} onClick={() => setF(k)}>{l}</button>)}
            </div>
            <p className="hint" aria-live="polite">{list.length} {list.length === 1 ? "ferramenta" : "ferramentas"}</p>
            {list.length === 0 && <p style={{ padding: "24px 0" }}>Nenhuma ferramenta neste filtro. <button className="link" style={{ background: "none", border: 0, cursor: "pointer", font: "inherit" }} onClick={() => setF("todas")}>Ver todas</button></p>}
            {list.map((t, k) => (
              <div key={t.slug}>
                <a className="tool-row" href="#home">
                  <ToolIcon tool={t} size={24} />
                  <span className="tool-row-body">
                    <span className="tool-row-top"><h3>{t.nome}</h3><span className={`badge ${t.status}`}>{statusLabel[t.status]}</span></span>
                    <span className="muted">{t.resumo}</span>
                  </span>
                </a>
                {k === 1 && list.length > 2 && <div className="inline-ad"><Ad kind="rect" /></div>}
              </div>
            ))}
            <div style={{ marginTop: 40, display: "grid", gap: 14, maxWidth: "68ch" }}>
              <h2>Como escolher o conversor certo</h2>
              <p className="muted">Use o conversor de unidades para medidas físicas, a calculadora de datas para prazos e idades, e o conversor de fuso horário para combinar horários entre cidades. O de moedas usa a cotação de fechamento do Banco Central do dia anterior.</p>
            </div>
          </div>
          <aside className="aside">
            <div className="related">
              <h3>Artigos desta categoria</h3>
              {articles.filter((a) => a.cat === "conversores").concat(articles.slice(1, 2)).map((a) => (
                <a key={a.slug} href="#artigo"><strong>{a.titulo}</strong><span className="hint">{a.minutos} min de leitura</span></a>
              ))}
            </div>
            <div className="sticky"><Ad kind="sky" /></div>
          </aside>
        </div>
      </Section>
    </>
  );
}

/* 0.4 article */
export function ArticlePage() {
  const a = articles[0];
  const tool = tools.find((t) => t.slug === a.tool)!;
  const toc = ["Resposta rápida", "Como fazer a conta à mão", "Dias corridos ou dias úteis?", "Exemplos prontos", "Perguntas frequentes"];
  return (
    <>
      <Section>
        <Crumbs items={["Início", "Artigos", catOf(a.cat).nome]} />
        <div className="art-head">
          <h1>{a.titulo}</h1>
          <p className="muted" style={{ fontSize: 19 }}>{a.resumo}</p>
          <div className="byline">
            <span className="avatar" aria-hidden="true">SU</span>
            <span style={{ display: "grid", gap: 2 }}><strong>Equipe Smart Utility Box</strong><span className="meta"><span className="nowrap">Atualizado em {a.data}</span><span className="nowrap" style={{ display: "inline-flex", gap: 4, alignItems: "center" }}><Clock size={14} aria-hidden="true" />{a.minutos} min de leitura</span></span></span>
          </div>
        </div>
      </Section>
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap cols">
          <article className="prose">
            <div className="tldr" id="resposta"><strong>Resposta rápida</strong><p>Subtraia a data inicial da final e conte os dias. De 1º de janeiro a 31 de dezembro de 2026 são 364 dias (365 se incluir o último dia). Para prazos em dias úteis, tire fins de semana e feriados.</p></div>
            <h2 id="mao">Como fazer a conta à mão</h2>
            <p>Conte os dias que faltam para terminar o mês inicial, some os dias completos dos meses do meio e, por fim, os dias do mês final. Fevereiro tem 28 dias em 2026, porque 2026 não é ano bissexto.</p>
            <div className="callout">
              <ToolIcon tool={tool} size={24} />
              <span><strong style={{ fontSize: 18 }}>{tool.nome}</strong><br /><span style={{ opacity: .8 }}>Escolha as duas datas e veja dias corridos, dias úteis e semanas.</span></span>
              <a className="btn" href="#categoria">Abrir calculadora <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
            <h2 id="uteis">Dias corridos ou dias úteis?</h2>
            <p>Prazos do CDC e de entregas costumam ser em dias corridos; prazos processuais, em dias úteis. Na dúvida, o contrato ou a lei que define o prazo diz qual usar.</p>
            <Ad kind="rect" />
            <h2 id="exemplos">Exemplos prontos</h2>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>De</th><th>Até</th><th>Dias corridos</th><th>Dias úteis</th></tr></thead>
                <tbody>
                  <tr><td className="num">01/12/2026</td><td className="num">24/12/2026</td><td className="num">23</td><td className="num">17</td></tr>
                  <tr><td className="num">01/01/2026</td><td className="num">31/12/2026</td><td className="num">364</td><td className="num">250</td></tr>
                  <tr><td className="num">30/11/2026</td><td className="num">28/02/2027</td><td className="num">90</td><td className="num">62</td></tr>
                </tbody>
              </table>
            </div>
            <p className="hint">Dias úteis sem feriados; a ferramenta permite marcar os feriados nacionais.</p>
            <h2 id="faq">Perguntas frequentes</h2>
            <div className="faq">
              {[
                ["O dia inicial entra na conta?", "Normalmente não. Para incluir os dois extremos, some 1 ao resultado; a calculadora tem uma opção para isso."],
                ["Como contar dias úteis com feriados?", "Tire sábados, domingos e os feriados do período. A ferramenta já conhece os feriados nacionais de 2026 e 2027."],
                ["Funciona com datas antes de 1900?", "Sim. O cálculo usa o calendário gregoriano em qualquer ano."],
              ].map(([q, r], k) => (
                <details key={q} open={k === 0}><summary>{q}<Plus size={20} aria-hidden="true" /></summary><p>{r}</p></details>
              ))}
            </div>
          </article>
          <aside className="aside">
            <div className="sticky" style={{ display: "grid", gap: 28 }}>
              <nav className="toc" aria-label="Neste artigo"><strong style={{ marginBottom: 8 }}>Neste artigo</strong>{toc.map((t, k) => <a key={t} href="#artigo" className={k === 1 ? "on" : ""}>{t}</a>)}</nav>
              <Ad kind="sky" />
            </div>
          </aside>
        </div>
      </section>
      <section className="band promise">
        <div className="wrap">
          <div className="sec-head"><h2>Ferramentas citadas neste artigo</h2></div>
          <div className="top-list">
            {["calculadora-de-datas", "conversor-de-fuso-horario"].map((s) => tools.find((t) => t.slug === s)!).map((t) => (
              <a key={t.slug} className="top-row" href="#categoria"><ToolIcon tool={t} /><span><h3>{t.nome}</h3><span className="muted small">{t.resumo}</span></span><ArrowRight size={20} aria-hidden="true" /></a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* 0.5 institutional */
type Inst = "sobre" | "contato" | "termos" | "privacidade" | "cookies";
export function InstitutionalPage() {
  const [p, setP] = useState<Inst>("contato");
  const tabs: [Inst, string][] = [["sobre", "Sobre nós"], ["contato", "Contato"], ["termos", "Termos de uso"], ["privacidade", "Política de privacidade"], ["cookies", "Política de cookies"]];
  return (
    <Section>
      <Crumbs items={["Início", "Institucional", tabs.find((t) => t[0] === p)![1]]} />
      <div className="inst">
        <nav className="inst-nav" aria-label="Páginas institucionais">
          {tabs.map(([k, l]) => <button key={k} aria-current={p === k ? "page" : undefined} onClick={() => setP(k)}>{l}</button>)}
        </nav>
        <div style={{ display: "grid", gap: 24, maxWidth: 760 }}>
          {p === "sobre" && <About />}
          {p === "contato" && <Contact />}
          {(p === "termos" || p === "privacidade" || p === "cookies") && <Legal kind={p} />}
        </div>
      </div>
    </Section>
  );
}

function About() {
  return (
    <>
      <h1>Sobre o Smart Utility Box</h1>
      <p style={{ fontSize: 18 }}>Juntamos em um só lugar as ferramentas pequenas que a gente procura toda semana: formatar um texto, converter uma medida, contar dias, gerar um QR Code. Cada uma abre pronta para usar e roda no seu navegador.</p>
      <div className="facts">
        <div className="fact"><strong>{tools.length}</strong><span className="muted">ferramentas planejadas</span></div>
        <div className="fact"><strong>{categories.length}</strong><span className="muted">categorias</span></div>
        <div className="fact"><strong>0</strong><span className="muted">cadastros exigidos</span></div>
      </div>
      <h2>Quem faz</h2>
      <p className="muted">O site é mantido pela PhanterAI Creative Agency, agência brasileira de conteúdo e tecnologia. Os textos de cada ferramenta são escritos e revisados pela equipe.</p>
    </>
  );
}

function Contact() {
  const [v, setV] = useState({ nome: "Ana Souza", email: "ana@exemplo", assunto: "Sugestão de ferramenta", msg: "" });
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [tried, setTried] = useState(true);
  const errs = useMemo(() => ({
    email: /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email) ? "" : "Confira o e-mail: falta o domínio, como .com ou .com.br.",
    msg: v.msg.trim().length >= 10 ? "" : "Escreva a mensagem com pelo menos 10 caracteres.",
  }), [v]);
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setTried(true);
    if (errs.email || errs.msg) return;
    setState("sending"); setTimeout(() => setState("sent"), 900);
  };
  if (state === "sent") return (
    <>
      <h1>Contato</h1>
      <div className="notice ok" role="status"><CheckCircle2 size={20} aria-hidden="true" style={{ flex: "none" }} /><span><strong>Mensagem registrada no mockup.</strong> No site real, respondemos em até 3 dias úteis no e-mail informado.</span></div>
      <button className="btn btn-ghost" style={{ justifySelf: "start" }} onClick={() => { setState("idle"); setV({ ...v, msg: "" }); setTried(false); }}>Escrever outra mensagem</button>
    </>
  );
  return (
    <>
      <h1>Contato</h1>
      <p className="muted" style={{ fontSize: 18 }}>Dúvidas, erros em alguma ferramenta ou ideia de ferramenta nova. Respondemos em até 3 dias úteis.</p>
      <form className="form" onSubmit={submit} noValidate>
        <div className="form-row">
          <div className="field"><label htmlFor="c-nome">Nome</label><input id="c-nome" className="input" value={v.nome} onChange={(e) => setV({ ...v, nome: e.target.value })} /></div>
          <div className="field"><label htmlFor="c-email">E-mail</label><input id="c-email" className="input" type="email" value={v.email} aria-invalid={tried && !!errs.email} aria-describedby="c-email-e" onChange={(e) => setV({ ...v, email: e.target.value })} />
            {tried && errs.email && <span className="err" id="c-email-e"><AlertCircle size={16} aria-hidden="true" />{errs.email}</span>}</div>
        </div>
        <div className="field"><label htmlFor="c-assunto">Assunto</label>
          <select id="c-assunto" className="input" value={v.assunto} onChange={(e) => setV({ ...v, assunto: e.target.value })}>
            <option>Sugestão de ferramenta</option><option>Erro em uma ferramenta</option><option>Anúncios e parcerias</option><option>Privacidade e dados</option>
          </select></div>
        <div className="field"><label htmlFor="c-msg">Mensagem</label>
          <textarea id="c-msg" className="input" rows={5} value={v.msg} aria-invalid={tried && !!errs.msg} aria-describedby="c-msg-h" onChange={(e) => setV({ ...v, msg: e.target.value })} placeholder="Conte o que aconteceu ou o que você gostaria de ter no site." />
          {tried && errs.msg ? <span className="err" id="c-msg-h"><AlertCircle size={16} aria-hidden="true" />{errs.msg}</span> : <span className="hint" id="c-msg-h">Não inclua senhas nem dados de cartão.</span>}</div>
        <button className="btn btn-primary" style={{ justifySelf: "start" }} disabled={state === "sending"}>{state === "sending" ? "Enviando…" : "Enviar mensagem"}</button>
        <p className="hint">Também atendemos por contato@smartboxutility.com.</p>
      </form>
    </>
  );
}

function Legal({ kind }: { kind: "termos" | "privacidade" | "cookies" }) {
  const data = {
    termos: { t: "Termos de uso", items: [["Aceite", "Ao usar o site você concorda com estes termos. Se não concordar, não use as ferramentas."], ["Uso das ferramentas", "As ferramentas são gratuitas e fornecidas como estão. Confira resultados importantes, como prazos legais e valores, antes de usá-los."], ["Downloads de vídeo", "Baixe apenas conteúdo público que você tem direito de usar. Respeite os direitos autorais e os termos de cada plataforma."], ["Anúncios", "O site exibe anúncios do Google AdSense. Não somos responsáveis pelo conteúdo de sites de anunciantes."]] },
    privacidade: { t: "Política de privacidade", items: [["Dados que não coletamos", "Textos, imagens e arquivos que você usa nas ferramentas são processados no seu navegador e não chegam aos nossos servidores."], ["Dados que coletamos", "Com seu consentimento, dados de navegação anônimos para medir audiência e o que o Google AdSense coleta para exibir anúncios."], ["Seus direitos (LGPD)", "Você pode pedir acesso, correção ou exclusão de dados pelo formulário de contato, no assunto Privacidade e dados."], ["Encarregado", "O encarregado de dados da PhanterAI Creative Agency responde em até 15 dias."]] },
    cookies: { t: "Política de cookies", items: [["O que são", "Pequenos arquivos que o navegador guarda para lembrar escolhas e medir visitas."], ["Essenciais", "Guardam sua escolha de tema e de cookies. Não podem ser desligados."], ["Medição e anúncios", "Só são ativados se você aceitar. O Google AdSense usa cookies para mostrar e medir anúncios."], ["Como mudar", "Use o link Preferências de cookies no rodapé a qualquer momento."]] },
  }[kind];
  return (
    <div className="legal" style={{ display: "grid", gap: 20 }}>
      <h1>{data.t}</h1>
      <p className="hint">Última atualização: 30 de novembro de 2026 · texto de exemplo para o mockup</p>
      <ol>{data.items.map(([h, b]) => <li key={h}><h3>{h}</h3><p className="muted">{b}</p></li>)}</ol>
    </div>
  );
}
