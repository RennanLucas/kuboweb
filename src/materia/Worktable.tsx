import {useState} from "react";
import {steps} from "./content";
import {ConceptInterface} from "./ConceptInterface";
const proof=[{n:1,t:"Direção antes do desenho."},{n:1,t:"Uma identidade em contexto."},{n:2,t:"A informação na escala certa."},{n:0,t:"Da informação à decisão."},{n:2,t:"Revisão antes do lançamento."}];
export function Worktable(){
 const [phase,select]=useState(0),[name,question,detail]=steps[phase],item=proof[phase];
 return <section id="processo" className="worktable process-exhibit"><div className="book-heading"><h2>Do esboço <em>ao uso.</em></h2><p>Como trabalhamos</p></div><div className="workbench"><div className="process-proof" key={phase}><div className="process-proof-label"><span>ESTUDO / 0{phase+1}</span><span>EXEMPLO DE PROCESSO</span></div><ConceptInterface project={item.n} initial={phase%3}/><h3>{item.t}</h3></div><div className="workbench-notes"><div className="workbench-index" role="group" aria-label="Escolher etapa do processo">{steps.map(([title],index)=><button type="button" key={title} aria-pressed={phase===index} onClick={()=>select(index)}>{title}</button>)}</div><div className="workbench-copy" aria-live="polite"><small>0{phase+1} / 0{steps.length} · {name}</small><h3>{question}</h3><p>{detail}</p></div></div></div></section>;
}
