import { CityEdition } from "./CityEdition";
import { FrameMotion } from "./FrameMotion";
import { CinemaIndex } from "./CinemaIndex";
import { WorldCase, WorldIndex } from "./world/Collection";
import { collection, collectionPath } from "./world/case-catalogue";
import { Worktable } from "./Worktable";
import { ServiceChapters } from "./ServiceChapters";
import { CommerceStage, CareTimeline } from "./CommerceStage";
import "./chapters.css";
import { CaseGallery } from "./CaseGallery";
import { CaseCampaignArt } from "./CaseCampaignArt";
import { ProjectDemo } from "./Projects";
import "./projects.css";
import { TasteMast } from "./TasteMast";
import { ConceptInterface } from "./ConceptInterface";
import { ServiceScene } from "./Campaigns";
import { TasteHome } from "./TasteHome";
import { Mark } from "./Mark";
import { useRef, useState, useEffect, useId } from "react";
import { services as S, cases as W } from "./content";
import SEO from "../components/SEO";
import { faqs } from "../data/faqs";
import { cidades } from "../data/cidades";
import { questions, getRecommendation } from "./quiz";
import "./studio.css";
import "./v5.css";
import "./aperture.css";
import "./mastercraft.css";
import "./forge.css";
import "./atelier.css";
import "./edition.css";
import "./editorial.css";
import "./final-refinement.css";
import "./signature-system.css";
import "./director-cut.css";
import "./portfolio-edition.css";
import "./cinematic-overhaul.css";
import "./cinema.css";
import "./exhibition.css";
import "./taste-editorial.css";
import "./taste-home.css";
import "./taste-interior.css";
import "./brief3-fixes.css";
const wa = "https://wa.me/5511932197334";
const contactTopics = [...S.map(s => s[0]), "Loja virtual", "Manutenção"];
const email = "contato.kuboweb@gmail.com";
const names: Record<string, string> = {
  "/": "Kubo Web — Sites, aplicativos e gestão de anúncios",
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
collection.forEach(item=>{names[collectionPath(item.slug)]=item.name+" — Estudo conceitual";});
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
      <Mark />
    </a>
  );
}
function Header() {
  const ref = useRef<HTMLDialogElement>(null);
  const [active, preview] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const menuNotes = ["Experiências digitais com identidade.", "Explore os estudos autorais do estúdio.", "Da estratégia ao produto digital.", "Conheça o nosso método e direção.", "Encontre uma solução para o seu negócio.", "Conte o que deseja construir."];
  const closeMenu = () => {
    const node = ref.current;
    if (!node || !node.open || closing.current) return;
    closing.current = true;
    if (
      !node.animate ||
      matchMedia("(prefers-reduced-motion:reduce)").matches
    ) {
      node.close();
      return;
    }
    node
      .animate([{ clipPath: "polygon(0 0,100% 0,100% 100%,0 100%)" }, { clipPath: "polygon(0 0,100% 0,100% 8%,0 0)" }], {
        duration: 270,
        easing: "ease-in-out",
      })
      .finished.then(() => node.close())
      .catch(() => node.close());
  };
  return (
    <>
      <header>
        <div className="studio-sign"><Logo /><img aria-hidden="true" alt="" src="/signature/word.svg" /></div>
        <nav aria-label="Navegação principal">
          <a href="/portfolio" aria-current={location.pathname.startsWith("/portfolio")?"page":undefined}>Projetos</a>
          <a href="/servicos" aria-current={location.pathname.startsWith("/servicos")?"page":undefined}>Serviços</a>
          <a href="/sobre" aria-current={location.pathname==="/sobre"?"page":undefined}>Estúdio</a>
        </nav>
        <a className="start" href="/contato">
          <i />
          Iniciar projeto
          <A />
        </a>
        <button
          aria-label="Menu"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          aria-controls="studio-menu"
          ref={menuButton}
          onClick={() => { const node=ref.current; if(node && !node.open){ closing.current=false; preview(0); node.showModal(); setMenuOpen(true); closeButton.current?.focus({ preventScroll: true }); } }}
        >
          <span>Menu</span>
          <b />
        </button>
      </header>
      <dialog id="studio-menu" className="atlas cinematic-menu" onCancel={e=>{e.preventDefault(); closeMenu()}} onClose={()=>{ closing.current=false; setMenuOpen(false); menuButton.current?.focus({preventScroll:true}); }} ref={ref} aria-label="Navegação">
        <div>
          <Logo />
          <button type="button" ref={closeButton} onClick={closeMenu}>Fechar ×</button>
        </div>
        <aside aria-hidden="true" className="menu-aperture">
          <div className="menu-concept" key={active}><div className="menu-scene-label">KUBO WEB / 0{active+1}</div><img alt="" src={"/materia/cinema/"+["estudio","forma","instrumento","serra","atlas","rios"][active]+".webp"}/><p>{menuNotes[active]}</p></div>
        </aside>
        <nav>
          {[
            ["Início", "/"],
            ["Projetos", "/portfolio"],
            ["Serviços", "/servicos"],
            ["Estúdio", "/sobre"],
            ["Diagnóstico", "/diagnostico"],
            ["Contato", "/contato"],
          ].map(([n, u], index) => (
            <a
              key={u}
              href={u}
              aria-current={location.pathname === u ? "page" : u !== "/" && location.pathname.startsWith(u + "/") ? "location" : undefined}
              onFocus={() => preview(index)}
              onMouseEnter={() => preview(index)}
              style={{ animationDelay: index * 45 + "ms" }}
              onClick={() => ref.current?.close()}
            >
              
              <small aria-hidden="true" className="menu-chapter">0{index+1}</small><span>{n}</span>
              <A />
            </a>
          ))}
        </nav>
        <a className="menu-contact" href={wa}>
          WhatsApp +55 11 93219-7334 ↗︎
        </a>
      </dialog>
    </>
  );
}
function Services() {
 const [active,select]=useState(0);
 const s=S[active];
 return <TasteMast label="Serviços do estúdio" title="O que você quer colocar no ar?" copy="Compare quatro caminhos, teste as demonstrações e veja qual solução faz mais sentido agora.">
   <div className="services-preview">
    <div className="services-preview__tabs" role="group" aria-label="Escolher especialidade" onKeyDown={e=>{
      if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;
      e.preventDefault();
      const n=e.key==="Home"?0:e.key==="End"?S.length-1:(active+(e.key==="ArrowRight"?1:-1)+S.length)%S.length;
      select(n);e.currentTarget.querySelectorAll("button")[n]?.focus();
    }}>{S.map((item,n)=><button type="button" key={item[1]} aria-pressed={active===n} onClick={()=>select(n)}>{item[0]}</button>)}</div>
    <div key={s[1]} className="services-preview__body">
      <div className="services-preview__copy"><p>{s[2]}</p><h2>{s[3]}</h2><p>{s[4]}</p><a className="taste-link" href={"/servicos/"+s[1]}>Explorar serviço <A/></a></div>
      <ServiceScene n={active}/>
    </div>
   </div>
 </TasteMast>;
}
function HomeProjects(){
 return <section id="projetos" className="taste-project-list" aria-label="Estudos de portfólio">{W.map((w,n)=><article key={w[1]} id={"case-"+w[1]} className={"taste-project-row taste-project-row-"+n}>
  <div className="taste-project-row__copy"><p>{w[2]}</p><h2>{w[0]}</h2><p>{w[4]}</p><a className="taste-link" href={"/portfolio/"+w[1]}>Explorar case <A/></a></div>
  <div className="taste-project-row__proof">{n===1?<CaseCampaignArt project={n}/>:<ConceptInterface project={n}/>}</div>
 </article>)}</section>;
}
const criteriaDetails = [
  { title:"Forma", label:"01 / Direção visual", description:"Partimos da identidade, da voz e das escolhas de cada marca." },
  { title:"Uso", label:"02 / Experiência", description:"Testamos a leitura, o toque e o teclado desde o primeiro protótipo." },
  { title:"Percurso", label:"03 / Estratégia", description:"Do anúncio ao contato, testamos cada ação separadamente." },
];
function Criteria() {
  const [active,setActive]=useState(0);
  const item=criteriaDetails[active];
  return <section id="criterios" className="pad craft-criteria new-craft">
    <div className="craft-intro"><small><i/> Estúdio Kubo Web</small><h2>O detalhe <em>é o todo.</em></h2><p>Três princípios que orientam cada decisão, da primeira impressão ao uso real.</p></div>
    <div className="craft-grid">
      <div className="craft-nav" role="group" aria-label="Princípios do estúdio">{criteriaDetails.map((entry,i)=><button key={entry.title} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}><small>0{i+1}</small><span>{entry.title}</span><A/></button>)}</div>
      <div className="craft-feature"><div className="craft-interface" key={active}><ConceptInterface project={active}/></div><div className="craft-caption" role="status" aria-atomic="true"><span className="craft-label">{item.label}</span><p>{item.description}</p></div></div>
    </div>
  </section>;
}
function BriefForm({topic}:{topic?:string}) {
  const errorId = useId();
  const [error, set] = useState(false);
  const [prepared, prepare] = useState<string | null>(null);
  return (<form
          data-studio-brief
          action={wa}
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget),
              note = String(data.get("brief")).trim(),
              s = data.get("topic");
            if (!note) {
              set(true);
              e.currentTarget.querySelector("textarea")?.focus();
              return;
            }
            const destination = wa + "?text=" + encodeURIComponent(
              "Olá, Kubo! " + (s ? "Tenho interesse em " + s + ". " : "") + note,
            );
            prepare(destination);
            try { window._kw?.("whatsapp_click", "briefing_whatsapp"); } catch { /* Tracking must not interrupt contact. */ }
            window.open(destination, "_blank", "noopener,noreferrer");
          }}
        >
          <label>
            O que você precisa?
            <select onChange={() => prepare(null)} name="topic" defaultValue={topic || ""}>
              <option value="">Quero conversar sobre uma ideia</option>
              {contactTopics.map((topic) => (
                <option key={topic}>{topic}</option>
              ))}
            </select>
          </label>
          <label>
            Sobre o projeto
            <textarea
              name="brief"
              aria-invalid={error || undefined}
              aria-describedby={error ? errorId : undefined}
              required
              maxLength={750}
              onChange={() => {
                set(false);
                prepare(null);
              }}
              placeholder="Qual é o seu objetivo?"
            />
          </label>
          {error && <p id={errorId} role="alert">Descreva o projeto antes de continuar.</p>}
          <button type="submit" className="btn">
            Abrir no WhatsApp <A />
          </button>
          <span>Você revisa a mensagem antes de enviar.</span>
          {prepared && (
            <p role="status">
              Mensagem preparada. Confirme o envio no WhatsApp. Se a janela não abrir, <a href={prepared} target="_blank" rel="noopener noreferrer">continue por este link</a>.
            </p>
          )}
        </form>);
}
function Contact({ topic,compact=false }: { topic?: string; compact?:boolean }) {
  const prompt = topic === "Loja virtual" ? ["Vamos planejar","a sua loja."] : topic === "Manutenção" ? ["Vamos cuidar","do seu site."] : ["Conte a ideia.","A gente dá forma."];
  return (
    <footer id={compact?"rodape":"contato"} className={"pad "+(compact?"footer-compact":"")}>
      {!compact && <div className="cols">
        <div><small><i/>Contato</small><h2>{prompt[0]}<br/><em>{prompt[1]}</em></h2><a className="under" href={wa}>+55 11 93219-7334 <A/></a><a className="contact-email" href={"mailto:"+email}>{email} <A/></a></div>
        <BriefForm topic={topic}/>
      </div>}
      <div className="closing-cut">

        <div className="closing-cut__line"><span>KUBO WEB / BRASIL</span><span>ESTÚDIO DIGITAL / PRAIA GRANDE</span></div>
        <div className="closing-cut__mark" aria-hidden="true"><Mark /><img src="/signature/word.svg" alt="" /></div>
        <div className="closing-cut__tail"><span>Direção de arte · Engenharia digital</span><a href="#topo">Voltar ao topo <span aria-hidden="true">↑</span></a></div>
      </div>
      <nav aria-label="Navegação do rodapé" className="credits-index">
        <Logo />
        <div><h2>Explore o estúdio</h2><ul><li><a href="/portfolio">Projetos</a></li><li><a href="/servicos">Serviços</a></li><li><a href="/sobre">Estúdio</a></li></ul></div>
        <div><h2>Planeje seu projeto</h2><ul><li><a href="/diagnostico">Diagnóstico</a></li><li><a href="/faq">Dúvidas</a></li><li><a href="/atendimento">Atendimento</a></li><li><a href="/contato">Contato</a></li></ul></div>
      </nav>
      <div className="footer-colophon"><span>© {new Date().getFullYear()} Kubo Web</span><span>Praia Grande / SP · Brasil</span><a href="https://www.instagram.com/kuboweb_oficial" target="_blank" rel="noopener noreferrer">Instagram ↗</a></div>
    </footer>
  );
}
function MastPlate({src,alt,caption,width,height}:{src:string;alt:string;caption:string;width:number;height:number}) {
 return <figure className="kw-plate"><img src={src} alt={alt} width={width} height={height} fetchPriority="high" decoding="async"/><figcaption>{caption}</figcaption></figure>;
}
function ContactIntro() {
 return <>
  <TasteMast id="contact-heading" label="Contato" title="Conte o que você quer resolver." copy="O formulário prepara uma mensagem. Você revisa o texto antes de enviar pelo WhatsApp." tone="ink">
   <MastPlate src="/signature/pavilion-768.webp" alt="Perspectiva do Pavilhão Kubo: pórticos metálicos, piso escuro e luz verde refletida." caption="Pavilhão 01 — cena arquitetônica original da Kubo" width={768} height={432}/>
  </TasteMast>
  <section id="contato" className="taste-contact-layout" aria-label="Canais e formulário de contato">
   <div><h2>Fale direto com o estúdio.</h2><p>Não precisa chegar com tudo definido. Uma ideia, uma dúvida ou um site pra melhorar já é um começo.</p><div className="contact-direct"><a href={wa}>Conversar no WhatsApp <A/></a><a href={"mailto:"+email}>{email} <A/></a></div><a className="taste-link" href="/diagnostico">Ainda em dúvida? Faça o diagnóstico <A/></a></div>
   <div className="contact-form-panel"><div className="form-panel-head"><span>BRIEFING</span><span>Rascunho antes do envio</span></div><BriefForm/></div>
  </section>
 </>;
}
function Service({ n }: { n: number }) {
  const s = S[n];
  return (
    <>
      <TasteMast label={"Serviços / "+s[0]} title={s[3]} copy={s[4]} tone={n===1?"warm":n===3?"blue":"green"} actions={<><a href="/servicos">Todos os serviços</a><a href="#contato">{s[9]} <A/></a></>}>
        <div className="taste-service-demo"><ServiceScene n={n}/></div>
      </TasteMast>
      <section className="pad cols service-context">
        <h2>{["Veja a navegação em prática.","Veja como a oferta ganha uma página.","Da busca à página de destino.","Da tarefa à interface."][n]}</h2>
        <div>
          <p>{s[5]}</p>
          {n !== 2 && <a className="under" href={"/portfolio/" + ["forma", "forma", "", "atlas"][n]}>
            Explorar o case <A />
          </a>}
        </div>
      </section>
      <ServiceChapters n={n} scope={s.slice(6,9)} />
      <section className="service-next pad">
        <div><small>PRÓXIMO PASSO / PROJETO</small><h2>{["O seu site começa pelo conteúdo.","A sua campanha começa pela oferta.","O seu anúncio precisa de um destino.","O seu app começa pela tarefa."][n]}</h2><p>{["Traga as páginas que já tem ou as perguntas que a sua equipe responde toda semana.","Conte o que está vendendo, para quem e qual ação a página precisa gerar.","Diga o que as pessoas procuram, onde elas chegam e como você mede um contato.","Mostre a tarefa que toma tempo hoje. A gente desenha o primeiro fluxo antes de construir." ][n]}</p><a className="under" href="#contato">{s[9]} <A/></a></div>
        <nav aria-label="Outros serviços"><small>Explore também</small>{S.filter((_,index)=>index!==n).map(item=><a key={item[1]} href={"/servicos/"+item[1]}>{item[0]} <A/></a>)}</nav>
      </section>
    </>
  );
}
function Case({ n }: { n: number }) {
  const w = W[n];
  return (
    <>
      <TasteMast label={w[2]+" / Estudo conceitual"} title={w[0]} copy={w[3]} tone={n===1?"warm":n===2?"blue":"green"} actions={<><a href="/portfolio">Todos os projetos</a><a href={"#case-live-"+w[1]}>Testar a demonstração <A/></a></>}>
       {n===1?<CaseCampaignArt project={n} priority/>:<ConceptInterface project={n}/>}
      </TasteMast>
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
        <CaseGallery project={n} />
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
        <div id={"case-live-"+w[1]} className="prototype-heading"><small>EXPERIÊNCIA INTERATIVA / ESTUDO AUTORAL</small><h2>Experimente <em>o conceito.</em></h2><a className="under" href={"/portfolio/"+w[1]+"?demo=1"} target="_blank" rel="noopener noreferrer">Abrir demonstração em outra aba <A/></a></div>
        <div className="case-interactive"><ProjectDemo project={n}/></div>
        <a
          className="line next"
          href={"/portfolio/" + W[(n + 1) % W.length][1]}
        >
          <small>Próximo projeto</small>
          <h2>{W[(n + 1) % W.length][0]} ↗︎</h2>
        </a>
      </article>
    </>
  );
}
function Quiz() {
  const [i, go] = useState(0),
    [answers, set] = useState<Record<string, string>>({});
  const prompt = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (moved.current) prompt.current?.focus({ preventScroll: true });
  }, [i]);
  const changeStep = (next: number) => {
    moved.current = true;
    go(next);
  };
  const q = questions[i],
    r = getRecommendation(answers);
  return (
    <section className="pad quiz taste-quiz">
      <small>
        Diagnóstico /{" "}
        {q ? i + 1 + " de " + questions.length : "Recomendação inicial"}
      </small>
      <div className="quiz-chapters" aria-hidden="true">{questions.map((step,index)=><span key={step.id} data-step={index<i?"done":index===i?"active":"next"}><b>0{index+1}</b>{step.label}</span>)}</div>
      <progress className="quiz-progress" aria-label="Progresso do diagnóstico" max={questions.length} value={i}/><div className="cols quiz-stage" aria-live="polite" key={i}>
        <div>
          <h1 tabIndex={-1} ref={prompt}>{q ? q.question : r.title}</h1>
          <p className="quiz-help">{q ? "Escolha a opção que melhor descreve o seu momento. Você pode voltar e ajustar as respostas." : "Uma direção inicial, não uma proposta fechada. Vamos conversar sobre seu contexto."}</p>
          {i > 0 && (
            <button className="under" onClick={() => changeStep(i - 1)}>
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
                aria-pressed={answers[q.id] === o.value}
                onClick={() => {
                  set({ ...answers, [q.id]: o.value });
                  changeStep(i + 1);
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
              Conhecer o serviço ↗︎
            </a>
            <a
              className="btn"
              href={wa + "?text=" + encodeURIComponent(r.whatsapp)}
            >
              Falar no WhatsApp ↗︎
            </a>
            <button
              className="under"
              onClick={() => {
                changeStep(0);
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
  if (city) return <CityEdition city={city}/>;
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
  const cover = u === "/atendimento" ? ["Atendimento online","Onde a Kubo atende.","Encontre sua cidade e veja um exemplo de projeto para aquela edição."]
    : u === "/manutencao" ? ["Continuidade","Seu site depois de publicado.","Atualizações, conteúdo e suporte para o site continuar funcionando."]
    : u === "/servicos/loja-virtual" ? ["Comércio digital","Do catálogo ao primeiro pedido.","Teste a vitrine demonstrativa e veja como pagamento, estoque e frete entram no projeto."]
    : ["Guia de investimento","Quanto custa colocar um site no ar?","Compare valores iniciais e veja o que muda de um formato para outro."];
  return (
    <><TasteMast label={cover[0]} title={cover[1]} copy={cover[2]} tone={u==="/servicos/loja-virtual"?"warm":"green"}/>
    <section className={"pad extra intro taste-extra "+(u==="/atendimento"?"directory-edition":u==="/manutencao"?"care-edition":u==="/servicos/loja-virtual"?"shop-edition":"guide-edition")}>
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
          <p className="directory-count" role="status">{filtered.length} {filtered.length === 1 ? "cidade encontrada" : "cidades encontradas"}</p>
          <div className="region-index">
            {Array.from(new Set(filtered.map(city => city.regiao))).map(region => (
              <section key={region}><h2>{region}</h2><div className="directory">
                {filtered.filter(city => city.regiao === region).map(city => (
                  <a key={city.slug} href={"/criacao-de-sites-" + city.slug}>{city.nome}<span>{city.uf} <A /></span></a>
                ))}
              </div></section>
            ))}
            {!filtered.length && <div className="directory-empty"><h2>Não encontrou sua cidade?</h2><p>Atendemos online em todo o Brasil. Conte onde você está e o que precisa.</p><button type="button" onClick={()=>set("")} className="under">Limpar busca</button><a className="under" href="#contato">Converse com o estúdio <A/></a></div>}
          </div>
        </>
      ) : (
        <>
          {u==="/servicos/loja-virtual" && <CommerceStage />}
          {u==="/manutencao" ? <CareTimeline items={rows}/> : <div className="delivery">
            <h2 className="sr-only">Detalhes do serviço</h2>
            {rows.map(([t, d], i) => (
              <div key={t}>
                <small>0{i + 1}</small>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>}
          <a href="/diagnostico" className="under">
            Fazer o diagnóstico ↗︎
          </a>
          <a href="#contato" className="btn">
            Solicitar proposta ↗︎
          </a>
        </>
      )}
    </section></>
  );
}
export default function Studio({ path }: { path: string }) {
  const u = path.replace(/\/$/, "") || "/",
    i = S.findIndex((s) => u === "/servicos/" + s[1]),
    j = W.findIndex((w) => u === "/portfolio/" + w[1]),
    world = collection.findIndex(item=>u===collectionPath(item.slug)),
    home = u === "/";
  useEffect(() => {
    const clean = new AbortController();
    if (location.hash)
      requestAnimationFrame(() =>
        document.getElementById(location.hash.slice(1))?.scrollIntoView(),
      );

    const opts = { signal: clean.signal };
    const fine = matchMedia(
      "(pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    if (fine.matches) {
      document
        .querySelectorAll<HTMLElement>(".campaign-title a")
        .forEach((el) => {
          el.addEventListener(
            "pointermove",
            (e) => {
              const b = el.getBoundingClientRect();
              el.style.setProperty("--mx", e.clientX - b.left + "px");
              el.style.setProperty("--my", e.clientY - b.top + "px");
            },
            opts,
          );
        });
    }
    return () => clean.abort();
  }, [path]);
  if (j >= 0 && new URLSearchParams(location.search).has("demo"))
    return (
      <div className="kw demo"><SEO title={W[j][0] + " — Demonstração"} description="Protótipo conceitual da Kubo Web." path={u} noindex/><a className="demo-return" href={u}>← Voltar ao case {W[j][0]}</a><main className="case-interactive"><h1 className="sr-only">{W[j][0]} — Estudo conceitual</h1><ProjectDemo project={j}/></main></div>
    );
  return (
    <div className={"kw " + (home ? "front taste-front" : "inside taste-inner")} id="topo">
      <SEO
        title={names[u]}
        path={u}
        description={
          (home
            ? "Sites premium, landing pages, gestão de anúncios e aplicativos. Estúdio digital em Praia Grande, SP, com atendimento em todo o Brasil."
            : "") ||
          collection[world]?.brief ||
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
      <div className="kw-controls"><CinemaIndex route={u}/><FrameMotion route={u}/></div>
      <main id="principal" tabIndex={-1}>
        
        {home ? (
          <TasteHome />
        ) : i >= 0 ? (
          <Service n={i} />
        ) : world >= 0 ? (
          <WorldCase index={world}/>
        ) : j >= 0 ? (
          <Case n={j} />
        ) : u === "/portfolio" ? (
          <><TasteMast label="Portfólio / Estudos autorais" title="Da arquitetura à interface." copy="Sete marcas conceituais para explorar. Cada projeto resolve um problema diferente e tem um protótipo independente." tone="ink">
            <MastPlate src="/portfolio-stills/casa-vereda-v2.webp" alt="Abertura do site conceitual Casa Vereda" caption="Casa Vereda — estudo conceitual · 01 / 07" width={1080} height={720}/>
            <nav aria-label="Coleção de sete projetos" className="world-directory">
             {collection.map((item,n)=><a key={item.slug} href={"#case-"+item.slug}><span>{String(n+1).padStart(2,"0")}</span><strong>{item.name}</strong><A/></a>)}
            </nav>
          </TasteMast><WorldIndex/>
          <section className="world-archive" aria-labelledby="world-archive-title"><h2 id="world-archive-title">Laboratório anterior</h2><p>Os estudos Nexo, Forma e Atlas continuam disponíveis.</p>
           <nav aria-label="Índice dos projetos" className="taste-project-index" id="laboratorio-portfolio">
            {W.map(([name,slug,discipline],n)=><a key={slug} href={"#case-"+slug}><span>0{n+1}</span><div><strong>{name}</strong><small>{discipline}</small></div><A/></a>)}
           </nav>
          </section><HomeProjects/></>
        ) : u === "/servicos" ? (
          <>
            <Services/>
            <div className="other pad extended-services">
              <div><small>OUTRAS SOLUÇÕES</small><h2>Além da <em>primeira entrega.</em></h2></div><nav aria-label="Outras soluções"><a href="/servicos/loja-virtual"><span>01</span><strong>Comércio digital</strong><A/></a><a href="/manutencao"><span>02</span><strong>Manutenção e evolução</strong><A/></a><a href="/guia/investimento-site-profissional"><span>03</span><strong>Planejamento do investimento</strong><A/></a></nav>
            </div>
          </>
        ) : u === "/sobre" ? (
          <>
            <TasteMast label="Praia Grande / São Paulo" title="Um estúdio, da primeira ideia ao site no ar." copy="Direção de arte, desenvolvimento e mídia no mesmo time. Você conversa com quem vai fazer o projeto." tone="ink" actions={<a href="#contato">Conversar com o estúdio <A/></a>}/>
            <div className="intro pad taste-about-intro">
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
            <Worktable />
          </>
        ) : u === "/faq" ? (
          <><TasteMast label="Perguntas frequentes" title="O que saber antes de começar." copy="Respostas sobre escopo, prazos, custos e como a publicação funciona."/><div className="intro pad taste-faq-interior">
            {faqs.map((f) => (
              <details key={f.question}>
                <summary><span>{f.question}</span><span aria-hidden="true" className="faq-mark">+</span></summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div></>
        ) : u === "/diagnostico" ? (
          <Quiz />
        ) : u === "/contato" ? <ContactIntro /> : (
          <Extra u={u} />
        )}
      </main>
      <Contact compact={u==="/contato"} topic={S[i]?.[0] || (u === "/servicos/loja-virtual" ? "Loja virtual" : u === "/manutencao" ? "Manutenção" : undefined)} />
    </div>
  );
}
