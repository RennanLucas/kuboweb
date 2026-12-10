import { useEffect, useRef, useState } from "react";
const scenes=[
 {name:"Vereda",slug:"vereda",type:"Arquitetura / Website",line:"A arquitetura encontra a experiência digital.",image:"/materia/show0.webp",mobile:"/materia/v1.webp",tone:"architecture"},
 {name:"Maré",slug:"mare",type:"Turismo / Aplicativo",line:"O litoral em uma experiência de descoberta.",image:"/materia/mare.webp",mobile:"/materia/m1.webp",tone:"coast"},
 {name:"Sálvia",slug:"salvia",type:"Cosméticos / Landing page",line:"Uma identidade que transforma a apresentação do produto.",image:"/materia/show1.webp",mobile:"/materia/b1.webp",tone:"botanical"},
];
export function Aperture(){
 const [active,setActive]=useState(0);
 const scene=scenes[active];
 const stage=useRef<HTMLDivElement>(null);
 useEffect(()=>{const el=stage.current; if(!el||!matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches)return; let frame=0;const move=(e:PointerEvent)=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const b=el.getBoundingClientRect();el.style.setProperty("--camera-x",((e.clientX-b.left)/b.width-.5)*9+"px");el.style.setProperty("--camera-y",((e.clientY-b.top)/b.height-.5)*7+"px")})};const reset=()=>{cancelAnimationFrame(frame);el.style.setProperty("--camera-x","0px");el.style.setProperty("--camera-y","0px")};el.addEventListener("pointermove",move);el.addEventListener("pointerleave",reset);return()=>{reset();el.removeEventListener("pointermove",move);el.removeEventListener("pointerleave",reset)}},[active]);
 return <section className="opening-film" id="inicio" aria-labelledby="aperture-title">
  <div className="opening-grid">
   <div className="opening-copy">
    <div className="opening-kicker"><span className="opening-dot"/> ESTÚDIO DE DESIGN E TECNOLOGIA <span className="opening-edition">/ BR</span></div>
    <h1 id="aperture-title">Design que marca. <em>Digital que funciona.</em></h1>
    <p>Websites, landing pages, aplicativos e gestão de anúncios. Da estratégia à experiência que as pessoas realmente usam.</p>
    <div className="opening-actions"><a className="opening-primary" href="#projetos">Explorar projetos <span aria-hidden="true">↓</span></a><a className="opening-secondary" href="#contato">Iniciar meu projeto <span aria-hidden="true">↗</span></a></div>
   </div>
   <div className="opening-showcase">
    <div className={"opening-scene "+scene.tone} key={scene.slug} ref={stage}><div className="opening-optical-light" aria-hidden="true"/>
      <div className="opening-stage-label" aria-hidden="true"><span>KW — 0{active+1}</span><span>DESIGN / EXPERIENCE</span></div>
      <div className="opening-screen"><div className="opening-screen-top" aria-hidden="true"><span/><span/><span/><small>{scene.name.toLowerCase()} / estudo autoral</small></div><img src={scene.image} alt={"Interface desktop do conceito "+scene.name} fetchPriority={active===0?"high":"auto"} decoding="async"/></div>
      <img className="opening-phone" src={scene.mobile} alt={"Interface mobile do conceito "+scene.name} decoding="async"/>
      <div className="opening-stage-name" aria-hidden="true">{scene.name}<span>0{active+1} / 03</span></div>
    </div>
    <div className="opening-controls"><div role="group" aria-label="Selecionar projeto em destaque">{scenes.map((s,i)=><button key={s.slug} type="button" aria-pressed={i===active} onClick={()=>setActive(i)}><span>0{i+1}</span>{s.name}</button>)}</div><a href={"/portfolio/"+scene.slug} aria-label={"Abrir case "+scene.name}>Ver case ↗</a></div>
    <p className="opening-caption" aria-live="polite">{scene.type} <span>— {scene.line}</span></p>
   </div>
  </div>
  <div className="opening-bottom"><span>PRAIA GRANDE / SP</span><span>ESTÚDIO INDEPENDENTE · ATENDIMENTO ONLINE</span><span>DESLIZE PARA EXPLORAR ↓</span></div>
 </section>;
}
