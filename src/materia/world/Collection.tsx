import { collection, collectionPath, type CollectionItem } from "./case-catalogue";
import "./collection.css";
import {conceptHome,conceptBase,conceptPages} from "./concept-routes";

const arrow=<svg aria-hidden="true" viewBox="0 0 18 18" width="16" height="16" fill="none"><path d="M3 15 15 3M6 3h9v9" stroke="currentColor" strokeWidth="1.5"/></svg>;

function SiteCover({item,priority=false}:{item:CollectionItem;priority?:boolean}){
 return <div className="concept-cover" style={{backgroundColor:item.paper}}>
  <img src={"/portfolio-stills/"+item.slug+"-v2.webp"} width="1080" height="720" loading={priority?"eager":"lazy"} fetchPriority={priority?"high":"auto"} decoding="async" alt={"Abertura real do site conceitual "+item.name}/>
 </div>;
}

export function WorldIndex({home=false}:{home?:boolean}){
 return <section className={"world-index"+(home?" world-index--home":"")} id="colecao-autoral" aria-labelledby="world-index-title">
  <div className="world-index__head"><div><p>KUBO WEB / COLEÇÃO AUTORAL</p><h2 id="world-index-title">Sete marcas.<br/>Sete maneiras de usar a web.</h2></div><p>Projetos conceituais da Kubo. Cada estudo tem identidade, navegação e uma demonstração própria. Não são trabalhos de clientes.</p></div>
  <div className="world-index__list">{(home?collection.slice(0,3):collection).map((item,index)=><article id={"case-"+item.slug} key={item.slug} className={"world-index__entry world-entry-"+index}>
   <a className="concept-cover-link" href={conceptHome(item.slug)} aria-label={"Visitar "+item.name}><SiteCover item={item}/></a><div className="world-index__copy"><p>{item.kind}</p><h3>{item.name}</h3><p>{item.lead}</p><div className="world-index__actions"><a href={conceptHome(item.slug)}>Visitar site {arrow}</a><a href={collectionPath(item.slug)}>Ler o case</a></div></div>
  </article>)}</div>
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
