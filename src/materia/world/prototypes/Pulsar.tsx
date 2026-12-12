import { useEffect, useId, useState } from "react";
import "./Pulsar.css";

type Scenario = {
 id:string; label:string; team:string; title:string; objective:string;
 materials:string[]; checkpoints:[string,string,string]; evidence:[string,string,string]; recommendation:string;
};
const workflows:Scenario[]=[
 {id:"pesquisa",label:"Pesquisa",team:"ESTRATÉGIA",title:"Comparar sinais de interesse",objective:"Reúna observações sobre uma proposta de produto e identifique o que merece um teste, sem inferir tamanho de mercado.",materials:["8 notas de entrevista simuladas","Ficha de hipótese de produto"],checkpoints:["Separar fontes","Cruzar temas","Formular próximo teste"],evidence:["O material foi separado em notas diretas e observações do pesquisador.","Experimentação curta e custo inicial aparecem em várias entrevistas da amostra.","Ainda falta observar se usuários completam a tarefa sem orientação."],recommendation:"Prototipe a demonstração curta e acompanhe uma sessão sem roteiro. As notas não sustentam uma conclusão sobre demanda."},
 {id:"suporte",label:"Suporte",team:"OPERAÇÕES",title:"Organizar uma fila de atendimento",objective:"Agrupe solicitações simuladas para preparar encaminhamentos sem mandar respostas automaticamente.",materials:["12 mensagens sintéticas","Tabela de encaminhamento"],checkpoints:["Ler pedidos","Identificar grupos","Preparar encaminhamentos"],evidence:["A fila contém 12 mensagens fictícias sem dados pessoais.","Oito dúvidas de uso, três alterações e um pedido sem informação suficiente.","As sugestões foram preparadas localmente, sem envio ou atualização externa."],recommendation:"Separe as dúvidas de uso e encaminhe o pedido incompleto para uma pessoa. Nenhuma mensagem foi enviada."},
 {id:"produto",label:"Produto",team:"DESIGN DE PRODUTO",title:"Planejar a próxima rodada de testes",objective:"Transforme observações sintéticas de navegação em um teste que permita verificar uma hipótese por vez.",materials:["6 observações sintéticas","Descrição da tarefa do protótipo"],checkpoints:["Separar observações","Priorizar atrito","Escrever plano local"],evidence:["Seis observações foram organizadas conforme a tarefa testada.","A descoberta da próxima ação é o primeiro ponto de atrito da amostra.","O plano compara dois rótulos e mantém os demais elementos iguais."],recommendation:"Compare dois rótulos do botão principal e observe se a tarefa é concluída sem instrução. Não altere a posição do botão nesta rodada."}
];
const pages=[["inicio","Início"],["plataforma","Plataforma"],["fluxos","Fluxos"],["console","Console"]] as const;
type Page=(typeof pages)[number][0];
const route=(base:string,page:Page)=>base.replace(/\/$/,"")+"/"+page;

function Sign(){return <svg viewBox="0 0 38 38" width="34" height="34" fill="none" aria-hidden="true"><circle cx="19" cy="19" r="16.8" stroke="currentColor" strokeWidth="1.6"/><path d="M8 20h5l3-7 5 13 3-7h6" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/></svg>;}
function Arrow({diagonal=false}:{diagonal?:boolean}){return <svg viewBox="0 0 18 18" aria-hidden="true" width="17" height="17"><path d={diagonal?"M4 14 14 4m-8 0h8v8":"M3 9h11m-5-5 5 5-5 5"} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;}
function Brand({base}:{base:string}){return <a href={route(base,"inicio")} className="plr-brand"><Sign/><span>Pulsar<span>AI</span></span></a>;}
function Header({base,page}:{base:string;page:Page}){return <header className="plr-head">
 <Brand base={base}/>
 <nav aria-label="Pulsar">{pages.map(([slug,label])=><a key={slug} href={route(base,slug)} aria-current={page===slug?"page":undefined}>{label}{slug==="console"&&<Arrow diagonal/>}</a>)}</nav>
 <span className="plr-badge">Estudo conceitual</span>
 </header>;}
function HeroImage(){return <figure className="plr-instrument"><picture><source media="(max-width: 630px)" srcSet="/concepts/pulsar-interferometer-760.webp"/><img src="/concepts/pulsar-interferometer.webp" alt="Instrumento óptico conceitual de titânio com anéis e abertura azul em laboratório" width="1200" height="800" fetchPriority="high"/></picture><figcaption><span>FIG. 01 — INTERFERÔMETRO</span><span>ARTE CONCEITUAL</span></figcaption></figure>;}

function Home({base}:{base:string}){return <>
 <section className="plr-hero">
  <div className="plr-hero-copy">
   <p className="plr-label"><span/> SISTEMAS PARA TRABALHO ASSISTIDO</p>
   <h1>O trabalho,<br/>em <em>fase.</em></h1>
   <p className="plr-deck">Coordene fluxos assistidos por IA, acompanhe o que foi usado e mantenha a decisão final com você.</p>
   <a className="plr-cta" href={route(base,"console")}>Abrir console <Arrow diagonal/></a>
  </div>
  <HeroImage/>
 </section>
 <section className="plr-premise">
  <p className="plr-label">01 / PRINCÍPIO DE PRODUTO</p>
  <h2>Resposta não basta.<br/>Mostre o caminho.</h2>
  <div><p>Entradas viram etapas verificáveis. Você pode parar no meio, abrir a trilha de evidências e revisar o próximo passo.</p><a href={route(base,"plataforma")} className="plr-inline">Explorar a plataforma <Arrow/></a></div>
 </section>
 <section className="plr-home-index"><h2>Três pontos de partida.</h2><ol>{workflows.map((w,i)=><li key={w.id}><a href={route(base,"fluxos")+"?fluxo="+w.id}><span className="plr-mono">0{i+1} / {w.team}</span><strong>{w.title}</strong><Arrow diagonal/></a></li>)}</ol></section>
 </>;}

const layers=[
 ["Insumos","Comece por material identificado, não por uma caixa de texto em branco.","Notas de pesquisa|Ficha de hipótese|Escopo de teste"],
 ["Etapas","Veja o que foi executado e o que ficou pendente antes de chegar ao resultado.","Ler e separar|Cruzar observações|Preparar a saída"],
 ["Revisão","As respostas são rascunhos. Cabe a uma pessoa decidir o que pode seguir.","Conferir a origem|Checar limites|Decidir o próximo passo"],
] as const;
function Platform({base}:{base:string}){
 const [layer,setLayer]=useState(0);
 const selected=layers[layer];
 const panel=useId();
 return <section className="plr-platform">
  <div className="plr-platform-intro"><p className="plr-label">02 / PLATAFORMA</p><h1>Um sistema que explica o que fez.</h1><p className="plr-deck">Em vez de uma resposta opaca, a Pulsar organiza o trabalho em entradas, etapas e uma revisão que não é automatizada.</p><a className="plr-inline" href={route(base,"fluxos")}>Ver fluxos de exemplo <Arrow/></a></div>
  <section className="plr-architecture" aria-labelledby="plr-architecture-title">
   <div className="plr-architecture-head"><h2 id="plr-architecture-title">Arquitetura do fluxo</h2><span>FIG. 02 / SISTEMA</span></div>
   <div className="plr-layer-switch" role="group" aria-label="Camadas do sistema">{layers.map(([label],i)=><button key={label} type="button" aria-controls={panel} aria-pressed={layer===i} onClick={()=>setLayer(i)}><span>0{i+1}</span>{label}</button>)}</div>
   <section className="plr-layer-body" id={panel} aria-live="polite">
    <p className="plr-label">CAMADA 0{layer+1}</p>
    <h3>{selected[0]}</h3><p>{selected[1]}</p>
    <ol>{selected[2].split("|").map((line,i)=><li key={line}><span>{String.fromCharCode(65+i)}</span>{line}</li>)}</ol>
   </section>
  </section>
 </section>;
}
function useScenario(){return useState(()=>{if(typeof window==="undefined")return 0;const slug=new URLSearchParams(window.location.search).get("fluxo");return Math.max(0,workflows.findIndex(w=>w.id===slug));});}
function Flows({base}:{base:string}){
 const [selected,select]=useScenario();const active=workflows[selected];
 return <section className="plr-flows">
  <header><p className="plr-label">03 / BIBLIOTECA DE CENÁRIOS</p><h1>Escolha por<br/>onde começar.</h1><p className="plr-deck">Três fluxos para testar com dados fictícios. Cada um tem uma entrada, checkpoints e um limite claro.</p></header>
  <div className="plr-flow-sheet">
   <div className="plr-flow-index" role="group" aria-label="Escolha um fluxo">{workflows.map((w,i)=><button key={w.id} type="button" aria-pressed={selected===i} onClick={()=>select(i)}><span>0{i+1}</span>{w.label}<Arrow/></button>)}</div>
   <section className="plr-flow-detail" aria-live="polite">
    <p className="plr-label">{active.team} / 0{selected+1}</p><h2>{active.title}</h2><p>{active.objective}</p>
    <ol>{active.checkpoints.map(line=><li key={line}>{line}</li>)}</ol>
    <a href={route(base,"console")+"?fluxo="+active.id} className="plr-cta">Testar este fluxo <Arrow diagonal/></a>
   </section>
  </div>
 </section>;
}
function Console({base}:{base:string}){
 const [selected,select]=useScenario();const [step,setStep]=useState(0);const [running,setRunning]=useState(false);const [reviewed,setReviewed]=useState(false);const [expanded,setExpanded]=useState(false);const active=workflows[selected];const finished=step===3;
 useEffect(()=>{
  if(!running||step===3)return;
  const timer=window.setTimeout(()=>{setStep(step+1);if(step===2)setRunning(false);},510);
  return ()=>window.clearTimeout(timer);
 },[running,step]);
 function reset(next:number){select(next);setStep(0);setRunning(false);setReviewed(false);setExpanded(false);}
 function start(){if(running){setRunning(false);return;} if(finished)reset(selected);setRunning(true);}
 return <section className="plr-console">
  <header className="plr-console-head"><p className="plr-label">04 / SIMULAÇÃO LOCAL</p><h1>Console de execução</h1><p className="plr-deck">Ambiente de demonstração. Não há modelo de IA conectado, conta ou ação externa.</p><a className="plr-inline" href={route(base,"fluxos")}>Voltar aos fluxos <Arrow/></a></header>
  <div className="plr-terminal">
   <div className="plr-terminal-bar"><span><i/> SESSÃO / PULSAR LAB</span><span>AMOSTRA FICTÍCIA</span></div>
   <div className="plr-terminal-body">
    <div className="plr-terminal-input">
     <label htmlFor="plr-console-flow">Fluxo demonstrado</label><select id="plr-console-flow" value={selected} onChange={e=>reset(Number(e.target.value))}>{workflows.map((w,i)=><option key={w.id} value={i}>{w.label}</option>)}</select>
     <h2>{active.title}</h2><p>Entradas da sessão</p><ul>{active.materials.map(line=><li key={line}>{line}</li>)}</ul>
     <button className="plr-cta" type="button" onClick={start}>{running?"Pausar execução":finished?"Executar novamente":step>0?"Retomar execução":"Iniciar simulação"} <Arrow/></button>
    </div>
    <div className="plr-terminal-stage">
     <div className="plr-terminal-stage-head"><h2>Trilha de trabalho</h2><span role="status">{running?"Em execução":finished?"Concluído":step>0?"Pausado":"Aguardando"}</span></div>
     <ol className="plr-checkpoints">{active.checkpoints.map((line,i)=><li key={line} data-state={i<step?"done":i===step&&running?"run":"wait"}><span>0{i+1}</span><strong>{line}</strong><small>{i<step?"Concluída":i===step&&running?"Em execução":"Pendente"}</small></li>)}</ol>
     <button className="plr-log" type="button" aria-expanded={expanded} aria-controls="plr-terminal-log" onClick={()=>setExpanded(v=>!v)}>{expanded?"Ocultar":"Abrir"} evidências <span aria-hidden="true">{expanded?"−":"+"}</span></button>
     <div id="plr-terminal-log" hidden={!expanded}>{step===0?<p>Nenhuma etapa foi concluída.</p>:<ol>{active.evidence.slice(0,step).map(line=><li key={line}>{line}</li>)}</ol>}</div>
     {finished&&<section className="plr-result" aria-label="Resultado da simulação"><small>SAÍDA DE EXEMPLO</small><p>{active.recommendation}</p><button type="button" aria-pressed={reviewed} onClick={()=>setReviewed(v=>!v)}>{reviewed?"Revisado no protótipo":"Marcar como revisado"}</button></section>}
    </div>
   </div>
  </div>
 </section>;
}
export default function Pulsar({page,base}:{page:string;base:string}){
 const active:Page=page==="plataforma"||page==="fluxos"||page==="console"?page:"inicio";
 return <main className="plr"><a className="plr-skip" href="#plr-content">Pular para o conteúdo</a><Header page={active} base={base}/>
  <div id="plr-content">{active==="plataforma"?<Platform base={base}/>:active==="fluxos"?<Flows base={base}/>:active==="console"?<Console base={base}/>:<Home base={base}/>}</div>
  <footer className="plr-foot"><Brand base={base}/><p>Estudo conceitual da Kubo Web. Nenhum serviço de IA é oferecido.</p><nav aria-label="Navegação de rodapé da Pulsar"><a href={route(base,"plataforma")}>Plataforma</a><a href={route(base,"fluxos")}>Fluxos</a></nav></footer>
 </main>;
}
