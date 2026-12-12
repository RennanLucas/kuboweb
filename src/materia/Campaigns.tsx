import {SceneAtmosphere} from "./SceneAtmosphere";
import { useState } from "react";
import { cases, services } from "./content";
import { AdsDemo, AppDemo, demoCaptions, demoModes, LandingDemo, WebsiteDemo } from "./ServiceDemos";
import { CaseCampaignArt } from "./CaseCampaignArt";
const demos = [WebsiteDemo, LandingDemo, AdsDemo, AppDemo];

export function ServiceScene({n}: {n:number}) {
  const [mode, setMode] = useState(n===0?1:0);
  const Demo = demos[n];
  return (
    <div className={`showroom demo-room demo-${n}`} data-mode={mode}>
      <div className="scene-surface" aria-hidden="true"><div className="demo-coordinate">KW / 0{n+1} — 0{mode+1}</div><Demo mode={mode}/></div>
      <div className="demo-desk"><div className="demo-step-label"><span>INTERAÇÃO / 0{mode+1}</span><span>0{demoModes[n].length} ESTADOS</span></div>
      <div className="scene-console" role="group" aria-label={`Demonstração de ${services[n][0]}`}>
        {demoModes[n].map((label, index) => (
          <button type="button" key={label} aria-pressed={mode === index} onClick={() => setMode(index)}>
            {label}
          </button>
        ))}
      </div>
      <p className="demo-caption" role="status">{demoCaptions[n][mode]}</p>
      </div>
    </div>
  );
}

export function ServiceSpread({n,detail=false}:{n:number;detail?:boolean}){
  const s=services[n],Title=detail?"h1":"h3";
  return <article className={'spread spread-'+n} id={detail?undefined:'demo-'+s[1]} data-cine-service={detail?n:undefined}>
    {detail&&<div className="cine-service-shot" aria-hidden="true"><img src={`/materia/cinema/${["estudio","forma","nexo","atlas"][n]}.webp`} alt="" width="760" height="510" fetchPriority="high" decoding="async"/></div>}
    <SceneAtmosphere tone={n===1?'warm':n===3?'cool':'green'}/>
    <div className="spread-copy">
      {detail && <a href="/servicos" className="spread-back">← Serviços</a>}
      <small className="service-ordinal">0{n+1} / {s[2]}</small><Title>{s[0]}</Title><p>{detail?s[4]:s[3]}</p>
      <a className="spread-link" href={detail?"#contato":"/servicos/"+s[1]}>{detail?s[9]:"Conhecer o serviço"} <span aria-hidden="true">↗︎</span></a>
    </div>
    <div className="spread-demo" style={{viewTransitionName:"service-"+s[1]}}><ServiceScene n={n}/><small>Demonstração conceitual · {["Forma","Forma","Nexo · dados ilustrativos","Atlas"][n]}</small></div>
  </article>
}
export function ProjectScene({ n, detail = false }: { n: number; detail?: boolean }) {
  const work = cases[n];
  const Title = detail ? "h1" : "h3";

  return <article className={`project-scene project-exhibit project-exhibit-${n}`}>
    <div className="campaign-title">
      <small>0{n+1} / {work[2]} · Estudo conceitual</small>
      <Title>{work[0]}</Title>
      <p>{work[3]}</p>
      <a href={detail ? "/portfolio" : "/portfolio/"+work[1]}>{detail ? "← Projetos" : "Abrir o case ↗"}</a>
      {detail && <div><a className="case-interface-link" href="#telas-do-conceito">Ver a interface <span aria-hidden="true">↓</span></a><a className="try-demo" href={"/portfolio/"+work[1]+"?demo=1"}>Testar {work[0]} ↗</a></div>}
    </div>
    <div className="project-exhibit-stage case-campaign-stage">
      <CaseCampaignArt project={n} priority={detail}/>
    </div>
  </article>;
}
