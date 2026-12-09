import { useEffect, useRef, useState } from "react";
import { cases, services } from "./content";
const assets="/materia/";
const modes=[
  ["Fachada","Memorial"],["Produto","Fórmula"],["Intenção","Percurso"],["Descobrir","Guardar"],
];
export function ServiceScene({n}:{n:number}) {
  const [mode,setMode]=useState(0);
  return <div className={'showroom room-'+n} data-mode={mode}>
    <div className="scene-surface" aria-hidden="true">
      {n===0 && <><div className="facade"><img loading="lazy" src={assets+"s0.webp"} alt=""/><b>Vereda</b></div><div className="drawing"><span>Memorial</span><em>Casa<br/>Vereda</em><i/></div></>}
      {n===1 && <><img className="formula-product" loading="lazy" src={assets+"s1.webp"} alt=""/><div className="ingredient"><em>Sálvia</em><span>{mode?"Composição botânica":"Óleo corporal"}</span><i/></div></>}
      {n===2 && <><div className="signal-field"><i/><i/><i/><b/></div><div className="signal-type"><em>{mode?"Percurso":"Intenção"}</em><span>{mode?"Anúncio → Página → Contato":"Busca por assessoria de corrida"}</span></div></>}
      {n===3 && <><div className="coast"/><div className="phone-layer back"><img loading="lazy" src={assets+"m1.webp"} alt=""/></div><div className="phone-layer face"><img loading="lazy" src={assets+"m0.webp"} alt=""/></div></>}
    </div>
    <div className="scene-console" role="group" aria-label={'Demonstração de '+services[n][0]}>
      {modes[n].map((label,i)=><button key={label} aria-pressed={mode===i} onClick={()=>setMode(i)}>{label}</button>)}
    </div>
  </div>;
}
export function ServiceSpread({n,detail=false}:{n:number;detail?:boolean}){
  const s=services[n],Title=detail?"h1":"h3";
  return <article className={'spread spread-'+n} id={detail?undefined:'demo-'+s[1]}>
    <div className="spread-copy">
      {detail && <a href="/servicos" className="spread-back">← Serviços</a>}
      <small>{s[2]}</small><Title>{s[0]}</Title><p>{detail?s[4]:s[3]}</p>
      <a className="spread-link" href={detail?"#contato":"/servicos/"+s[1]}>{detail?s[9]:"Conhecer o serviço"} <span aria-hidden="true">↗︎</span></a>
    </div>
    <div className="spread-demo" style={{viewTransitionName:"service-"+s[1]}}><ServiceScene n={n}/><small>Demonstração conceitual · {["Vereda","Sálvia","Ritmo","Maré"][n]}</small></div>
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
    <video ref={ref} muted playsInline preload="none" poster={assets+(n?'show'+(n-1):'mare')+'.webp'} src={assets+file+'.mp4'} onPlay={()=>setPlay(true)} onPause={()=>setPlay(false)} aria-label={'Navegação no conceito '+cases[n][0]}/>
    <button type="button" onClick={()=>{const v=ref.current!;if(v.paused)void v.play().catch(()=>{});else v.pause()}} aria-label={(play?"Pausar":"Reproduzir")+" vídeo de "+cases[n][0]}>{play?"Ⅱ":"▷"}</button>
  </div>;
}
export function ProjectScene({n,detail=false}:{n:number;detail?:boolean}){
  const w=cases[n],Title=detail?'h1':'h3';
  return <article className={'project-scene campaign-'+n} style={{viewTransitionName:'work-'+w[1]}}>
    <div className="campaign-title"><small>{w[2]} · Estudo conceitual</small><Title>{w[0]}</Title><p>{w[3]}</p>
      <a href={detail?'/portfolio':'/portfolio/'+w[1]}>{detail?'← Projetos':'Abrir o case ↗︎'}</a></div>
    <ProjectFilm n={n}/>
  </article>
}
