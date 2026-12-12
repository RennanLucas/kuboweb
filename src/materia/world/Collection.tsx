import {useEffect,useState} from "react";
import { collection, collectionPath, type CollectionItem } from "./case-catalogue";
import "./collection.css";
import {conceptHome,conceptBase,conceptPages} from "./concept-routes";

const arrow=<svg aria-hidden="true" viewBox="0 0 18 18" width="16" height="16" fill="none"><path d="M3 15 15 3M6 3h9v9" stroke="currentColor" strokeWidth="1.5"/></svg>;

function SiteCover({item,priority=false}:{item:CollectionItem;priority?:boolean}){
 return <div className="concept-cover" style={{backgroundColor:item.paper}}>
  <img src={"/portfolio-stills/"+item.slug+"-v3.webp"} width="1080" height="720" loading={priority?"eager":"lazy"} fetchPriority={priority?"high":"auto"} decoding="async" alt={"Abertura real do site conceitual "+item.name}/>
 </div>;
}

const scenes=[
 ["Percorrer a residência","Da chegada ao pátio, acompanhe a mudança de enquadramento."],
 ["Examinar o relógio","Escolha mostrador, caixa ou verso e veja a peça de perto."],
 ["Experimentar um fluxo","Rode um exemplo local e abra as evidências antes de revisar."],
 ["Ler o percurso","Escolha o ponto da corrida e acompanhe as mudanças no trajeto."],
 ["Comparar cenários","Mude a premissa e veja a diferença no calendário financeiro."],
 ["Escolher um acorde","Compare as fragrâncias e leve a escolha pra página do perfume."],
 ["Planejar a primeira visita","Escolha o que quer saber antes de consultar horários fictícios."],
] as const;
export function WorldIndex({home=false}:{home?:boolean}){
 const [selected,select]=useState(0);
 const collectionShown=home?collection.slice(0,3):collection;
 const item=collectionShown[selected];
 useEffect(()=>{
  const reflect=()=>{
   const target=collection.findIndex(w=>location.hash==="#case-"+w.slug);
   if(target>=0&&(!home||target<3))select(target);
  };
  reflect();
  window.addEventListener("hashchange",reflect);
  return ()=>window.removeEventListener("hashchange",reflect);
 },[home]);
 const indexId=home?"kubo-home-exhibit":"kubo-portfolio-exhibit";
 const Heading=home?"h2":"h1";
 return <section className={"world-index world-exhibit"+(home?" world-index--home":"")} id="colecao-autoral" aria-labelledby="world-index-title">
  <div className="world-index__head"><div><p>KUBO WEB / COLEÇÃO AUTORAL</p><Heading id="world-index-title">Sete marcas.<br/>Sete primeiros cliques.</Heading></div><p>Escolha um projeto para ver logo o que dá pra fazer no site. As marcas e os resultados são conceituais.</p></div>
  <div className="world-exhibit__room">
   <ol className="world-exhibit__index" aria-label="Escolher experiência" onKeyDown={e=>{
    if(!["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;
    e.preventDefault();const max=collectionShown.length;
    const n=e.key==="Home"?0:e.key==="End"?max-1:(selected+(["ArrowDown","ArrowRight"].includes(e.key)?1:-1)+max)%max;
    select(n);e.currentTarget.querySelectorAll("button")[n]?.focus();
   }}>
    {collectionShown.map((work,i)=><li key={work.slug} id={"case-"+work.slug}><button type="button" aria-controls={indexId} aria-pressed={i===selected} onClick={()=>select(i)}><span>{String(i+1).padStart(2,"0")}</span><strong>{work.name}</strong><small>{work.kind}</small></button></li>)}
   </ol>
   <article id={indexId} className="world-exhibit__frame">
    <a className="world-exhibit__cover" href={conceptHome(item.slug)} aria-label={"Visitar "+item.name}><SiteCover item={item}/></a>
    <div className="world-exhibit__credits"><div aria-live="polite" aria-atomic="true"><p>{item.kind}</p><h3>{scenes[selected][0]}</h3><p>{scenes[selected][1]}</p></div><div className="world-exhibit__links"><a href={conceptHome(item.slug)}>Visitar {item.name} {arrow}</a><a href={collectionPath(item.slug)}>Ler o case</a></div></div>
   </article>
  </div>
  {home&&<a className="world-index__all" href="/portfolio">Ver os sete projetos {arrow}</a>}
 </section>;
}

export function WorldCase({index}:{index:number}){
 const item=collection[index];
 const next=collection[(index+1)%collection.length];
 return <article className={"world-case world-case-"+index} style={{"--world-ink":item.ink,"--world-paper":item.paper} as React.CSSProperties}>
   <section className="world-case__open" aria-labelledby="world-case-title">
    <div><a href="/portfolio">← Portfólio</a><p>{item.kind} · Estudo conceitual</p><h1 id="world-case-title">{item.name}</h1><p className="world-case__lead">{item.lead}</p><a className="world-case__demo-link" href={conceptHome(item.slug)}>Abrir site completo {arrow}</a></div>
    <SiteCover item={item} priority/>
   </section>
   <section className="world-case__editorial" aria-labelledby="world-brief">
    <div><p>O desafio</p><h2 id="world-brief">{item.brief}</h2></div>
    <div><p>Direção de projeto</p><p>{item.decision}</p><p>O que testar</p><p>{item.proof}</p><a href={conceptHome(item.slug)}>Navegar pelo site {arrow}</a></div>
   </section>
   <nav className="concept-page-index" aria-label="Páginas do site conceitual">{conceptPages[index].map(([page,label],n)=><a key={page} href={conceptBase(item.slug)+"/"+page}><small>{String(n+1).padStart(2,"0")}</small>{label}{arrow}</a>)}</nav>
   <figure className="world-case__still">
    <img src={"/portfolio-stills/"+item.slug+"-inside.webp"} width="1080" height="720" loading="lazy" decoding="async" alt={"Página interna do site conceitual "+item.name}/>
    <figcaption><span>INTERFACE RENDERIZADA / {item.tag.split(" / ")[0]}</span><a href={conceptHome(item.slug)}>Visitar o site {arrow}</a></figcaption>
   </figure>
   <a className="world-case__next" href={collectionPath(next.slug)}><span>Próximo estudo</span><strong>{next.name}</strong>{arrow}</a>
  </article>;
}
