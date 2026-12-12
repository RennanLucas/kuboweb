import {Component,lazy,Suspense,type ReactNode} from "react";
import SEO from "../../components/SEO";
import {collection,collectionPath} from "./case-catalogue";
import {conceptBase,conceptPages} from "./concept-routes";
import "./collection.css";

const sites=[
 lazy(()=>import("./prototypes/Vereda")),lazy(()=>import("./prototypes/Aurea")),
 lazy(()=>import("./prototypes/Pulsar")),lazy(()=>import("./prototypes/Velox")),
 lazy(()=>import("./prototypes/Orbita")),lazy(()=>import("./prototypes/Noma")),
 lazy(()=>import("./prototypes/Clara")),
];

class ConceptError extends Component<{children:ReactNode;back:string},{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 render(){
  if(this.state.failed)return <main className="world-demo__loading"><h1>O site não carregou.</h1><p>Tente recarregar ou volte ao case da Kubo Web.</p><a href={this.props.back}>Voltar ao case</a></main>;
  return this.props.children;
 }
}

export function ConceptSite({index,page="inicio"}:{index:number;page?:string}){
 const item=collection[index];
 const Site=sites[index];
 const label=conceptPages[index].find(p=>p[0]===page)?.[1]||"Início";
 const base=conceptBase(item.slug);
 return <div className={"world-demo concept-site concept-site--"+item.slug}>
  <SEO title={item.name+" | "+label+" · Projeto conceitual"} description={item.brief} path={base+"/"+page} noindex/>
  <aside className="concept-disclosure concept-disclosure--top" aria-label="Projeto conceitual"><span>Projeto conceitual da Kubo Web — {item.name} é uma marca fictícia.</span><a href={collectionPath(item.slug)}>Case da Kubo ↗</a></aside>
  <ConceptError back={collectionPath(item.slug)}>
   <Suspense fallback={<main className="world-demo__loading"><p role="status">Carregando {item.name}…</p></main>}><Site page={page} base={base}/></Suspense>
  </ConceptError>
  <aside className="concept-disclosure" aria-label="Sobre este projeto conceitual"><span>Demonstração fictícia de {item.name}, da Kubo Web.</span><a href={collectionPath(item.slug)}>Voltar ao case da Kubo ↗</a></aside>
 </div>;
}
