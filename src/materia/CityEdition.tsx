
import { useState, type CSSProperties } from "react";
import type { Cidade } from "../data/cidades";
import { editions, type CityBrief, type Service } from "./city-editions";
import "./city-editions.css";
import { cuts } from "./direction";
import { cityPrototypes } from "./editorial-prototypes";

const serviceOptions: Record<Service, { name: string; path: string; description: string }> = {
  site: { name:"Site institucional", path:"sites-institucionais", description:"Organize a apresentação da empresa, distribua os serviços em páginas próprias e deixe o contato fácil de encontrar." },
  landing: { name:"Landing page", path:"landing-pages", description:"Concentre a atenção em uma oferta e leve a visita até um pedido de informação." },
  ads: { name:"Google Ads", path:"anuncios", description:"Alinhe a promessa do anúncio, o endereço de chegada e a ação que vale medir." },
};

function Shot({ city }: { city: Cidade }) {
  const [story, showStory] = useState(false);
  const [stage, chooseStage] = useState(0);
  const previewId = "prototype-" + city.slug;
  const [category,title,action,...path] = cityPrototypes[city.slug];
  const [first,second,third,layout] = path;
  const stages = [first,second,third];
  const brief = editions[city.slug];
  const detail = cuts[city.slug][6] || brief.detail;
  const feedback = [
    brief.body,
    detail,
    "Próxima ação do exemplo: " + action.toLocaleLowerCase("pt-BR") + ".",
  ];
  return <figure className="city-film__shot city-prototype" data-prototype={city.slug} data-view={story ? "story" : "screen"} data-format={layout}>
    <div className="prototype-stage">
      <div className="prototype-meta"><span>Estudo de interface</span><span>01 / 01</span></div>
      <div className="prototype-view" key={String(story)}>
        <p className="prototype-kicker">{category}</p>
        <p className="prototype-title">{story ? "Da chegada à próxima ação." : title}</p>
        <ol className="prototype-stages">{stages.map((step,index) => <li key={step}>{story
          ? <button type="button" aria-controls={previewId} aria-pressed={index === stage} onClick={()=>chooseStage(index)}><span aria-hidden="true">0{index + 1}</span>{step}</button>
          : <><span aria-hidden="true">0{index + 1}</span>{step}</>}</li>)}</ol>
        {story
          ? <div className="prototype-controller">
              <div className="prototype-controller-output" id={previewId} role="status"><p className="prototype-feedback" key={stage}>{feedback[stage]}</p></div>
              <button type="button" onClick={()=>chooseStage((stage+1)%stages.length)}>{stage===stages.length-1?"Rever o percurso":"Avançar no percurso"} <span aria-hidden="true">→</span></button>
            </div>
          : <p className="prototype-action">{action} <span className="prototype-arrow" aria-hidden="true"/></p>}

      </div>
    </div>
    <figcaption><span>Exemplo fictício, sem envio de dados</span><button type="button" aria-pressed={story} onClick={()=>showStory(!story)}>Percurso da visita</button></figcaption>
  </figure>;
}

function Pitch({ brief }: {brief:CityBrief}) {
  return <div className="city-film__pitch"><p className="city-film__note">Leitura de projeto / {brief.label}</p><h2 id="city-story-title">{brief.narrative}</h2><p>{brief.detail}</p></div>;
}

function ServiceLinks({ brief }: {brief:CityBrief}) {
  const order: Service[]=[brief.service, ...(["site","landing","ads"] as const).filter(s=>s!==brief.service)];
  return <nav className="city-film__services" aria-label="Soluções para sua região">
    <ol>{order.map((key,index)=>{
      const {name,path}=serviceOptions[key]; return <li key={key}><a href={`/servicos/${path}`}><span aria-hidden="true">0{index+1}</span><strong>{name}</strong><svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13L13 3M4 3H13V12" fill="none" stroke="currentColor"/></svg></a></li>;
    })}</ol>
  </nav>;
}

/** Recife has its own scenario selector, visual path and editorial sequence. */
function RecifeScene({ brief }: {brief:CityBrief}) {
  const options=[
    { label:"Apresentar meu negócio", from:"Cheguei por indicação", to:"Quero entender o que fazem", tool:"site" },
    { label:"Lançar uma oferta", from:"Vi um anúncio", to:"Quero saber se é pra mim", tool:"landing" },
    { label:"Ajustar uma campanha", from:"Cliquei numa promessa", to:"Quero encontrar a oferta", tool:"ads" },
  ] as const;
  const [choice,setChoice]=useState(0);
  const selected=options[choice];
  const goal=serviceOptions[selected.tool];
  return <section className="city-film__chapter city-film__recife" aria-labelledby="city-story-title">
    <Pitch brief={brief}/>
    <div className="city-recife-route">
      <p className="city-film__note">Ensaio de navegação</p>
      <h3>De onde a visita vem?</h3>
      <div className="city-film__controls" aria-label="Escolher cenário da visita" role="group">
        {options.map(({label},index)=><button key={label} type="button" aria-pressed={index===choice} onClick={()=>setChoice(index)}>{label}</button>)}
      </div>
      <div className="city-recife-route__bridge" aria-live="polite">
        <div><small>01 / Entrada</small><b>{selected.from}</b></div>
        <svg viewBox="0 0 200 76" aria-hidden="true"><path d="M0 65H200M15 64Q62-49 100 64 145-49 185 64M25 45V73M175 45V73" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
        <div><small>02 / Destino</small><b>{selected.to}</b></div>
        <p>{goal.description}</p>
      </div>
    </div>
    <ServiceLinks brief={brief}/>
  </section>;
}

/** Santos opens a horizontally arranged portfolio storyboard; it is not a carousel of cities. */
function SantosScene({ brief }: {brief:CityBrief}) {
  const docks=[
    { name:"Trabalho", heading:"Dê à peça o tamanho que ela pede.", copy:"Escolha um trabalho que represente seu serviço e mostre o suficiente para o público reconhecer sua especialidade." },
    { name:"Processo", heading:"Mostre o que havia para resolver.", copy:"Explique o contexto, as decisões que mudaram o resultado e o que de fato foi entregue." },
    { name:"Contato", heading:"Deixe a próxima ação já no cais.", copy:"Uma pessoa que acabou de entender seu trabalho deve encontrar como pedir uma proposta sem voltar ao menu." },
  ];
  const [dock,selectDock]=useState(0);
  return <section className="city-film__chapter city-film__santos" aria-labelledby="city-story-title">
    <Pitch brief={brief}/>
    <div className="city-santos-deck">
      <div className="city-film__controls" aria-label="Etapas do portfólio" role="group">
        {docks.map(({name},i)=><button key={name} type="button" aria-pressed={dock===i} onClick={()=>selectDock(i)}><span aria-hidden="true">0{i+1}</span>{name}</button>)}
      </div>
      <div className="city-santos-deck__sheet" aria-live="polite">
        <span className="city-santos-deck__count" aria-hidden="true">0{dock+1}</span><h3>{docks[dock].heading}</h3><p>{docks[dock].copy}</p>
      </div>
    </div>
    <ServiceLinks brief={brief}/>
  </section>;
}

/** Manaus compares two entry routes side by side, rather than picking a single forced journey. */
function ManausScene({ brief }: {brief:CityBrief}) {
  return <section className="city-film__chapter city-film__manaus" aria-labelledby="city-story-title">
    <Pitch brief={brief}/>
    <div className="city-manaus-fork">
      <details open><summary>Entrei por indicação</summary><p>Mostre quem atende, quais problemas resolve e como funciona a conversa. Um site institucional pode organizar essas respostas.</p></details>
      <details><summary>Entrei por um anúncio</summary><p>Comece na oferta que levou a pessoa até lá. A página de campanha deve seguir a mesma promessa e mostrar a decisão seguinte.</p></details>
    </div>
    <ServiceLinks brief={brief}/>
  </section>;
}

function CityChapter({ city, brief }: {city:Cidade;brief:CityBrief}) {
  if(city.slug==="recife") return <RecifeScene brief={brief}/>;
  if(city.slug==="santos") return <SantosScene brief={brief}/>;
  if(city.slug==="manaus") return <ManausScene brief={brief}/>;
  const { name, description }=serviceOptions[brief.service];
  const [,,,order,question,title,copy]=cuts[city.slug];
  const scenes = {
    p:<Pitch key="p" brief={brief}/>,
    x:<details key="x" className="field-note"><summary>{question}</summary><div><small>Exemplo de projeto</small><h3>{title}</h3><p>{copy}</p></div></details>,
    r:<div key="r" className="city-film__recommend"><p className="city-film__note">Um formato para começar</p><h3>{name}</h3><p>{description}</p></div>,
    s:<ServiceLinks key="s" brief={brief}/>
  };
  return <section className="city-film__chapter city-film__chapter--studio" aria-labelledby="city-story-title">
    {order.split("").map(id=>scenes[id as keyof typeof scenes])}
  </section>;
}

export function CityEdition({city}:{city:Cidade}) {
  const brief=editions[city.slug];
  // An absent art brief is a development error, never a silent regional fallback.
  if(!brief) throw new Error(`City edition not authored: ${city.slug}`);
  const [wide,narrow,cut]=cuts[city.slug];
  const areas=(rows:string[])=>rows.map(row=>'"'+row.split("").join(" ")+'"').join(" ");
  const style={
    "--wide":areas(wide.split("/")), "--small":areas(narrow.split("")),
    "--tracks":wide.indexOf("/"),
    "--ce-bg":brief.colors[0],"--ce-glow":brief.colors[1],"--ce-accent":brief.colors[2],
    "--ce-shot-x":`${Math.round(35+brief.frame[0]/22)}%`,
  } as CSSProperties;
  return <article className="city-film exhibition" data-cut={cut} data-city={city.slug} data-layout={brief.layout} data-look={brief.look} data-lens={brief.lens} style={style}>
    <section className="city-film__opening" aria-labelledby="city-film-title">
      <div className="city-film__intro">
        <a href="/atendimento" className="city-film__back">‹ Cidades atendidas</a>
        <p className="city-film__note">{city.estado} · Atendimento online</p>
        <h1 id="city-film-title"><span>Criação de sites em</span> {city.nome}</h1>
      </div>
        <p className="city-film__logline">{brief.subtitle}</p>
      <div className="edition-brief">
        <p className="city-film__body">{brief.body}</p>
        <div className="city-film__actions"><a href="#contato">Pedir proposta <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13L13 3M4 3H13V12" fill="none" stroke="currentColor"/></svg></a><a href="#city-story-title">Explorar a página <span aria-hidden="true">↓</span></a></div>
      </div>
      <Shot city={city}/>
    </section>
    <CityChapter city={city} brief={brief}/>
    <aside className="city-film__close" aria-label="Próximo passo">
      <p>Qual caminho faz sentido para o seu negócio?</p>
      <a href="/diagnostico">Fazer o diagnóstico <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13L13 3M4 3H13V12" fill="none" stroke="currentColor"/></svg></a>
    </aside>
  </article>;
}
