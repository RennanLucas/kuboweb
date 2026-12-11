import {useState} from "react";
import {ConceptInterface} from "./ConceptInterface";
export function CaseGallery({project}:{project:number}){
 const [mode,setMode]=useState(0);
 const labels=[["Visão geral","Transações","Planejamento"],["Coleção","Detalhes","Seleção"],["Visão geral","Rotas","Equipe"]][project];
 return <section className="case-interface-review" aria-label="Telas do conceito"><h3>Interface <em>em detalhe.</em></h3><div role="group" aria-label="Escolher tela">{labels.map((label,i)=><button type="button" key={label} aria-pressed={mode===i} onClick={()=>setMode(i)}>{label}</button>)}</div><ConceptInterface project={project} initial={mode}/><p>Estudo conceitual · {labels[mode]}</p></section>
}
