import {useState} from "react";
import {CinematicField} from "./CinematicField";
import {ConceptInterface,conceptMeta} from "./ConceptInterface";
export function Aperture(){
 const [active,setActive]=useState(0),scene=conceptMeta[active];
 return <section className="portfolio-opening" id="inicio" aria-labelledby="aperture-title">
  <CinematicField/>
  <div className="po-top"><span><i/> KUBO WEB / ESTÚDIO DIGITAL</span><span>DESIGN / TECNOLOGIA / ESTRATÉGIA</span></div>
  <div className="po-main"><div className="po-copy"><small>ESTÚDIO CRIATIVO INDEPENDENTE</small><h1 id="aperture-title">O digital<br/><em>em outra escala.</em></h1><p>Sites, landing pages, aplicativos e gestão de anúncios. Unimos direção de arte, engenharia e estratégia para transformar presença digital em experiências de marca.</p><div className="po-actions"><a className="director-button" href="#contato">Iniciar um projeto <span aria-hidden="true">↗</span></a><a className="director-text-link" href="#projetos">Explorar trabalhos ↓</a></div></div>
  <div className={"po-exhibit po-"+scene.tone} key={scene.slug}><div className="po-exhibit-top"><span>ESTUDO AUTORAL / 0{active+1}</span><span>{scene.kind}</span></div><ConceptInterface project={active}/><div className="po-exhibit-bottom"><div><strong>{scene.name}</strong><p>{scene.caption}</p></div><a href={"/portfolio/"+scene.slug} aria-label={"Abrir case "+scene.name}>↗</a></div></div></div>
  <div className="po-bottom"><span>ESTÚDIO / PRAIA GRANDE · BRASIL</span><div role="group" aria-label="Selecionar projeto em destaque">{conceptMeta.map((s,i)=><button key={s.slug} type="button" aria-label={`0${i+1} ${s.name}`} aria-pressed={i===active} onClick={()=>setActive(i)}><span>0{i+1}</span>{s.name}</button>)}</div><a href="#servicos">DESCOBRIR ↓</a></div>
 </section>;
}
