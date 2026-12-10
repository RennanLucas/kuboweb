import { useEffect, useRef, useState } from "react";
import { cases, services } from "./content";
import { AdsDemo, AppDemo, demoCaptions, demoModes, LandingDemo, WebsiteDemo } from "./ServiceDemos";
const assets="/materia/";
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
  return <article className={'spread spread-'+n} id={detail?undefined:'demo-'+s[1]}>
    <div className="spread-copy">
      {detail && <a href="/servicos" className="spread-back">← Serviços</a>}
      <small className="service-ordinal">0{n+1} / {s[2]}</small><Title>{s[0]}</Title><p>{detail?s[4]:s[3]}</p>
      <a className="spread-link" href={detail?"#contato":"/servicos/"+s[1]}>{detail?s[9]:"Conhecer o serviço"} <span aria-hidden="true">↗︎</span></a>
    </div>
    <div className="spread-demo" style={{viewTransitionName:"service-"+s[1]}}><ServiceScene n={n}/><small>Demonstração conceitual · {["Vereda","Luma","Mapa de aquisição","Rotina"][n]}</small></div>
  </article>
}
export function ProjectFilm({n}:{n:number}){
  const ref=useRef<HTMLVideoElement>(null);
  const [play,setPlay]=useState(false);
  const file=n?'tour'+(n-1):'mare';
  useEffect(()=>{
    const v=ref.current!;
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    let viewed=false;
    if (typeof IntersectionObserver === "undefined") return;
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting){v.pause();return}
      if(!viewed && !motion.matches && !(navigator as Navigator & {connection?:{saveData:boolean}}).connection?.saveData){
        viewed=true;void v.play().catch(()=>{});
      }
    },{threshold:.4});
    const reduce=()=>{if(motion.matches)v.pause()};
    motion.addEventListener('change',reduce);observer.observe(v);
    return ()=>{observer.disconnect();motion.removeEventListener('change',reduce);v.pause()};
  },[]);
  return <div className={'project-film film-'+n}>
    <video ref={ref} muted playsInline preload="none" poster={assets+(n?'show'+(n-1):'mare')+'.webp'} src={assets+file+'.mp4'} onPlay={()=>setPlay(true)} onPause={()=>setPlay(false)} onEnded={()=>setPlay(false)} aria-label={'Navegação no conceito '+cases[n][0]}/>
    <button type="button" onClick={()=>{const v=ref.current!;if(v.paused)void v.play().catch(()=>{});else v.pause()}} aria-label={(play?"Pausar":"Reproduzir")+" vídeo de "+cases[n][0]}>{play?"Ⅱ":"▷"}</button>
  </div>;
}
export function ProjectScene({n,detail=false}:{n:number;detail?:boolean}){
  const w=cases[n],Title=detail?'h1':'h3';
  return <article className={'project-scene campaign-'+n} style={{viewTransitionName:'work-'+w[1]}}>
    <div className="campaign-title"><small>0{n+1} / {w[2]} · Estudo conceitual</small><Title>{w[0]}</Title><p>{w[3]}</p>
      <a href={detail?'/portfolio':'/portfolio/'+w[1]}>{detail?'← Projetos':'Abrir o case ↗︎'}</a></div>
    <div className="campaign-media"><div className="film-folio" aria-hidden="true"><span>KW / CASE 0{n+1}</span><span>ESTUDO AUTORAL</span></div>
      <ProjectFilm n={n}/>
      {!detail && <a className="campaign-film-link" href={"/portfolio/" + w[1]} aria-label={"Abrir o case " + w[0]}><span aria-hidden="true">↗</span></a>}
      <img className="campaign-phone" loading="lazy" src={assets+"mvb"[n]+"1.webp"} alt={`Vista mobile do conceito ${w[0]}`}/>
    </div>
  </article>
}
