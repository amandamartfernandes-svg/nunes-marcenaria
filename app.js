/* Nunes Marcenaria · app em React (React 18 + htm, sem etapa de build) */
const { useState, useEffect, useRef, useCallback } = React;
const html = htm.bind(React.createElement);
const D = window.Desenho;

const WHATSAPP = "5527998986297";
/* Endereço do Apps Script que grava os pedidos na planilha do Google (ver planilha/LEIA-ME.md).
   Enquanto estiver vazio, o formulário só monta a mensagem para o WhatsApp. */
const PLANILHA_URL = "https://script.google.com/macros/s/AKfycbxbq6jMrzTOk9GAMuS_Y672CVZAHc2EVTrwyzlpk9mruaa8oU9oR-Cggy7W0qW98Ga7/exec";
const SITE_OFICIAL = "https://amandamartfernandes-svg.github.io/nunes-marcenaria/";
/* No protótipo do Claude a página não pode enviar dados para fora, então o envio só funciona no site publicado. */
const NO_PROTOTIPO = /claude/i.test(location.hostname);
const ROOMS = ["Cozinha", "Quarto", "Banheiro", "Sala", "Closet", "Escritório", "Lavanderia"];
const PAGES = [
  ["inicio", "Início"], ["projetos", "Projetos"], ["como-trabalhamos", "Como trabalhamos"],
  ["projete", "Projete no seu espaço"], ["orcamento", "Orçamento"], ["historia", "Nossa história"],
];
const WORKS = [
  { t: "Cozinha em madeira com torre quente", r: "Cozinha", fin: "Madeira", img: "post11", wide: 1 },
  { t: "Armário de banheiro com espelho", r: "Banheiro", fin: "Cinza e espelho", img: "post0" },
  { t: "Painel de TV com aparador e LED", r: "Sala", fin: "Carvalho", img: "post1" },
  { t: "Cabeceira ripada com LED", r: "Quarto", fin: "Grafite e madeira", img: "post6" },
  { t: "Painel de TV com prateleiras", r: "Sala", fin: "Madeira", img: "post28", wide: 1 },
  { t: "Quarto com guarda-roupa e aéreo", r: "Quarto", fin: "Cinza claro", img: "post2" },
  { t: "Cozinha branca com aéreos", r: "Cozinha", fin: "Branco", img: "post7" },
  { t: "Gabinete de banheiro com espelho", r: "Banheiro", fin: "Branco", img: "post10" },
  { t: "Home office com estante", r: "Escritório", fin: "Freijó", img: "post13", wide: 1 },
  { t: "Guarda-roupa de quatro portas", r: "Quarto", fin: "Cinza", img: "post12" },
  { t: "Cama planejada com ripado", r: "Quarto", fin: "Grafite e madeira clara", img: "post21" },
  { t: "Escrivaninha e estante em azul", r: "Escritório", fin: "Azul", img: "post14" },
];

/* ---------- utilidades ---------- */
function useHashPage() {
  const read = () => { const h = location.hash.slice(1); return PAGES.some(p => p[0] === h) ? h : "inicio"; };
  const [page, setPage] = useState(read);
  useEffect(() => {
    const on = () => { setPage(read()); window.scrollTo(0, 0); };
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  return page;
}

/* Canvas que se redesenha quando muda de tamanho */
function Canvas({ draw, label, className }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const paint = () => draw(cv);
    paint();
    const ro = new ResizeObserver(paint); ro.observe(cv);
    return () => ro.disconnect();
  }, [draw]);
  return html`<canvas ref=${ref} className=${className} aria-label=${label} aria-hidden=${label ? undefined : "true"}></canvas>`;
}

function Scene({ opts, tone, label }) {
  const draw = useCallback(cv => D.scene(cv, opts, tone), [JSON.stringify(opts), JSON.stringify(tone)]);
  return html`<${Canvas} draw=${draw} label=${label} />`;
}

const Eyebrow = ({ children, style }) => html`<span className="eyebrow" style=${style}>${children}</span>`;
const Tbc = ({ children = "confirmar" }) => html`<span className="tbc">${children}</span>`;
const Fill = ({ children }) => html`<span className="fill">${children}</span>`;

/* ---------- moldura ---------- */
function Header({ page }) {
  return html`
    <header>
      <div className="wrap">
        <a className="brand" href="#inicio"><span className="mark" aria-hidden="true">NM</span><span>Nunes Marcenaria</span></a>
        <nav className="tabs" aria-label="Páginas">
          ${PAGES.map(([id, nome]) => html`<a key=${id} href=${"#" + id} aria-current=${page === id ? "page" : undefined}>${nome}</a>`)}
        </nav>
        <a className="head-cta" href="#orcamento">Pedir orçamento</a>
      </div>
    </header>`;
}

function Footer() {
  return html`
    <footer>
      <div className="wrap">
        <div><strong>Nunes Marcenaria</strong>Projetos e fabricação de móveis planejados na Grande Vitória.</div>
        <div><span className="lbl">Contato</span><p>(27) 99898-6297</p><p style=${{ overflowWrap: "anywhere" }}>jnsmarcenariavix@gmail.com</p></div>
        <div><span className="lbl">Instagram</span><p>@nuness.marcenaria</p></div>
      </div>
    </footer>`;
}

function PageHead({ eyebrow, children, text }) {
  return html`
    <div className="wrap page-head">
      <${Eyebrow}>${eyebrow}<//>
      <h1>${children}</h1>
      ${text && html`<p>${text}</p>`}
    </div>`;
}

/* ---------- Início ---------- */
function Inicio() {
  const drawHero = useCallback(cv => D.drawHero(cv), []);
  const cards = [
    ["#projetos", "post11", "Cozinha em madeira com torre quente", "Projetos", "Cozinhas, quartos, banheiros e home offices que já saíram da oficina.", "Ver projetos"],
    ["#como-trabalhamos", "post12", "Guarda-roupa cinza de quatro portas", "Como trabalhamos", "As etapas do serviço, da visita para medir à montagem.", "Ver etapas"],
    ["#projete", "post1", "Painel de TV com LED", "Projete no seu espaço", "Tire uma foto do ambiente e veja o móvel na sua parede.", "Simular"],
    ["#historia", "post13", "Home office com estante em freijó", "Nossa história", "Quem somos e como a marcenaria começou.", "Conhecer"],
  ];
  return html`
    <section className="hero">
      <${Canvas} draw=${drawHero} />
      <div className="wrap">
        <${Eyebrow}>Móveis planejados · Grande Vitória, ES<//>
        <h1>Marcenaria <em>sob medida</em> para a sua casa</h1>
        <p className="lead">Cozinhas, quartos, banheiros, closets e painéis desenhados para o seu espaço e feitos pela mesma equipe, do projeto à montagem.</p>
        <div className="ctas">
          <a className="btn light" href="#orcamento">Pedir orçamento <span className="arrow">→</span></a>
          <a className="btn line-light" href="#projete">Ver o móvel no meu espaço</a>
        </div>
        <div className="spec">
          <div><b>Projeto</b>desenhado na medida</div>
          <div><b>Fabricação</b>na nossa oficina</div>
          <div><b>Montagem</b>pela mesma equipe</div>
        </div>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="sec-head">
          <div><${Eyebrow}>Por onde começar<//><h2>Conheça a <em>Nunes</em></h2></div>
          <p>Veja os projetos que já entregamos, simule o móvel na sua parede ou mande o pedido de orçamento direto.</p>
        </div>
        <div className="index">
          ${cards.map(([href, img, alt, t, p, cta]) => html`
            <a key=${href} className="card" href=${href}>
              <div className="pic"><img src=${`fotos/${img}.jpg`} alt=${alt} loading="lazy" /></div>
              <h3>${t}</h3><p>${p}</p><span className="mono">${cta} →</span>
            </a>`)}
        </div>
      </div>
    </section>`;
}

/* ---------- Projetos ---------- */
function Projetos() {
  const [filtro, setFiltro] = useState("Todos");
  const rooms = ["Todos", ...ROOMS.filter(r => WORKS.some(w => w.r === r))];
  const lista = WORKS.filter(w => filtro === "Todos" || w.r === filtro);
  return html`
    <${PageHead} eyebrow="Projetos entregues" text="Uma seleção dos móveis que já saíram da oficina. Escolha um ambiente para filtrar.">Cada ambiente pensado <em>na medida</em><//>
    <section className="section" style=${{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="filters" role="group" aria-label="Filtrar por ambiente">
          ${rooms.map(r => html`<button key=${r} type="button" aria-pressed=${r === filtro} onClick=${() => setFiltro(r)}>${r}</button>`)}
        </div>
        <div className="works">
          ${lista.map(w => html`
            <article key=${w.img} className=${"work" + (w.wide && filtro === "Todos" ? " wide" : "")}>
              <div className="pic"><img src=${`fotos/${w.img}.jpg`} alt=${w.t} loading="lazy" /></div>
              <div className="cap"><h3>${w.t}</h3><span className="meta mono">${w.r} · ${w.fin}</span></div>
            </article>`)}
        </div>
      </div>
    </section>`;
}

/* ---------- Como trabalhamos ---------- */
function ComoTrabalhamos() {
  const etapas = [
    ["Conversa e visita", "Você conta o que precisa e marcamos a visita para medir o ambiente."],
    ["Projeto", html`Desenhamos o móvel com medidas, acabamentos e ferragens. <${Tbc}>confirmar 3D<//>`],
    ["Aprovação", "Ajustamos o que for preciso e fechamos valor e prazo."],
    ["Fabricação", "Cortamos, colamos as fitas de borda e montamos as peças na oficina."],
    ["Montagem", "Instalamos no local e deixamos tudo pronto para uso."],
  ];
  return html`
    <${PageHead} eyebrow="Como trabalhamos" text="Os prazos de cada etapa variam com o tamanho do projeto e são combinados no orçamento.">Do primeiro contato <em>à montagem</em><//>
    <section className="section" style=${{ paddingTop: 0 }}>
      <div className="wrap">
        <ol className="steps">${etapas.map(([t, p]) => html`<li key=${t}><h3>${t}</h3><p>${p}</p></li>`)}</ol>
      </div>
    </section>
    <section className="section">
      <div className="wrap split">
        <div className="pic"><img src="fotos/post6.jpg" alt="Cabeceira ripada com LED e criado-mudo em madeira" loading="lazy" /></div>
        <div>
          <${Eyebrow}>Diferenciais<//>
          <h2>Por que escolher <em>a Nunes</em></h2>
          <div className="pillars">
            <div><h3>Um só responsável</h3><p>Projeto, fabricação e montagem ficam com a mesma equipe, sem repasse para terceiros.</p></div>
            <div><h3>A medida do seu espaço</h3><p>Cada móvel aproveita o canto, o pé-direito e a parede que você tem, inclusive em apartamentos compactos.</p></div>
            <div><h3>Garantia por escrito <${Tbc} /></h3><p>Prazo de garantia, marcas de MDF e ferragens a definir com a Nunes antes de publicar.</p></div>
          </div>
        </div>
      </div>
    </section>
    <section className="cta-band">
      <div className="wrap">
        <div>
          <${Eyebrow} style=${{ color: "var(--on-carbon-muted)" }}>Projete no seu espaço<//>
          <h2>Veja o móvel <em>na sua parede</em> antes de pedir o orçamento</h2>
          <p>Tire uma foto do ambiente pelo celular, escolha o móvel e o acabamento e arraste o desenho até o lugar certo.</p>
          <a className="btn light" href="#projete">Começar a simulação <span className="arrow">→</span></a>
        </div>
        <div className="pic"><${Scene} opts=${{ piece: "painel", fin: 1, w: .62, h: .66, dashed: true }} tone=${["#DDD8D0", "#C9C3B9"]} /></div>
      </div>
    </section>`;
}

/* ---------- Projete no seu espaço ---------- */
const SIM_INICIAL = { piece: "guarda", fin: 0, x: .5, y: .56, w: .55, h: .62, op: .96, led: true, dashed: true };

function Projete({ onAnexar }) {
  const [sim, setSim] = useState(SIM_INICIAL);
  const [foto, setFoto] = useState(null);
  const [sala, setSala] = useState("Todos");
  const stageRef = useRef(null), cvRef = useRef(null), drag = useRef(null);
  const set = patch => setSim(s => ({ ...s, ...patch }));

  const desenhar = useCallback((extra = {}) => {
    const cv = cvRef.current, box = stageRef.current; if (!cv || !box) return;
    const largura = box.getBoundingClientRect().width; if (!largura) return;
    const ratio = foto ? Math.min(1.4, Math.max(.6, foto.height / foto.width)) : .68;
    const dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.round(largura * dpr); cv.height = Math.round(largura * ratio * dpr);
    D.ctx = cv.getContext("2d"); D.W = cv.width; D.H = cv.height;
    const ctx = D.ctx;
    if (foto) { const r = Math.max(D.W / foto.width, D.H / foto.height), iw = foto.width * r, ih = foto.height * r; ctx.drawImage(foto, (D.W - iw) / 2, (D.H - ih) / 2, iw, ih); }
    else D.drawRoom();
    D.drawPiece({ ...sim, ...extra });
  }, [sim, foto]);

  useEffect(() => {
    desenhar();
    const ro = new ResizeObserver(() => desenhar()); ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, [desenhar]);

  const carregar = e => {
    const f = e.target.files[0]; if (!f || !f.type.startsWith("image/")) return;
    const im = new Image(); im.onload = () => setFoto(im); im.src = URL.createObjectURL(f);
  };
  const ponto = e => { const r = cvRef.current.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  const down = e => {
    const [px, py] = ponto(e);
    const dentro = Math.abs(px - sim.x) <= sim.w / 2 && Math.abs(py - sim.y) <= sim.h / 2;
    drag.current = dentro ? { dx: px - sim.x, dy: py - sim.y } : { dx: 0, dy: 0 };
    if (!dentro) set({ x: px, y: py });
    cvRef.current.setPointerCapture(e.pointerId);
  };
  const move = e => {
    if (!drag.current) return; const [px, py] = ponto(e);
    set({ x: Math.min(1, Math.max(0, px - drag.current.dx)), y: Math.min(1, Math.max(0, py - drag.current.dy)) });
  };
  const up = () => { drag.current = null; };
  const escolher = p => set({ piece: p.id, w: p.w / 100, h: p.h / 100 });
  const anexar = () => {
    desenhar({ dashed: false });
    let img = null; try { img = cvRef.current.toDataURL("image/jpeg", .85); } catch (e) {}
    const p = D.PIECES.find(x => x.id === sim.piece);
    onAnexar(img ? { img, piece: p, fin: D.FINS[sim.fin].n, led: sim.led } : null);
    location.hash = "orcamento";
  };
  const recomecar = () => { setSim(SIM_INICIAL); setFoto(null); setSala("Todos"); };
  const salas = ["Todos", ...new Set(D.PIECES.map(p => p.room))];

  return html`
    <${PageHead} eyebrow="Projete no seu espaço" text="Tire uma foto do ambiente ou escolha uma da galeria, selecione o móvel e o acabamento e arraste o desenho até o lugar certo. A simulação dá uma ideia do resultado, e as medidas reais são tiradas na visita.">Veja o móvel <em>na sua parede</em><//>
    <div className="wrap studio">
      <div className="stage" ref=${stageRef}>
        <canvas ref=${cvRef} aria-label="Foto do ambiente com o móvel projetado por cima" className=${drag.current ? "dragging" : ""}
          onPointerDown=${down} onPointerMove=${move} onPointerUp=${up} onPointerCancel=${up}></canvas>
        <span className="tag mono">${foto ? "seu ambiente" : "ambiente de exemplo"}</span>
        <span className="help mono">arraste o móvel</span>
      </div>
      <div className="panel">
        <div className="group">
          <span className="lbl">Foto do ambiente <span className="n">01</span></span>
          <div className="photo-btns">
            <label className="btn small" htmlFor="cam">Tirar foto<input id="cam" type="file" accept="image/*" capture="environment" onChange=${carregar} /></label>
            <label className="btn small ghost" htmlFor="gal">Da galeria<input id="gal" type="file" accept="image/*" onChange=${carregar} /></label>
          </div>
          <p className="note">No celular, “Tirar foto” abre a câmera. Fotografe a parede de frente, com o ambiente inteiro no quadro.</p>
        </div>
        <div className="group">
          <span className="lbl">Móvel <span className="n">02</span></span>
          <div className="piece-rooms" role="group" aria-label="Filtrar móveis por ambiente">
            ${salas.map(r => html`<button key=${r} type="button" aria-pressed=${r === sala} onClick=${() => setSala(r)}>${r}</button>`)}
          </div>
          <div className="pieces" role="group" aria-label="Tipo de móvel">
            ${D.PIECES.filter(p => sala === "Todos" || p.room === sala).map(p => html`
              <button key=${p.id} type="button" className="piece" aria-pressed=${p.id === sim.piece} onClick=${() => escolher(p)}>
                <span dangerouslySetInnerHTML=${{ __html: D.icon(p.id) }}></span>${p.n}
              </button>`)}
          </div>
        </div>
        <div className="group">
          <span className="lbl"><span>Acabamento <span className="hint">· ${D.FINS[sim.fin].n}</span></span><span className="n">03</span></span>
          <div className="finishes" role="group" aria-label="Acabamento">
            ${D.FINS.map((f, i) => html`<button key=${f.n} type="button" className="fin" style=${{ "--c": f.c }} aria-label=${f.n} aria-pressed=${i === sim.fin} onClick=${() => set({ fin: i })}></button>`)}
          </div>
        </div>
        <div className="group">
          <span className="lbl">Tamanho na foto <span className="n">04</span></span>
          <div className="range"><label htmlFor="rw">Largura</label><input id="rw" type="range" min="10" max="100" value=${Math.round(sim.w * 100)} onInput=${e => set({ w: e.target.value / 100 })} /></div>
          <div className="range"><label htmlFor="rh">Altura</label><input id="rh" type="range" min="10" max="100" value=${Math.round(sim.h * 100)} onInput=${e => set({ h: e.target.value / 100 })} /></div>
          <div className="range"><label htmlFor="ro">Opacidade</label><input id="ro" type="range" min="40" max="100" value=${Math.round(sim.op * 100)} onInput=${e => set({ op: e.target.value / 100 })} /></div>
          <label className="toggle" htmlFor="led"><input id="led" type="checkbox" checked=${sim.led} onChange=${e => set({ led: e.target.checked })} />Fita de LED</label>
        </div>
        <div className="actions">
          <button className="btn" type="button" onClick=${anexar}>Usar no orçamento <span className="arrow">→</span></button>
          <button className="btn ghost" type="button" onClick=${recomecar}>Recomeçar</button>
        </div>
      </div>
    </div>`;
}

/* ---------- Orçamento ---------- */
function Orcamento({ anexo }) {
  const [f, setF] = useState({ nome: "", zap: "", cidade: "", bairro: "", medidas: "", imovel: "", prazo: "", obs: "" });
  const [amb, setAmb] = useState(() => anexo ? [anexo.piece.room] : []);
  const [arquivos, setArquivos] = useState(0);
  const [erro, setErro] = useState("");
  const [msg, setMsg] = useState("");
  const [copiado, setCopiado] = useState("Copiar mensagem");
  const [planilha, setPlanilha] = useState(""); // "", "enviando", "salvo", "erro", "sem-config"
  const [isca, setIsca] = useState(""); // campo escondido contra robôs
  const resultRef = useRef(null), msgRef = useRef(null);
  const campo = k => ({ id: k, value: f[k], onInput: e => setF({ ...f, [k]: e.target.value }), onChange: e => setF({ ...f, [k]: e.target.value }) });
  useEffect(() => { if (anexo && !amb.includes(anexo.piece.room)) setAmb(a => [...a, anexo.piece.room]); }, [anexo]);
  useEffect(() => { if (msg && resultRef.current) resultRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, [msg]);

  const enviar = (e, abrirWhats = false) => {
    e.preventDefault();
    const falta = [];
    if (!f.nome.trim()) falta.push("nome");
    if (f.zap.replace(/\D/g, "").length < 10) falta.push("WhatsApp com DDD");
    if (!f.cidade) falta.push("cidade");
    if (!amb.length) falta.push("pelo menos um ambiente");
    if (falta.length) { setErro("Para enviar, preencha: " + falta.join(", ") + "."); setMsg(""); return; }
    setErro("");
    const L = ["Olá, Nunes Marcenaria! Quero um orçamento.", "", "Nome: " + f.nome.trim(), "WhatsApp: " + f.zap.trim(),
      "Local: " + f.cidade + (f.bairro.trim() ? " – " + f.bairro.trim() : ""), "Ambientes: " + amb.join(", ")];
    if (f.imovel) L.push("Imóvel: " + f.imovel);
    if (f.medidas.trim()) L.push("Medidas: " + f.medidas.trim());
    if (f.prazo) L.push("Prazo: " + f.prazo);
    if (f.obs.trim()) L.push("Detalhes: " + f.obs.trim());
    if (anexo) L.push(`Fiz uma simulação no site: ${anexo.piece.n.toLowerCase()} em ${anexo.fin.toLowerCase()}${anexo.led ? ", com LED" : ""}. Envio a imagem em seguida.`);
    if (arquivos) L.push(`Tenho ${arquivos} arquivo(s) do ambiente para enviar.`);
    const texto = L.join("\n");
    setMsg(texto);
    /* A janela do WhatsApp abre ainda dentro do clique, senão o navegador bloqueia. */
    if (abrirWhats) window.open(linkWhats(texto), "_blank", "noopener");
    salvarNaPlanilha();
  };
  const linkWhats = texto => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  const salvarNaPlanilha = () => {
    if (isca) return;
    if (NO_PROTOTIPO) { setPlanilha("prototipo"); return; }
    if (!PLANILHA_URL) { setPlanilha("sem-config"); return; }
    setPlanilha("enviando");
    const dados = new URLSearchParams({
      nome: f.nome.trim(), whatsapp: f.zap.trim(), cidade: f.cidade, bairro: f.bairro.trim(),
      ambientes: amb.join(", "), imovel: f.imovel, medidas: f.medidas.trim(), prazo: f.prazo, detalhes: f.obs.trim(),
      arquivos: String(arquivos),
      simulacao_desc: anexo ? `${anexo.piece.n} em ${anexo.fin}${anexo.led ? ", com LED" : ""}` : "",
      simulacao: anexo ? anexo.img : "",
    });
    fetch(PLANILHA_URL, { method: "POST", mode: "no-cors", body: dados })
      .then(() => setPlanilha("salvo"))
      .catch(() => setPlanilha("erro"));
  };
  const avisoPlanilha = {
    enviando: "Salvando o pedido…",
    salvo: "Recebemos o seu pedido e vamos chamar você no WhatsApp informado. Se preferir adiantar a conversa, fale com a gente agora pelo WhatsApp.",
    erro: "Não foi possível registrar o pedido agora. Mande a mensagem abaixo pelo WhatsApp que a gente responde por lá.",
    "sem-config": "A planilha de pedidos ainda não foi conectada, então o pedido vira só a mensagem abaixo.",
    prototipo: "Este é o protótipo dentro do Claude, que não consegue enviar dados para fora. Para o pedido ir para a planilha, teste no site publicado.",
  }[planilha];
  const copiar = () => {
    navigator.clipboard.writeText(msg).then(() => { setCopiado("Copiada"); setTimeout(() => setCopiado("Copiar mensagem"), 1800); })
      .catch(() => { const r = document.createRange(); r.selectNodeContents(msgRef.current); const s = getSelection(); s.removeAllRanges(); s.addRange(r); setCopiado("Texto selecionado, use Ctrl+C"); });
  };
  const opcoes = (lista) => html`<option value="">Selecione</option>${lista.map(o => html`<option key=${o}>${o}</option>`)}`;

  return html`
    <${PageHead} eyebrow="Orçamento" text="Com essas informações a gente chega na conversa sabendo o tamanho do projeto. Se tiver fotos, a planta ou uma simulação feita aqui no site, ela vai junto.">Conte o que <em>você precisa</em><//>
    <div className="wrap quote">
      <aside className="contacts">
        <div className="contact"><span>WhatsApp</span><strong>(27) 99898-6297</strong></div>
        <div className="contact"><span>E-mail</span><strong>jnsmarcenariavix@gmail.com</strong></div>
        <div className="contact"><span>Instagram</span><strong>@nuness.marcenaria</strong></div>
        <div className="contact"><span>Atendimento</span><strong>Grande Vitória, ES</strong></div>
      </aside>
      <form onSubmit=${enviar} noValidate>
        ${anexo && html`
          <div className="sim full">
            <img src=${anexo.img} alt="Simulação do móvel no ambiente" />
            <div><strong>Simulação anexada: ${anexo.piece.n.toLowerCase()} em ${anexo.fin.toLowerCase()}</strong><p>Ela vai junto com o pedido. <a href="#projete">Refazer a simulação</a></p></div>
          </div>`}
        <div className="f"><label htmlFor="nome">Nome</label><input ...${campo("nome")} autoComplete="name" placeholder="Seu nome" /></div>
        <div className="f"><label htmlFor="zap">WhatsApp</label><input ...${campo("zap")} inputMode="tel" autoComplete="tel" placeholder="(27) 9 0000-0000" /></div>
        <div className="f"><label htmlFor="cidade">Cidade</label><select ...${campo("cidade")}>${opcoes(["Vitória", "Vila Velha", "Serra", "Cariacica", "Viana", "Guarapari", "Outra"])}</select></div>
        <div className="f"><label htmlFor="bairro">Bairro <span className="hint">(opcional)</span></label><input ...${campo("bairro")} placeholder="Ex.: Jardim Camburi" /></div>
        <div className="f full"><span className="lbl" id="amb-lbl">Ambientes</span>
          <div className="rooms" role="group" aria-labelledby="amb-lbl">
            ${ROOMS.map((r, i) => html`<label key=${r} htmlFor=${"amb-" + i}><input type="checkbox" id=${"amb-" + i} checked=${amb.includes(r)} onChange=${e => setAmb(a => e.target.checked ? [...a, r] : a.filter(x => x !== r))} />${r}</label>`)}
          </div>
        </div>
        <div className="f full"><label htmlFor="medidas">Medidas aproximadas <span className="hint">(se souber)</span></label><input ...${campo("medidas")} placeholder="Ex.: parede de 2,40 m de largura por 2,60 m de altura" /></div>
        <div className="f"><label htmlFor="imovel">O imóvel é</label><select ...${campo("imovel")}>${opcoes(["Apartamento", "Casa", "Comercial"])}</select></div>
        <div className="f"><label htmlFor="prazo">Quando quer começar</label><select ...${campo("prazo")}>${opcoes(["O quanto antes", "Em até 3 meses", "Em 3 a 6 meses", "Só pesquisando"])}</select></div>
        <div className="f full"><label htmlFor="fotos">Fotos ou planta do ambiente <span className="hint">(opcional)</span></label><input id="fotos" type="file" accept="image/*,.pdf" multiple onChange=${e => setArquivos(e.target.files.length)} /></div>
        <div className="f full"><label htmlFor="obs">Conte mais <span className="hint">(cores, referências, o que não pode faltar)</span></label><textarea ...${campo("obs")} placeholder="Ex.: cozinha em L com torre quente e armário aéreo até o teto"></textarea></div>
        <input type="text" name="site" tabIndex="-1" autoComplete="off" aria-hidden="true" value=${isca} onChange=${e => setIsca(e.target.value)} style=${{ position: "absolute", left: "-9999px", width: "1px", height: "1px" }} />
        <div className="submit full">
          <button className="btn" type="submit" disabled=${planilha === "enviando"}>Enviar pedido de orçamento <span className="arrow">→</span></button>
          <button className="btn ghost" type="button" disabled=${planilha === "enviando"} onClick=${e => enviar(e, true)}>Enviar e falar no WhatsApp</button>
        </div>
        <p className="hint full" style=${{ marginTop: "-8px" }}>Os dois botões registram o seu pedido. O segundo também abre o WhatsApp da Nunes com a mensagem pronta.</p>
        ${erro && html`<p className="err full">${erro}</p>`}
        ${msg && html`
          <div className="result full" ref=${resultRef} role="status">
            <strong>${planilha === "salvo" ? "Pedido enviado" : planilha === "enviando" ? "Enviando o pedido…" : "Pedido montado"}</strong>
            ${avisoPlanilha && html`<p className="hint">${avisoPlanilha}</p>`}
            ${planilha === "prototipo" && html`<p><a href=${SITE_OFICIAL + "#orcamento"} target="_blank" rel="noopener">Abrir o site publicado</a></p>`}
            <div className="row">
              <a className=${"btn small" + (planilha === "salvo" ? "" : " ghost")} href=${linkWhats(msg)} target="_blank" rel="noopener">Continuar no WhatsApp</a>
              <button className="btn small ghost" type="button" onClick=${copiar}>${copiado}</button>
            </div>
            ${planilha === "salvo"
              ? html`<details><summary className="hint">Ver a mensagem</summary><pre ref=${msgRef}>${msg}</pre></details>`
              : html`<pre ref=${msgRef}>${msg}</pre>`}
          </div>`}
      </form>
    </div>`;
}

/* ---------- Nossa história ---------- */
function Historia() {
  const marcos = [
    [html`<${Fill}>ano<//>`, "Abertura da oficina", "Primeiras peças sob encomenda para clientes da região."],
    [html`<${Fill}>ano<//>`, "Primeiros ambientes planejados", "A marcenaria passa a desenhar ambientes completos, da cozinha ao quarto."],
    [html`<${Fill}>ano<//>`, "Portfólio no Instagram", "Os projetos entregues começam a ser publicados em @nuness.marcenaria."],
    ["Hoje", "Site próprio", "Orçamento e simulação do móvel no seu espaço direto pelo site."],
  ];
  const equipe = [["Fundador e projetista"], ["Marceneiro"], ["Montagem"]];
  return html`
    <${PageHead} eyebrow="Nossa história">Uma marcenaria que <em>desenha e fabrica</em><//>
    <div className="wrap story">
      <div className="text">
        <p>A Nunes Marcenaria começou em <${Fill}>ano<//>, quando <${Fill}>nome do fundador<//> decidiu transformar <${Fill}>a experiência de X anos com marcenaria<//> em uma oficina própria em <${Fill}>bairro/cidade<//>.</p>
        <p>Desde o começo, a ideia foi fazer tudo dentro de casa: o projeto, o corte e a montagem ficam com a mesma equipe, o que permite ajustar cada detalhe à parede, ao pé-direito e à rotina de quem vai usar o móvel.</p>
        <p>Hoje a marcenaria atende <${Fill}>cidades atendidas<//> com cozinhas, quartos, banheiros, closets e painéis, e já entregou <${Fill}>número aproximado<//> projetos.</p>
      </div>
      <div className="pic"><${Scene} opts=${{ piece: "estante", fin: 0, w: .58, h: .72 }} tone=${["#DED9D1", "#C8C1B6"]} /><span className="tag mono">foto da oficina ou da equipe</span></div>
    </div>
    <section className="section" style=${{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head"><div><${Eyebrow}>Linha do tempo<//><h2>Como chegamos até aqui</h2></div><p>Os marcos abaixo são um modelo para a Nunes preencher com as datas reais.</p></div>
        <ol className="timeline">${marcos.map(([a, t, p], i) => html`<li key=${i}><span className="yr">${a}</span><div><h3>${t}</h3><p>${p}</p></div></li>`)}</ol>
      </div>
    </section>
    <section className="section">
      <div className="wrap">
        <div className="sec-head"><div><${Eyebrow}>Quem faz<//><h2>A equipe</h2></div></div>
        <div className="team">${equipe.map(([papel]) => html`<div key=${papel} className="person"><div className="avatar mono">foto</div><h3><${Fill}>Nome<//></h3><p>${papel}</p></div>`)}</div>
      </div>
    </section>`;
}

/* ---------- App ---------- */
function App() {
  const page = useHashPage();
  const [anexo, setAnexo] = useState(null);
  const Pagina = { inicio: Inicio, projetos: Projetos, "como-trabalhamos": ComoTrabalhamos, projete: Projete, orcamento: Orcamento, historia: Historia }[page];
  return html`
    <div className="proto"><div className="wrap"><strong>Protótipo para validar com a Nunes:</strong> as fotos vêm do Instagram deles e os trechos em amarelo dependem de informações que eles ainda precisam passar.</div></div>
    <${Header} page=${page} />
    <main><${Pagina} key=${page} onAnexar=${setAnexo} anexo=${anexo} /></main>
    <${Footer} />`;
}

ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
