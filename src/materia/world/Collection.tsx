import { lazy, Suspense } from "react";
import SEO from "../../components/SEO";
import { collection, collectionPath, type CollectionItem } from "./case-catalogue";
import "./collection.css";

const demos=[
 lazy(()=>import("./prototypes/Vereda")),lazy(()=>import("./prototypes/Aurea")),
 lazy(()=>import("./prototypes/Pulsar")),lazy(()=>import("./prototypes/Velox")),
 lazy(()=>import("./prototypes/Orbita")),lazy(()=>import("./prototypes/Noma")),
 lazy(()=>import("./prototypes/Clara")),
];
const arrow=<svg aria-hidden="true" viewBox="0 0 18 18" width="16" height="16" fill="none"><path d="M3 15 15 3M6 3h9v9" stroke="currentColor" strokeWidth="1.5"/></svg>;

export function Plate({item,index}:{item:CollectionItem;index:number}){
 const motifs=[
  <><path d="M100 244V116l150-60 150 60v128M162 244v-82l88-37 88 37v82M250 56v188M100 244h300M162 244l88-45 88 45"/><path d="M100 116l62 46m238-46-62 46" opacity=".45"/></>,
  <><circle cx="250" cy="150" r="92"/><circle cx="250" cy="150" r="75"/><circle cx="250" cy="150" r="57" opacity=".55"/><path d="m211 103 39 47 60-23M231 57V27h38v30m-38 186v30h38v-30M250 73v12m77 65h-12m-65 77v-12m-77-65h12"/></>,
  <><path d="M87 150h83l30-45 41 88 39-108 52 65h81"/><circle cx="250" cy="150" r="104" opacity=".35"/><path d="M130 87h240m-240 126h240" opacity=".38"/><circle cx="250" cy="150" r="125" strokeDasharray="3 8" opacity=".4"/></>,
  <><path d="m65 241 177-190m-92 190L326 51m-94 190L410 51M92 217h128m-104-27h128m-104-27h128m-104-27h128m-104-27h128m-104-27h128"/><path d="M245 218h170" opacity=".35"/></>,
  <><ellipse cx="250" cy="150" rx="166" ry="57" transform="rotate(-21 250 150)"/><ellipse cx="250" cy="150" rx="166" ry="57" transform="rotate(32 250 150)"/><circle cx="250" cy="150" r="44"/><circle cx="379" cy="86" r="11" fill="currentColor"/><circle cx="140" cy="121" r="7" fill="currentColor"/></>,
  <><path d="M251 255c-4-56 36-131 30-215M244 207c-49-6-75-32-80-68 50 2 71 24 80 68ZM255 177c45 0 76-37 86-78-42 7-70 33-86 78Zm-7-16c-46-18-56-39-55-75 38 10 55 35 55 75Zm18-38c38-9 51-28 51-57-23 13-43 32-51 57Z" /><path d="M128 252h244" opacity=".35"/></>,
  <><path d="M176 223V136a74 74 0 0 1 148 0v87M204 223v-77a46 46 0 0 1 92 0v77M148 223h204"/><circle cx="250" cy="104" r="12"/><path d="M250 116v47m-23-23h46" opacity=".55"/></>,
 ];
 return <div className={"world-plate world-plate-"+index} style={{color:item.ink,backgroundColor:item.paper}} aria-hidden="true">
  <span>{item.tag}</span><svg viewBox="0 0 500 300" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{motifs[index]}</svg><b>{item.name}</b>
 </div>
}

export function WorldIndex({home=false}:{home?:boolean}){
 return <section className={"world-index"+(home?" world-index--home":"")} id="colecao-autoral" aria-labelledby="world-index-title">
  <div className="world-index__head"><div><p>KUBO WEB / COLEÇÃO AUTORAL</p><h2 id="world-index-title">Sete marcas.<br/>Sete maneiras de usar a web.</h2></div><p>Projetos conceituais da Kubo. Cada estudo tem identidade, navegação e uma demonstração própria. Não são trabalhos de clientes.</p></div>
  <div className="world-index__list">{(home?collection.slice(0,3):collection).map((item,index)=><article id={"case-"+item.slug} key={item.slug} className={"world-index__entry world-entry-"+index}>
   <Plate item={item} index={index}/><div className="world-index__copy"><p>{item.kind}</p><h3>{item.name}</h3><p>{item.lead}</p><a href={collectionPath(item.slug)}>Explorar projeto {arrow}</a></div>
  </article>)}</div>
  {home&&<a className="world-index__all" href="/portfolio">Ver os sete projetos {arrow}</a>}
 </section>;
}

export function WorldCase({index}:{index:number}){
 const item=collection[index];
 const next=collection[(index+1)%collection.length];
 return <article className={"world-case world-case-"+index} style={{"--world-ink":item.ink,"--world-paper":item.paper} as React.CSSProperties}>
   <section className="world-case__open" aria-labelledby="world-case-title">
    <div><a href="/portfolio">← Portfólio</a><p>{item.kind} · Estudo conceitual</p><h1 id="world-case-title">{item.name}</h1><p className="world-case__lead">{item.lead}</p><a className="world-case__demo-link" href={collectionPath(item.slug)+"?demo=1"}>Abrir protótipo {arrow}</a></div>
    <Plate index={index} item={item}/>
   </section>
   <section className="world-case__editorial" aria-labelledby="world-brief">
    <div><p>O desafio</p><h2 id="world-brief">{item.brief}</h2></div>
    <div><p>Direção de projeto</p><p>{item.decision}</p><p>O que testar</p><p>{item.proof}</p><a href={collectionPath(item.slug)+"?demo=1"}>Explorar demonstração {arrow}</a></div>
   </section>
   <figure className="world-case__still">
    <img src={"/portfolio-stills/"+item.slug+".webp"} width="960" height="536" loading="lazy" decoding="async" alt={"Captura original da interface do protótipo "+item.name}/>
    <figcaption><span>INTERFACE RENDERIZADA / {item.tag.split(" / ")[0]}</span><a href={collectionPath(item.slug)+"?demo=1"}>Entrar na demonstração {arrow}</a></figcaption>
   </figure>
   <a className="world-case__next" href={collectionPath(next.slug)}><span>Próximo estudo</span><strong>{next.name}</strong>{arrow}</a>
  </article>;
}

export function WorldDemo({index}:{index:number}){
 const item=collection[index],Demo=demos[index];
 return <div className="world-demo">
  <SEO title={item.name+" — Protótipo conceitual"} description={item.proof} path={collectionPath(item.slug)} noindex/>
  <div className="world-demo__notice"><a href={collectionPath(item.slug)}>← Voltar ao case</a><span>Estudo conceitual da Kubo Web</span></div>
  <Suspense fallback={<div className="world-demo__loading" role="status">Carregando {item.name}…</div>}>{[0,3,4,5].includes(index)?<main><Demo/></main>:<Demo/>}</Suspense>
 </div>;
}
