import {useEffect,useRef,useState} from "react";
const scenes=[
 {name:"Vereda",slug:"vereda",type:"Arquitetura / Website",image:"/materia/show0.webp",mobile:"/materia/v1.webp",tone:"architecture"},
 {name:"Maré",slug:"mare",type:"Turismo / Aplicativo",image:"/materia/mare.webp",mobile:"/materia/m1.webp",tone:"coast"},
 {name:"Sálvia",slug:"salvia",type:"Cosméticos / Landing page",image:"/materia/show1.webp",mobile:"/materia/b1.webp",tone:"botanical"},
];
export function Aperture(){
 const [active,setActive]=useState(0),scene=scenes[active];
 const stage=useRef<HTMLElement>(null);
 useEffect(()=>{const el=stage.current;if(!el||!matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches)return;let raf=0;const move=(e:PointerEvent)=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const b=el.getBoundingClientRect();el.style.setProperty("--lens-x",((e.clientX-b.left)/b.width-.5)*18+"px");el.style.setProperty("--lens-y",((e.clientY-b.top)/b.height-.5)*12+"px")})};const reset=()=>{cancelAnimationFrame(raf);el.style.setProperty("--lens-x","0px");el.style.setProperty("--lens-y","0px")};el.addEventListener("pointermove",move);el.addEventListener("pointerleave",reset);return()=>{reset();el.removeEventListener("pointermove",move);el.removeEventListener("pointerleave",reset)}},[]);
 return <section ref={stage} className="director-hero" id="inicio" aria-labelledby="aperture-title">
  <div className="director-atmosphere" aria-hidden="true"><img src="/signature/signal-field.svg" alt="" fetchPriority="high"/><div className="director-grid"/></div>
  <div className="director-hero-content">
   <div className="director-hero-top"><span><i/> ESTÚDIO INDEPENDENTE</span><span>DESIGN / CODE / PERFORMANCE</span></div>
   <div className="director-hero-copy"><small>CRIAMOS EXPERIÊNCIAS DIGITAIS</small><h1 id="aperture-title"><span>O digital</span><span>sem o <em>óbvio.</em></span></h1><p>Sites de alto nível, landing pages, aplicativos e gestão de anúncios. Design e tecnologia a serviço do seu negócio.</p><div className="director-actions"><a className="director-button" href="#projetos">Explorar projetos <span aria-hidden="true">↘</span></a><a className="director-text-link" href="#contato">Iniciar um projeto <span aria-hidden="true">↗</span></a></div></div>
   <div className={"director-project "+scene.tone} key={scene.slug}><div className="director-project-meta"><span>ESTUDO AUTORAL / 0{active+1}</span><span>{scene.type}</span></div><a className="director-project-image" href={"/portfolio/"+scene.slug} aria-label={"Abrir case "+scene.name}><img src={scene.image} alt={"Interface do conceito "+scene.name} decoding="async" fetchPriority={active===0?"high":"auto"}/><img className="director-project-phone" src={scene.mobile} alt="" decoding="async" /><span className="director-case-arrow" aria-hidden="true">↗</span></a><div className="director-project-caption"><div><small>PROJETO EM DESTAQUE</small><strong>{scene.name}</strong></div><span>EXPLORAR CASE ↗</span></div></div>
  </div>
  <div className="director-hero-foot"><div><span className="director-foot-mark">KW / 26</span><small>DESIGN QUE NÃO PASSA DESPERCEBIDO.</small></div><div role="group" aria-label="Selecionar projeto em destaque">{scenes.map((s,i)=><button key={s.slug} type="button" aria-label={`0${i+1} ${s.name}`} aria-pressed={active===i} onClick={()=>setActive(i)}><span>0{i+1}</span>{s.name}</button>)}</div><a href="#servicos" className="director-scroll">DESCOBRIR <span>↓</span></a></div>
 </section>;
}
