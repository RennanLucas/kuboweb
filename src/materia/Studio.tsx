import { useRef, useState, useEffect } from "react";
import { services as S, cases as W, steps } from "./content";
import SEO from "../components/SEO";
import { faqs } from "../data/faqs";
import { cidades } from "../data/cidades";
import { questions, getRecommendation } from "./quiz";
import "./studio.css";
const m = "/materia/",
  wa = "https://wa.me/5511932197334";
const names: Record<string, string> = {
  "/": "Kubo Web — Estúdio de design e tecnologia",
  "/sobre": "Estúdio",
  "/servicos": "Serviços",
  "/portfolio": "Projetos",
  "/contato": "Contato",
  "/faq": "Dúvidas",
  "/diagnostico": "Diagnóstico",
  "/atendimento": "Atendimento",
  "/servicos/loja-virtual": "Loja virtual",
  "/manutencao": "Manutenção",
  "/guia/investimento-site-profissional": "Guia de investimento",
};
S.forEach((s) => (names["/servicos/" + s[1]] = s[0]));
W.forEach((s) => (names["/portfolio/" + s[1]] = s[0]));
cidades.forEach(
  (c) =>
    (names["/criacao-de-sites-" + c.slug] =
      "Criação de sites em " + c.nome + " · " + c.uf),
);
export const studioPath = (p: string) =>
  Boolean(names[p.replace(/\/$/, "") || "/"]);
const A = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    className="arrow"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
  >
    <path d="M4 20 20 4M4 4h16v16" />
  </svg>
);
function Logo() {
  return (
    <a href="/" className="logo" aria-label="Kubo Web, início">
      <svg width="52" height="36" viewBox="0 0 52 36" fill="currentColor">
        <path d="M0 2h11v32H0zM14 16 28 2h14L26 18l16 16H28L14 20zM37 16 51 2v14l-2 2 2 2v14L37 20z" />
      </svg>
    </a>
  );
}
function Header() {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <header>
        <Logo />
        <nav>
          <a href="/portfolio">Projetos</a>
          <a href="/servicos">Serviços</a>
          <a href="/sobre">Estúdio</a>
        </nav>
        <a className="start" href="#contato">
          <i />
          Iniciar projeto
          <A />
        </a>
        <button
          aria-label="Menu"
          aria-haspopup="dialog"
          onClick={() => ref.current?.showModal()}
        >
          <span>Menu</span>
          <b />
        </button>
      </header>
      <dialog ref={ref} aria-label="Navegação">
        <div>
          <Logo />
          <button onClick={() => ref.current?.close()}>Fechar ×</button>
        </div>
        <nav>
          {[
            ["Início", "/"],
            ["Projetos", "/portfolio"],
            ["Serviços", "/servicos"],
            ["Estúdio", "/sobre"],
            ["Diagnóstico", "/diagnostico"],
            ["Contato", "#contato"],
          ].map(([n, u]) => (
            <a key={u} href={u} onClick={() => ref.current?.close()}>
              {n}
              <A />
            </a>
          ))}
        </nav>
      </dialog>
    </>
  );
}
function Hero() {
  const [f, set] = useState(0);
  return (
    <section
      id="inicio"
      className="hero"
      onKeyDown={e => {
        if(e.key==="Escape") set(0)
        if(e.key==="ArrowRight") set(v=>(v+1)%(W.length+1))
        if(e.key==="ArrowLeft") set(v=>(v+W.length)%(W.length+1))
      }}
      onPointerMove={(e) => {
        if (
          e.pointerType === "mouse" &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          e.currentTarget.style.setProperty(
            "--dx",
            (e.clientX / innerWidth - 0.5) * 21 + "px",
          );
      }}
    >
      {f > 0 && <a key={f} className="reel" href={"/portfolio/"+W[f-1][1]} aria-label={"Ver projeto "+W[f-1][0]}>
        <img className="reelMobile" src={m+"mhc"[f-1]+"0.webp"} alt="" />
        <video muted playsInline autoPlay={!matchMedia("(prefers-reduced-motion: reduce)").matches}
          poster={m+(f===1?"s3":"p"+(f-2))+".webp"}
          src={m+(f===1?"mare":"case"+(f-2))+".mp4"} />
      </a>}
      <picture>
        <source media="(max-width:680px)" srcSet={m + "km.webp"} />
        <img src={m + "k.webp"} fetchPriority="high" alt="" />
      </picture>
      <h1 aria-label="Kubo Web">
        <span>Kubo</span>
        <span>
          Web<sup>™</sup>
        </span>
      </h1>
      <div className="base">
        <div>
          <small>
            <i />
            {f ? W[f-1][2] : "Estúdio digital independente"}
          </small>
          <p>
            {f ? <><strong>{W[f-1][0]}</strong><br/>{W[f-1][3]}</> : <>Sites, landing pages e aplicativos.<br/>Gestão de campanhas de mídia paga.</>}
          </p>
        </div>
        <a href={f ? "/portfolio/"+W[f-1][1] : "#projetos"}>
          <A />
          {f ? "Abrir projeto" : "Ver projetos"}
        </a>
        <div className="frames">
          <small aria-live="polite">0{f + 1} / 0{W.length+1}</small>
          {[-1, 1].map((d) => (
            <button
              key={d}
              onClick={() => set(v => (v+d+W.length+1)%(W.length+1))}
              aria-label={
                d === 1 ? "Próximo destaque" : "Destaque anterior"
              }
            >
              <A />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
function Manifest() {
  return (
    <section className="pad manifest" id="estudio">
      <small>
        <i />
        Praia Grande · SP
      </small>
      <div>
        <h2>
          Uma marca ganha forma <em>no uso.</em>
        </h2>
        <p>
          Na primeira tela, na escolha de um serviço, no gesto de salvar um
          lugar. Na Kubo Web, desenhamos esses momentos e escrevemos o código
          que os faz funcionar.
        </p>
        <a href="/sobre" className="under">
          Conheça o estúdio <A />
        </a>
      </div>
    </section>
  );
}
function Concept({ n }: { n: number }) {
  return (
    <div aria-hidden="true" className={"concept cn" + n}>
      <img loading="lazy" src={m + "s" + n + ".webp"} alt="" />
      {n === 3 ? (
        <div className="mini">
          <em>Maré</em>
          <strong>
            Praia do
            <br />
            Félix
          </strong>
          <span>Salvar percurso ＋</span>
        </div>
      ) : (
        <>
          <strong>{["Vereda", "Sálvia", "Ritmo."][n]}</strong>
          <small>
            {
              [
                "ARQUITETURA　/　CASA 01",
                "Conheça a fórmula　↗",
                "CORRIDA　/　 BUSCA + SOCIAL",
              ][n]
            }
          </small>
        </>
      )}
    </div>
  );
}
function Services() {
  return (
    <section className="pad services" id="servicos">
      <div className="line">
        <h2>Serviços</h2>
        <small>Estudos conceituais / 01—04</small>
      </div>
      <div className="gallery">
        {S.map(([name, slug, tag], n) => (
          <a href={"/servicos/" + slug} key={slug}>
            <Concept n={n} />
            <div className="cap">
              <small>0{n + 1}</small>
              <h3>{name}</h3>
              <A />
            </div>
            <p>{tag}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
function Devices({ n }: { n: number }) {
  return (
    <div className={"devices tone" + n} aria-hidden="true">
      {n === 0 ? (
        <>
          <img loading="lazy" className="wave" src={m + "s3.webp"} alt="" />
          <em>Maré</em>
        </>
      ) : (
        <div className="monitor">
          <img loading="lazy" src={m + "p" + (n - 1) + ".webp"} alt="" />
        </div>
      )}
      <div className="phone">
        <img loading="lazy" src={m + "mhc"[n] + "0.webp"} alt="" />
      </div>
    </div>
  );
}
function Projects() {
  return (
    <section id="projetos" className="pad projects">
      <div className="line">
        <h2>
          Projetos <em>selecionados</em>
        </h2>
        <small>Índice / 01—03</small>
      </div>
      <div className="gallery">
        {W.map(([name, slug, tag], n) => (
          <a href={"/portfolio/" + slug} key={slug}>
            <Devices n={n} />
            <div className="cap">
              <div>
                <h3>{name}</h3>
                <p>{tag}</p>
              </div>
              <small>{n ? "Projeto publicado" : "Conceito autoral"}</small>
              <A />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
function Criteria() {
  return (
    <section id="criterios" className="pad criteria">
      <small>
        <i />O que revisamos
      </small>
      <h2>
        De perto<span>.</span>
      </h2>
      {[
        ["Forma", "Cor, fotografia e tipografia com o conteúdo real da marca."],
        ["Resposta", "Carregamento, áreas de toque e navegação por teclado."],
        [
          "Percurso",
          "Do anúncio ao contato, testamos cada ação separadamente.",
        ],
      ].map(([n, p], i) => (
        <div key={n}>
          <small>0{i + 1}</small>
          <h3>{n}</h3>
          <p>{p}</p>
        </div>
      ))}
    </section>
  );
}
function Method() {
  const [i, set] = useState(0);
  return (
    <section className="pad method" id="processo">
      <div className="line">
        <h2>Como trabalhamos</h2>
        <small>Etapa 0{i + 1} / 05</small>
      </div>
      <div className="cols">
        <div>
          {steps.map(([n], j) => (
            <button key={n} aria-pressed={i === j} onClick={() => set(j)}>
              <small>0{j + 1}</small>
              {n}
              <A />
            </button>
          ))}
        </div>
        <aside aria-live="polite">
          <div key={i}>
            <h3>{steps[i][1]}</h3>
            <p>{steps[i][2]}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
function Contact({ topic }: { topic?: string }) {
  const [error, set] = useState(false);
  return (
    <footer id="contato" className="pad">
      <div className="cols">
        <div>
          <small>
            <i />
            Contato
          </small>
          <h2>
            Vamos
            <br />
            <em>conversar?</em>
          </h2>
          <a className="under" href={wa}>
            +55 11 93219-7334 <A />
          </a>
        </div>
        <form
          action={wa}
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget),
              note = String(data.get("brief")).trim(),
              s = data.get("topic");
            if (!note) {
              set(true);
              return;
            }
            window.open(
              wa +
                "?text=" +
                encodeURIComponent(
                  "Olá, Kubo! " +
                    (s ? "Tenho interesse em " + s + ". " : "") +
                    note,
                ),
              "_blank",
              "noopener,noreferrer",
            );
          }}
        >
          <label>
            O que você precisa?
            <select name="topic" defaultValue={topic || ""}>
              <option value="">Quero conversar sobre uma ideia</option>
              {S.map((s) => (
                <option key={s[1]}>{s[0]}</option>
              ))}
            </select>
          </label>
          <label>
            Sobre o projeto
            <textarea
              name="brief"
              required
              maxLength={750}
              onChange={() => set(false)}
              placeholder="Qual é o seu objetivo?"
            />
          </label>
          {error && <p role="alert">Descreva o projeto antes de continuar.</p>}
          <button className="btn">
            Abrir no WhatsApp <A />
          </button>
          <span>Você revisa a mensagem antes de enviar.</span>
        </form>
      </div>
      <div className="foot">
        <Logo />
        <a href="/diagnostico">Diagnóstico</a>
        <a href="/faq">Dúvidas</a>
        <a href="/atendimento">Atendimento</a>
        <a href="#topo">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}
function Service({ n }: { n: number }) {
  const s = S[n];
  return (
    <>
      <section className="pad intro">
        <a className="under" href="/servicos">
          ← Serviços
        </a>
        <h1>{s[0]}</h1>
        <div className="cols">
          <h2>{s[3]}</h2>
          <p>{s[4]}</p>
        </div>
        <a className="btn" href="#contato">
          {s[9]}
          <A />
        </a>
      </section>
      <section className="pad cols study">
        <Concept n={n} />
        <div>
          <small>Exemplo conceitual</small>
          <p>{s[5]}</p>
        </div>
      </section>
      <section className="pad delivery">
        <h2>O que está incluído</h2>
        {s.slice(6, 9).map((x, i) => (
          <div key={x}>
            <small>0{i + 1}</small>
            <h3>{x.split("|")[0]}</h3>
            <p>{x.split("|")[1]}</p>
          </div>
        ))}
        <a href="/portfolio" className="under">
          Ver portfólio <A />
        </a>
      </section>
    </>
  );
}
function Mare() {
  const [n, set] = useState(0),
    [saved, save] = useState<number[]>([]);
  return (
    <div className={"mare dest" + n}>
      <div>
        <em>Maré</em>
        <small>Roteiros salvos · {saved.length}</small>
      </div>
      <section>
        <small>UBATUBA　 /　 0{n + 1} DE 03</small>
        <h2>{["Praia do Félix", "Itamambuca", "Praia da Almada"][n]}</h2>
        <p>
          {
            [
              "Uma manhã entre pedras e mata.",
              "Um caminho pela areia até a barra do rio.",
              "Um passeio pelo litoral norte de Ubatuba.",
            ][n]
          }
        </p>
        <button
          aria-pressed={saved.includes(n)}
          onClick={() =>
            save(
              saved.includes(n) ? saved.filter((v) => v !== n) : [...saved, n],
            )
          }
        >
          {saved.includes(n) ? "Salvo ✓" : "Salvar percurso ＋"}
        </button>
        <button onClick={() => set((n + 1) % 3)}>Próximo →</button>
      </section>
    </div>
  );
}
function Case({ n }: { n: number }) {
  const w = W[n],
    next = W[(n + 1) % 3],
    poster = m + (n ? "p" + (n - 1) : "mare") + ".webp";
  return (
    <>
      <div className="pad intro">
        <a href="/portfolio" className="under">
          ← Projetos
        </a>
        <h1>{w[0]}</h1>
        <div className="line">
          <p>{w[2]}</p>
          <small>{n ? "Projeto publicado" : "Conceito autoral"}</small>
        </div>
      </div>
      <Devices n={n} />
      <article className="pad story">
        <h2>{w[3]}</h2>
        <div className="cols">
          <div>
            <small>Desafio</small>
            <p>{w[4]}</p>
          </div>
          <div>
            <small>Estratégia</small>
            <p>{w[5]}</p>
          </div>
        </div>
        <video
          controls
          muted
          playsInline
          preload="none"
          poster={poster}
          aria-label={"Demonstração silenciosa de " + w[0]}
          src={m + (n ? "case" + (n - 1) : "mare") + ".mp4"}
        />
        <div className="cols">
          <div>
            <small>Direção de arte</small>
            <p>{w[6]}</p>
          </div>
          <div>
            <small>Escopo</small>
            <p>{w[7]}</p>
            {w[8] && (
              <a className="under" href={w[8]} target="_blank" rel="noopener">
                Visitar site <A />
              </a>
            )}
          </div>
        </div>
        <div className={"detail tone" + n}>
          <div>
            <img loading="lazy" src={poster} alt={"Detalhe de " + w[0]} />
          </div>
          {[0, 1].map((i) => (
            <img
              key={i}
              src={m + "mhc"[n] + i + ".webp"}
              loading="lazy"
              alt={"Tela móvel " + (i + 1) + " de " + w[0]}
            />
          ))}
        </div>
        {!n && (
          <>
            <p>
              Experimente o protótipo. As escolhas duram até você sair desta
              página.
            </p>
            <Mare />
          </>
        )}
        <a className="line next" href={"/portfolio/" + next[1]}>
          <small>Próximo projeto</small>
          <h2>{next[0]} ↗</h2>
        </a>
      </article>
    </>
  );
}
function Quiz() {
  const [i, go] = useState(0),
    [answers, set] = useState<Record<string, string>>({});
  const q = questions[i],
    r = getRecommendation(answers);
  return (
    <section className="pad quiz">
      <small>
        Diagnóstico /{" "}
        {q ? i + 1 + " de " + questions.length : "Recomendação inicial"}
      </small>
      <div className="cols" aria-live="polite" key={i}>
        <div>
          <h1>{q ? q.question : r.title}</h1>
          {i > 0 && (
            <button className="under" onClick={() => go(i - 1)}>
              ← Voltar
            </button>
          )}
        </div>
        {q ? (
          <div>
            {q.options.map((o) => (
              <button
                key={o.value}
                className="option"
                onClick={() => {
                  set({ ...answers, [q.id]: o.value });
                  go(i + 1);
                }}
              >
                <strong>{o.label}</strong>
                <span>{o.detail}</span>
              </button>
            ))}
          </div>
        ) : (
          <div>
            <p>{r.description}</p>
            <p>{r.price}</p>
            {r.points.map((pt) => (
              <p key={pt}>— {pt}</p>
            ))}
            <a href={r.href} className="under">
              Conhecer o serviço ↗
            </a>
            <a
              className="btn"
              href={wa + "?text=" + encodeURIComponent(r.whatsapp)}
            >
              Falar no WhatsApp ↗
            </a>
            <button
              className="under"
              onClick={() => {
                go(0);
                set({});
              }}
            >
              Recomeçar
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
function Extra({ u }: { u: string }) {
  const [f, set] = useState(""),
    norm = (s: string) =>
      s
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim(),
    filtered = cidades.filter((c) =>
      norm(c.nome + " " + c.uf).includes(norm(f)),
    ),
    city = cidades.find((c) => "/criacao-de-sites-" + c.slug === u);
  const rows =
    u === "/manutencao"
      ? [
          [
            "Conteúdo",
            "Pequenas atualizações de textos e imagens nas páginas existentes.",
          ],
          [
            "Operação",
            "Revisamos problemas, atualizações e rotinas de backup conforme o ambiente.",
          ],
          [
            "Plano",
            "A partir de R$ 70 por mês. Páginas novas, integrações e redesenhos são orçados separadamente.",
          ],
        ]
      : u === "/servicos/loja-virtual"
        ? [
            [
              "Vitrine",
              "Organizamos categorias, variantes, busca e páginas de produto para o seu catálogo.",
            ],
            [
              "Compra",
              "Configuramos meios de pagamento, carrinho, cupons, estoque e frete conforme a plataforma.",
            ],
            [
              "Publicação",
              "Testamos o fluxo de pedidos e orientamos a equipe sobre cadastros, operação e integrações.",
            ],
          ]
        : [
            [
              "Landing page",
              "A partir de R$ 697 para campanhas com uma oferta central.",
            ],
            [
              "Site institucional",
              "A partir de R$ 1.497 para apresentar a empresa, os serviços e os caminhos de contato.",
            ],
            [
              "Loja virtual e Ads",
              "Sob orçamento. Na loja, avaliamos catálogo e logística. Em mídia, consideramos campanhas e volume de gestão.",
            ],
            [
              "Manutenção",
              "A partir de R$ 70 por mês, conforme o escopo das alterações.",
            ],
          ];
  return (
    <section className="pad extra intro">
      <small>Kubo Web / Estúdio digital</small>
      <h1>{names[u]}</h1>
      {u === "/atendimento" ? (
        <>
          <label>
            Encontre sua cidade
            <input
              type="search"
              placeholder="Cidade ou UF"
              value={f}
              onChange={(e) => set(e.target.value)}
            />
          </label>
          <div className="directory">
            {filtered.map((c) => (
              <a key={c.slug} href={"/criacao-de-sites-" + c.slug}>
                {c.nome} · {c.uf} ↗
              </a>
            ))}
            {!filtered.length && (
              <a href="#contato">Não encontrou? Converse com o estúdio ↗</a>
            )}
          </div>
        </>
      ) : (
        <>
          {city && (
            <div className="cols">
              <h2>Do briefing à entrega, online.</h2>
              <p>
                Atendemos empresas e profissionais de {city.nome}, {city.estado}
                , por reunião online e WhatsApp. Acompanhamos as aprovações, a
                revisão das telas e a publicação a distância.
              </p>
            </div>
          )}
          <div className="delivery">
            <h2 className="sr-only">Detalhes do serviço</h2>
            {rows.map(([t, d], i) => (
              <div key={t}>
                <small>0{i + 1}</small>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <a href="/diagnostico" className="under">
            Fazer o diagnóstico ↗
          </a>
          <a href="#contato" className="btn">
            Solicitar proposta ↗
          </a>
        </>
      )}
    </section>
  );
}
export default function Studio({ path }: { path: string }) {
  const u = path.replace(/\/$/, "") || "/",
    i = S.findIndex((s) => u === "/servicos/" + s[1]),
    j = W.findIndex((w) => u === "/portfolio/" + w[1]),
    home = u === "/";
  useEffect(() => {
    if (location.hash)
      requestAnimationFrame(() =>
        document.getElementById(location.hash.slice(1))?.scrollIntoView(),
      );
  }, [path]);
  if (
    u === "/portfolio/mare" &&
    new URLSearchParams(location.search).has("demo")
  )
    return (
      <div className="kw demo">
        <Mare />
      </div>
    );
  return (
    <div className={"kw " + (home ? "front" : "inside")} id="topo">
      <SEO
        title={names[u]}
        path={u}
        description={
          S[i]?.[4] ||
          W[j]?.[5] ||
          names[u] +
            " — Websites, landing pages, aplicativos e anúncios. Estúdio em Praia Grande, SP."
        }
      />
      <a href="#principal" className="skip">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="principal">
        {["/portfolio", "/servicos", "/contato"].includes(u) && (
          <h1 className="sr-only">{names[u]}</h1>
        )}
        {home ? (
          <>
            <Hero />
            <Manifest />
            <Projects />
            <Services />
            <Criteria />
            <Method />
          </>
        ) : i >= 0 ? (
          <Service n={i} />
        ) : j >= 0 ? (
          <Case n={j} />
        ) : u === "/portfolio" ? (
          <Projects />
        ) : u === "/servicos" ? (
          <>
            <Services />
            <div className="other pad">
              <a href="/servicos/loja-virtual">Loja virtual ↗</a>
              <a href="/manutencao">Manutenção ↗</a>
              <a href="/guia/investimento-site-profissional">
                Guia de investimento ↗
              </a>
            </div>
          </>
        ) : u === "/sobre" ? (
          <>
            <div className="intro pad">
              <small>Praia Grande · São Paulo</small>
              <h1>Kubo Web</h1>
              <div className="cols">
                <h2>Estúdio digital independente.</h2>
                <p>
                  Desenhamos e desenvolvemos sites e aplicativos para empresas e
                  profissionais. Começamos pela rotina de quem vai usar o
                  produto e acompanhamos o trabalho até a publicação.
                </p>
              </div>
            </div>
            <Criteria />
            <Method />
          </>
        ) : u === "/faq" ? (
          <div className="intro pad">
            <h1>Dúvidas</h1>
            {faqs.map((f) => (
              <details key={f.question}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        ) : u === "/diagnostico" ? (
          <Quiz />
        ) : u === "/contato" ? null : (
          <Extra u={u} />
        )}
      </main>
      <Contact topic={S[i]?.[0]} />
    </div>
  );
}
