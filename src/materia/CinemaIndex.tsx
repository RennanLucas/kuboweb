import {useEffect,useRef,useState} from "react";
import "./cinema-sequence.css";

type Cue=[selector:string,label:string];
type Scene={target:HTMLElement; label:string; id:string};
const fallback:Cue=["#principal","Início"];
const end:Cue=["#contato, #rodape","Contato"];
const byRoute:Record<string,Cue[]>={
 "/":[[".taste-lead","Abertura"],["#pavilhao","Pavilhão"],["#estudo-em-cartaz","Projetos em ação"],[".taste-capabilities","Serviços"],["#colecao-autoral","Coleção autoral"],[".taste-method","Método"],[".taste-orbit-wrap","Órbita"],[".taste-faq","Perguntas"]],
 "/servicos":[[".taste-mast__body","Visão geral"],[".services-preview","Demonstrações"],[".extended-services","Outras soluções"]],
 "/portfolio":[[".world-index__head","Portfólio"],[".world-exhibit__room","Coleção atual"],["#laboratorio-portfolio","Laboratório anterior"]],
 "/sobre":[[".taste-mast__body","Estúdio"],[".craft-criteria","Princípios"],[".process-proof","Processo"]],
 "/atendimento":[[".taste-mast__body","Atendimento"],[".directory-edition","Buscar cidade"]],
 "/faq":[[".taste-mast__body","Abertura"],[".taste-faq-interior","Respostas"]],
 "/diagnostico":[[".taste-quiz","Diagnóstico"]],
 "/contato":[[".taste-mast__body","Abertura"],[".taste-contact-layout","Briefing"]],
 "/manutencao":[[".taste-mast__body","Manutenção"],[".care-timeline","Plano de cuidado"]],
 "/servicos/loja-virtual":[[".taste-mast__body","Comércio digital"],[".commercial-spread","Loja demonstrativa"],[".delivery","Escopo"]],
 "/guia/investimento-site-profissional":[[".taste-mast__body","Investimento"],[".delivery","Valores iniciais"]],
};

function cues(route:string):Cue[]{
 if(byRoute[route])return byRoute[route];
 if(route.startsWith("/criacao-de-sites-"))return [[".city-film__opening","Abertura"],[".city-prototype","Protótipo"],[".city-film__chapter","Do problema à solução"],[".city-film__close","Próximo passo"]];
 if(route.startsWith("/portfolio/")&&!["/portfolio/nexo","/portfolio/forma","/portfolio/atlas"].includes(route))return [[".world-case__open","Apresentação"],[".world-case__editorial","Decisões de design"],[".world-case__still","Demonstração"],[".world-case__next","Próximo estudo"]];
 if(route.startsWith("/portfolio/"))return [[".taste-mast__body","Apresentação"],[".story","O projeto"],[".prototype-heading","Demonstração"]];
 if(route.startsWith("/servicos/"))return [[".taste-mast__body","Apresentação"],[".taste-service-demo","Interface"],[".service-context","Em prática"],["[data-service-chapter]","Etapas"],[".service-next","Planejar"]];
 return [fallback];
}

export function CinemaIndex({route}:{route:string}){
 const node=useRef<HTMLElement>(null);
 const toggle=useRef<HTMLButtonElement>(null);
 const [scenes,setScenes]=useState<Scene[]>([]);
 const [active,setActive]=useState(0);
 const [open,setOpen]=useState(false);
 useEffect(()=>{
  const root=node.current?.closest(".kw");
  if(!root)return;
  const dedup=new Set<HTMLElement>();
  const assigned:HTMLElement[]=[];
  const list=[...cues(route), ...(route==="/contato"?[]:[end])].flatMap(([selector,label],i)=>{
   const target=root.querySelector<HTMLElement>(selector);
   if(!target||dedup.has(target))return [];
   dedup.add(target);
   if(!target.id){target.id="cena-kubo-"+(i+1);assigned.push(target);}
   return [{target,label,id:target.id}];
  });
  setScenes(list);
  if(location.hash.startsWith("#cena-kubo-"))requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
  let handle=0;
  const update=()=>{
   handle=0;
   const line=Math.min(innerHeight*.31,240);
   let index=0, best=-Infinity;
   for(const [i,item] of list.entries()){
    const top=item.target.getBoundingClientRect().top;
    if(top<=line&&top>=best){index=i;best=top;}
   }
   setActive(previous=>previous===index?previous:index);
  };
  const schedule=()=>{if(!handle)handle=requestAnimationFrame(update);};
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",schedule,{passive:true});
  schedule();
  return ()=>{
   cancelAnimationFrame(handle);
   window.removeEventListener("scroll",schedule);
   window.removeEventListener("resize",schedule);
   for(const target of assigned)target.removeAttribute("id");
  };
 },[route]);
 const current=scenes[active];
 return <nav className="cinema-index" ref={node} aria-label="Cenas da página"
  onKeyDown={e=>{if(e.key==="Escape"&&open){e.preventDefault();setOpen(false);toggle.current?.focus();}}}
  onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false);}}>
  {current&&scenes.length>1&&<>
   <button className="cinema-index__trigger" ref={toggle} type="button" aria-expanded={open} aria-controls="kubo-cinema-index"
    aria-label={"Cenas da página: "+current.label} onClick={()=>setOpen(v=>!v)}>
     <svg viewBox="0 0 18 18" width="17" height="17" fill="none" aria-hidden="true"><path d="M2 4h14v10H2zM6 4v10m6-10v10" stroke="currentColor" strokeWidth="1.3"/></svg>
     <span>{current.label}</span><small>{active+1}/{scenes.length}</small>
   </button>
   <ol id="kubo-cinema-index" className="cinema-index__list" hidden={!open}>
    {scenes.map(({label,id,target},i)=><li key={id}><a href={"#"+id} aria-current={i===active?"location":undefined} onClick={()=>{
     setOpen(false);setActive(i);
     const heading=target.matches("h1,h2,h3")?target:target.querySelector<HTMLElement>("h1,h2,h3")||target;
     if(!heading.hasAttribute("tabindex"))heading.setAttribute("tabindex","-1");
     heading.focus({preventScroll:true});
    }}><span>{String(i+1).padStart(2,"0")}</span>{label}</a></li>)}
   </ol>
  </>}
 </nav>;
}
