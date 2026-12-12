import { useState, type CSSProperties } from "react";
import "./Velox.css";

type Page="inicio"|"programas"|"corrida"|"laboratorio";
const routes: [Page,string][]=[["inicio","Início"],["programas","Programas"],["corrida","Corrida"],["laboratorio","Laboratório"]];
const labels=["Adaptação","Consistência","Especificidade","Consolidação"];
const plans=[
 {name:"Primeiros 5K",length:"06 semanas",focus:"Encontre constância.",text:"Uma sequência conceitual para transformar a primeira volta em um hábito. A estrutura alterna corrida leve e tempo de recuperação.",weeks:["Blocos curtos de corrida e caminhada em terreno conhecido.","Mais continuidade, sem mudar intensidade e frequência ao mesmo tempo.","Uma semana de ensaio com atenção ao percurso e às sensações.","Um fim de ciclo leve, com saída no ritmo que permite conversar."],tags:"Corrida e caminhada / base"},
 {name:"10K em ritmo",length:"08 semanas",focus:"Controle a passada.",text:"Um ciclo de prova fictício para quem já corre continuamente. A segunda metade recebe tanta atenção quanto a primeira.",weeks:["Volume confortável e atenção à regularidade da primeira passada.","Estabilização do volume com um bloco curto de progressão.","Ensaio de ritmo por blocos, com recuperação planejada.","Menos volume e uma revisão simples do plano de prova."],tags:"Estrada / regularidade"},
 {name:"Meia maratona",length:"12 semanas",focus:"Guarde margem.",text:"Uma estrutura demonstrativa para entender como os treinos longos, a recuperação e o plano de prova se encaixam.",weeks:["Base aeróbica e repetição de percursos reconhecíveis.","Treinos longos progressivos, com dias leves entre os estímulos.","Teste de equipamento e do ritmo pretendido no trajeto longo.","Redução do volume e organização da rotina do dia da prova."],tags:"Endurance / construção"},
];
const secs=(n:number)=>{const t=Math.round(n), h=Math.floor(t/3600), m=Math.floor(t%3600/60), s=String(t%60).padStart(2,"0");return h?h+":"+String(m).padStart(2,"0")+":"+s:m+":"+s};
function Chevron(){return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 9h11m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5"/></svg>;}
function Wordmark(){return <span className="vr-word" aria-label="Velox Performance"><svg aria-hidden="true" width="34" height="26" viewBox="0 0 34 26"><path d="M0 1h7l7 15L27 1h7L14 26Zm12 0h8l-5 6Z" fill="currentColor"/></svg><b>VELOX</b><small>PERFORMANCE</small></span>}
function Link({base,to,children}: {base:string;to:Page;children:string}){return <a className="vr-link" href={base+"/"+to}>{children}<Chevron/></a>}
const sectors=[
 {name:"Largada",note:"Encontre uma faixa livre antes de tentar ganhar posições.",factor:.2,point:[90,149]},
 {name:"Ponto médio",note:"Compare o relógio com a passagem planejada. Leia o terreno antes de ajustar o ritmo.",factor:.5,point:[322,105]},
 {name:"Chegada",note:"Encerre a simulação no tempo-alvo e compare os pontos de passagem.",factor:1,point:[651,40]},
];
function Home({base}:{base:string}){
 const [distance,setDistance]=useState<Distance>(10);
 const [minutes,setMinutes]=useState(50);
 const [sector,setSector]=useState(1);
 const point=sectors[sector], mark=distance*point.factor;
 const format=(n:number)=>n.toLocaleString("pt-BR",{maximumFractionDigits:3});
 return <>
 <section className="vr-stage" style={{"--vx-route-segment":[.13,.47,.92][sector]} as CSSProperties}>
  <article className="vr-contour" data-sector={sector}>
   <img className="vr-contour-photo" src="/concepts/velox-sprint.webp" alt="Corredora em aceleração em uma pista escura." width="1500" height="1000" fetchPriority="high"/>
   <div className="vr-contour-title"><p className="vr-tech">VELOX / CADERNO DE PROVA</p><h1><span>Leia a</span><span>corrida.</span></h1><p>Escolha uma meta. Veja onde o relógio deve estar em cada trecho.</p></div>
   <svg className="vr-pace-map" viewBox="0 0 710 190" preserveAspectRatio="none" aria-hidden="true">
    <path className="vr-pace-trail" d="M0 168Q50 144 90 149C165 162 231 69 322 105S512 100 651 40L710 29" pathLength="100"/>
    <path className="vr-pace-active" d="M0 168Q50 144 90 149C165 162 231 69 322 105S512 100 651 40L710 29" pathLength="1"/>
    {sectors.map((s,i)=><circle key={s.name} cx={s.point[0]} cy={s.point[1]} r={sector===i?7:4} className={sector===i?"vr-map-live":""}/>)}
   </svg>
   <div className="vr-sector-index" role="group" aria-label="Trecho da prova">{sectors.map((s,i)=><button key={s.name} type="button" aria-pressed={sector===i} onClick={()=>setSector(i)}><span>0{i+1}</span>{s.name}</button>)}</div>
  </article>
  <div className="vr-split-board">
   <div className="vr-split-top"><p className="vr-tech">SIMULAÇÃO / PISTA PLANA</p><span aria-hidden="true">+/-</span></div>
   <fieldset><legend>Distância da prova</legend><div className="vr-split-distance">{distances.slice(0,3).map(d=><button key={d} type="button" aria-pressed={distance===d} onClick={()=>{setDistance(d);setMinutes(normal[d]);}}>{format(d)} km</button>)}</div></fieldset>
   <fieldset><legend>Tempo-alvo</legend><div className="vr-split-steps"><button type="button" aria-label="Reduzir tempo-alvo em um minuto" disabled={minutes===10} onClick={()=>setMinutes(m=>Math.max(m-1,10))}>−</button><span className="vr-split-target">{secs(minutes*60)}</span><button type="button" aria-label="Aumentar tempo-alvo em um minuto" disabled={minutes===420} onClick={()=>setMinutes(m=>Math.min(m+1,420))}>+</button></div></fieldset>
   <div className="vr-split-result" role="status"><p>{point.name} <span>{format(mark)} km</span></p><strong>{secs(minutes*60*point.factor)}</strong><p className="vr-split-sub">{secs(minutes*60/distance)} min/km de média</p><p>{point.note}</p></div>
   <a href={base+"/laboratorio?distancia="+distance+"&minutos="+minutes} className="vr-handoff">Abrir este plano no laboratório <Chevron/></a>
  </div>
 </section>
 <section className="vr-home-lead"><p className="vr-tech">O CADERNO VELOX</p><h2>O tempo final não conta a prova toda.</h2><p>Estudo conceitual de corrida de rua. O simulador supõe ritmo constante e não avalia esforço ou prescreve treino.</p></section>
 <section className="vr-route-list" aria-label="Explore a Velox">{[["programas","01","A estrutura","Compare ciclos fictícios e investigue o objetivo de cada fase."],["corrida","02","O dia da prova","Da primeira faixa livre à última marcação."],["laboratorio","03","A matemática","Converta distância e tempo em passagens."]].map(([to,n,title,desc])=><a key={to} href={base+"/"+to}><span>{n}</span><strong>{title}</strong><p>{desc}</p><Chevron/></a>)}</section>
 </>;
}
function Programs({base}:{base:string}){
 const [plan,setPlan]=useState(0);const [phase,setPhase]=useState(0);const p=plans[plan];
 return <section className="vr-program">
 <header className="vr-program-head"><p className="vr-tech">01 / PLANEJAMENTO</p><h1>Treine por fases.<br/><em>Não por pressa.</em></h1><p>Explore três estruturas fictícias. Cada uma tem uma progressão própria; nenhuma prescreve carga de treino.</p></header>
 <div className="vr-plan-tabs" role="group" aria-label="Escolher programa">{plans.map((p,i)=><button key={p.name} type="button" aria-pressed={plan===i} onClick={()=>{setPlan(i);setPhase(0);}}><span>0{i+1}</span><strong>{p.name}</strong><small>{p.length}</small></button>)}</div>
 <div className="vr-plan-body"><div className="vr-plan-summary"><p className="vr-tech">{p.tags}</p><h2>{p.focus}</h2><p>{p.text}</p><Link base={base} to="laboratorio">Testar um ritmo</Link></div>
 <article className="vr-diagram"><div className="vr-diagram-label"><span>CICLO / {p.length.toUpperCase()}</span><span>FASE {String(phase+1).padStart(2,"0")}/04</span></div>
 <svg viewBox="0 0 420 104" role="img" aria-label="Diagrama das quatro fases do ciclo" preserveAspectRatio="none"><path d="M0 93h420M0 62h420M0 31h420" stroke="#625a51"/><path d="M0 90 53 73 158 54 263 20 368 63 420 83" fill="none" stroke="#f6a795" strokeWidth="2"/><circle cx={(phase+.5)*105} cy={[73,54,20,63][phase]} r="7" fill="#ff573b" stroke="#ffe7d8" strokeWidth="2"/></svg>
 <div className="vr-phase" role="group" aria-label="Escolher fase">{labels.map((l,i)=><button type="button" key={l} aria-pressed={i===phase} onClick={()=>setPhase(i)}>{String(i+1).padStart(2,"0")} <span>{l}</span></button>)}</div>
 <p className="vr-plan-comment" role="status">{p.weeks[phase]}</p></article></div>
 </section>;
}
const stages=[["Largada","Crie espaço.","Antes de tentar ganhar posições, encontre uma faixa livre. O marcador do primeiro trecho ajuda a perceber se a saída está adiantada."],["Prova","Cheque a margem.","No trecho central, compare a passagem com o plano. O relógio complementa a leitura do percurso; não substitui a atenção ao entorno."],["Chegada","Feche o plano.","Observe o último ponto de passagem e o trajeto restante. Guarde a leitura da prova para comparar com a próxima experiência."]];
function Race({base}:{base:string}){
 const [stage,setStage]=useState(0);
 return <section className="vr-race">
 <div className="vr-race-head"><p className="vr-tech">02 / DIÁRIO DE CAMPO</p><h1>O dia da corrida.</h1><p>Um percurso em três atos. Selecione o trecho para ler o que observar em cada ponto.</p></div>
 <figure className="vr-race-photo"><img src="/concepts/velox-climb.webp" alt="Grupo de corredores sobe uma rua de concreto ao amanhecer." width="1500" height="1000" fetchPriority="high"/><figcaption>FIG. 02 — LEITURA DE PROVA / IMAGEM CONCEITUAL</figcaption></figure>
 <div className="vr-race-notes"><svg viewBox="0 0 380 220" role="img" aria-label="Mapa esquemático com três pontos de passagem"><path d="M34 166c30-136 78-114 105-56 23 50 68 65 105 20s51-103 102-92" fill="none" stroke="#decbb9" strokeWidth="19"/><path d="M34 166c30-136 78-114 105-56 23 50 68 65 105 20s51-103 102-92" fill="none" stroke="#9e3729" strokeWidth="2" strokeDasharray="6 6"/>{[[34,166],[216,153],[346,38]].map(([x,y],i)=><g key={x}><circle cx={x} cy={y} r={i===stage?15:9} fill={i===stage?"#ed4c36":"#221c19"}/></g>)}</svg>
 <div><div className="vr-stage-tabs" role="group" aria-label="Escolher trecho da corrida">{stages.map(([l],i)=><button type="button" key={l} aria-pressed={stage===i} onClick={()=>setStage(i)}>{l}</button>)}</div><div className="vr-stage-copy" role="status"><h2>{stages[stage][1]}</h2><p>{stages[stage][2]}</p></div><Link base={base} to="laboratorio">Ver minhas passagens</Link></div></div>
 </section>;
}
const distances=[5,10,21.1,42.195] as const;type Distance=(typeof distances)[number];const normal:Record<Distance,number>={5:25,10:50,21.1:110,42.195:235};
const marks: Record<Distance,number[]>={5:[1,2,3,4,5],10:[2,4,6,8,10],21.1:[5,10,15,20,21.1],42.195:[10,20,30,40,42.195]};
function initialLab(){
 const q=new URLSearchParams(typeof window==="undefined"?"":window.location.search);
 const distance=distances.find(d=>d===Number(q.get("distancia")))||10;
 const value=Number(q.get("minutos"));
 return {distance,minutes:Number.isSafeInteger(value)&&value>=10&&value<=420?value:normal[distance]};
}
function Lab(){
 const [seed]=useState(initialLab);
 const [distance,setDistance]=useState<Distance>(seed.distance);const [minutes,setMinutes]=useState(seed.minutes);const pace=minutes*60/distance;
 return <section className="vr-lab">
 <div className="vr-lab-head"><p className="vr-tech">03 / SIMULADOR</p><h1>O relógio<br/><em>tem um plano.</em></h1><p>Informe a distância e o tempo-alvo. O cálculo divide o tempo total pela distância e assume ritmo constante.</p><p className="vr-lab-note">Dados temporários, sem envio. A previsão não considera terreno, clima ou esforço.</p></div>
 <div className="vr-lab-board">
  <div className="vr-lab-controls"><fieldset><legend>Distância</legend><div className="vr-distance" role="group" aria-label="Escolher distância">{distances.map(d=><button key={d} type="button" aria-pressed={distance===d} onClick={()=>{setDistance(d);setMinutes(normal[d]);}}>{d===42.195?"42,195":d.toLocaleString("pt-BR")} km</button>)}</div></fieldset>
  <fieldset><legend>Tempo-alvo</legend><div className="vr-step"><button type="button" aria-label="Reduzir um minuto" disabled={minutes===10} onClick={()=>setMinutes(m=>Math.max(10,m-1))}>−</button><output aria-live="polite">{secs(minutes*60)}</output><button type="button" aria-label="Aumentar um minuto" disabled={minutes===420} onClick={()=>setMinutes(m=>Math.min(420,m+1))}>+</button></div><label>Ajustar tempo em minutos<input type="range" min={10} max={420} value={minutes} onChange={e=>setMinutes(Number(e.currentTarget.value))}/></label></fieldset></div>
  <div className="vr-readout" role="status"><span>RITMO MÉDIO</span><b>{secs(pace)}<small> /km</small></b></div>
  <table><caption>Passagens acumuladas</caption><thead><tr><th scope="col">Distância</th><th scope="col">Tempo previsto</th></tr></thead><tbody>{marks[distance].map(n=><tr key={n}><th scope="row">{n.toLocaleString("pt-BR")} km</th><td>{secs(n*pace)}</td></tr>)}</tbody></table>
 </div>
 </section>;
}
export default function Velox({page,base}:{page:string;base:string}){
 const current:Page=routes.some(([s])=>s===page)?page as Page:"inicio";const root=base.replace(/\/$/,"");
 return <div className="vr">
  <header className="vr-nav"><a href={root+"/inicio"}><Wordmark/></a><nav aria-label="Navegação Velox">{routes.map(([id,name])=><a key={id} href={root+"/"+id} aria-current={current===id?"page":undefined}>{name}</a>)}</nav></header>
  <main className={"vr-content vr-view-"+current}>{current==="programas"?<Programs base={root}/>:current==="corrida"?<Race base={root}/>:current==="laboratorio"?<Lab/>:<Home base={root}/>}</main>
  <footer className="vr-footer"><Wordmark/><p>Velox Performance é um estudo conceitual da Kubo Web. Nenhum cliente, serviço, treino prescrito ou resultado real é representado.</p></footer>
 </div>
}
