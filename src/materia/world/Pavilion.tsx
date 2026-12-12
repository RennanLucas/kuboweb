import {lazy,Suspense,useState} from "react";
import "./pavilion.css";
const LightStudy=lazy(()=>import("./PavilionLight"));
const lenses=[
 {title:"Vista geral",copy:"Abertura frontal · pórticos em alumínio",x:50,y:50,scale:1},
 {title:"Estrutura",copy:"Aproximação · recortes e encontros da estrutura",x:65,y:48,scale:1.22},
 {title:"Reflexo",copy:"Plano baixo · basalto e iluminação rasante",x:49,y:85,scale:1.34},
] as const;

export function Pavilion(){
 const [live,setLive]=useState(false),[lens,setLens]=useState(0),[light,setLight]=useState(52);
 const take=lenses[lens];
 return <figure id="pavilhao" className="pavilion taste-bound" aria-label="Pavilhão 01, cena arquitetônica original">
   <div className="pavilion__image" style={{"--lens-x":take.x+"%","--lens-y":take.y+"%","--lens-scale":take.scale,"--light-pos":light+"%"} as React.CSSProperties}>
    <picture><source media="(max-width: 650px)" srcSet="/signature/pavilion-768.webp"/><img src="/signature/pavilion-1280.webp" srcSet="/signature/pavilion-1280.webp 1280w, /signature/pavilion-1600.webp 1600w" sizes="(max-width: 1000px) 95vw, 1080px" width="1600" height="900" alt="Perspectiva do Pavilhão Kubo: pórticos metálicos, piso escuro e luz verde refletida." fetchPriority="high" decoding="async"/></picture>
    {live&&<Suspense fallback={null}><LightStudy light={light} lens={take}/></Suspense>}
    <div className="pavilion__matte" aria-hidden="true"/><span className="pavilion__index" aria-hidden="true">KW / PAVILHÃO 01</span>
   </div>
   <figcaption>
    <div><strong>Matéria, luz e ritmo.</strong><p role="status">{take.copy}</p></div>
    <div className="pavilion__lenses" role="group" aria-label="Enquadramento do pavilhão">{lenses.map((t,i)=><button type="button" key={t.title} aria-pressed={lens===i} onClick={()=>setLens(i)}>{t.title}</button>)}</div>
    <button type="button" className="pavilion__light-button" aria-expanded={live} aria-controls="pavilion-light-panel" onClick={()=>setLive(!live)}>{live?"Fechar luz":"Explorar a luz"}</button>
   </figcaption>
   <div className="pavilion__light-panel" id="pavilion-light-panel" hidden={!live}><label htmlFor="pavilion-level">Posição da iluminação</label><input id="pavilion-level" type="range" min="0" max="100" value={light} onChange={e=>setLight(Number(e.currentTarget.value))}/></div>
 </figure>;
}
