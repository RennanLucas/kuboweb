import { useId, useState } from "react";
import "./Orbita.css";

const money = (amount: number) => new Intl.NumberFormat("pt-BR", {style:"currency",currency:"BRL",maximumFractionDigits:0}).format(amount);
const pages = [["inicio","Visão geral"],["produto","Produto"],["cenarios","Cenários"],["simulador","Simulador"]] as const;
const situations = [
 { id:"base",index:"01",title:"Operação prevista",caption:"O calendário contratado",context:"Entradas e saídas nas semanas originalmente previstas. Esta é a hipótese de referência.",reading:"Um fim de mês positivo não significa que cada semana está coberta.",payments:[0,24000,0,16000],costs:[6000,11000,9000,7000]},
 { id:"atraso",index:"02",title:"Recebimento em atraso",caption:"O mesmo valor, mais tarde",context:"R$ 24 mil previstos para a segunda semana só entram na quarta. O faturamento do mês não muda; o caixa muda de trajetória.",reading:"O menor saldo revela a pressão que o fechamento esconde.",payments:[0,0,0,40000],costs:[6000,11000,9000,7000]},
 { id:"extra",index:"03",title:"Despesa fora do plano",caption:"Novo custo, mesmo calendário",context:"Uma despesa eventual de R$ 9 mil entra na terceira semana. As outras hipóteses permanecem iguais.",reading:"Separar o evento conserva uma linha de base comparável.",payments:[0,24000,0,16000],costs:[6000,11000,18000,7000]},
] as const;

function projection(index:number, opening:number, scale=100) {
 const { payments,costs }=situations[index];
 let balance=opening;
 return payments.map((value,i)=>{
  const net=value*scale/100-costs[i];
  balance+=net;
  return {week:i+1,incoming:value*scale/100,outgoing:costs[i],net,balance};
 });
}

function Mark(){
 return <svg viewBox="0 0 40 40" width="38" height="38" fill="none" aria-hidden="true">
  <path d="M7 36V6h7v24c0 3 2 6 5 6H7Z" fill="currentColor"/>
  <path d="M18 5h8a10 10 0 0 1 0 20h-8v-7h8a3 3 0 0 0 0-6h-8V5Z" fill="currentColor"/>
  <path d="m19 30 14-5v7l-11 4a4 4 0 0 1-3-6Z" fill="currentColor"/>
 </svg>;
}

function Arrow({diagonal=false}:{diagonal?:boolean}) {return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" aria-hidden="true"><path d={diagonal?"M6 18 18 6M7 6h11v11":"M4 12h15m-6-6 6 6-6 6"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;}

const start=18000;
const operations=[
 ["Calendário","Vencimentos antes dos totais.","Organize as datas de entrada e saída num único eixo. O que ainda não aconteceu fica separado do saldo inicial."],
 ["Hipóteses","Mude uma premissa por vez.","Duplique o cenário de referência para isolar um atraso ou custo extra. As outras premissas ficam visíveis."],
 ["Decisões","Leia o intervalo inteiro.","Compare saldo final, menor saldo e as semanas que explicam a diferença. A ferramenta mostra condições, não recomenda ações."],
] as const;

function Curve({balances, startBalance,caption}:{balances:number[],startBalance:number,caption:string}){
 const id=useId().replace(/:/g,"");
 const graph=[startBalance,...balances];
 const low=Math.min(0,...graph), high=Math.max(30000,...graph);
 const y=(v:number)=>148-((v-low)/(high-low))*121;
 const p=graph.map((v,i)=>[42+i*122,y(v)]);
 const path=p.map(([x,z],i)=>(i?"L":"M")+x+" "+z).join(" ");
 return <figure className="ob2-curve">
  <figcaption>{caption}</figcaption>
  <svg viewBox="0 0 566 194" role="img" aria-label={graph.map((n,i)=>(i?"Semana "+i:"Saldo inicial")+": "+money(n)).join("; ")}>
   <defs><linearGradient id={id} x2="0" y2="1"><stop stopColor="#adce2d" stopOpacity=".34"/><stop offset="1" stopColor="#adce2d" stopOpacity=".02"/></linearGradient></defs>
   {[24,65,106,148].map(n=><line x1="42" x2="530" y1={n} y2={n} key={n} stroke="#b9beb0" strokeDasharray="2 4" opacity=".7"/>)}
   <line x1="42" x2="530" y1={y(0)} y2={y(0)} stroke="#777e6e" opacity=".65"/>
   <path d={path+" L530 148H42Z"} fill={"url(#"+id+")"}/>
   <path d={path} fill="none" stroke="#345023" strokeWidth="2.7"/>
   {p.map(([x,z],i)=><g key={x}><circle cx={x} cy={z} r="3.4" fill="#d2ef6a" stroke="#345023" strokeWidth="1.5"/><text x={x} y="173" textAnchor="middle" fontSize="12" fill="#455142">{i?"S"+i:"Início"}</text></g>)}
  </svg>
 </figure>;
}

const markers=["Abertura","Sem. 01","Sem. 02","Sem. 03","Sem. 04"] as const;
const defaultProjection=[start,...projection(0,start).map(x=>x.balance)];
const sets=[
 {id:"atraso",name:"Recebimento adiado",externalId:1},
 {id:"extra",name:"Custo imprevisto",externalId:2},
] as const;

function ForecastInstrument({base}:{base:string}){
 const [scenario,setScenario]=useState(0);
 const [week,setWeek]=useState(3);
 const [showTable,setShowTable]=useState(false);
 const uid=useId().replace(/:/g,"");
 const alternative=sets[scenario];
 const sequence=projection(alternative.externalId,start);
 const baseRows=projection(0,start);
 const speculative=[start,...sequence.map(x=>x.balance)];
 const baseValue=defaultProjection[week];
 const caseValue=speculative[week];
 const delta=caseValue-baseValue;
 const deltaFormat=(n:number)=>(n>0?"+ ":n<0?"− ":"")+money(Math.abs(n));
 const x=(i:number)=>52+i*132;
 const y=(amount:number)=>193-((amount+10000)/40000)*168;
 const path=(series:number[])=>series.map((n,i)=>(i?"L":"M")+x(i)+" "+y(n)).join(" ");
 const area=path(defaultProjection)+" "+[...speculative].reverse().map((n,i)=>"L"+x(4-i)+" "+y(n)).join(" ")+" Z";
 const refName="Plano original";
 return <section className="ob3-instrument" aria-labelledby={uid+"-title"}>
   <div className="ob3-amplitude"><div><p className="ob2-label">ÓRBITA / LAB. 01</p><h2 id={uid+"-title"}>Ensaio de caixa</h2></div><span>04 SEMANAS <b>·</b> BRL SIMULADO</span></div>
   <fieldset className="ob3-switch"><legend>O que muda no plano?</legend><div>{sets.map((item,i)=><label key={item.id}><input name={uid+"-scenario"} type="radio" checked={i===scenario} onChange={()=>setScenario(i)}/><span>{item.name}</span></label>)}</div></fieldset>
   <div className="ob3-scope">
    <figure className="ob3-auditor">
     <figcaption><span><i/> {refName}</span><span><i/> {alternative.name}</span></figcaption>
     <svg viewBox="0 0 620 214" role="img" aria-labelledby={uid+"-chart"}><title id={uid+"-chart"}>{refName} e {alternative.name}: {markers.map((m,i)=>m+", "+money(defaultProjection[i])+" e "+money(speculative[i])).join("; ")}.</title>
      <defs><pattern id={uid+"-hatch"} width="8" height="8" patternUnits="userSpaceOnUse"><path d="M-2 2 2-2M0 8 8 0M6 10 10 6" stroke="#bad667" strokeWidth="1" opacity=".39"/></pattern></defs>
      {[30000,20000,10000,0,-10000].map(n=><g key={n}><line x1="52" x2="580" y1={y(n)} y2={y(n)} stroke={n===0?"#d9ddca":"#46503f"} strokeWidth={n===0?1.4:1} strokeDasharray={n===0?undefined:"3 5"}/><text x="45" y={y(n)+4} textAnchor="end" fill={n===0?"#e2e9d3":"#bec7b7"} fontSize="13">{n/1000} mil</text></g>)}
      <path d={area} fill={"url(#"+uid+"-hatch)"}/>
      <rect x={x(week)-15} y="25" height="168" width="30" rx="2" fill="#d4ed7630"/>
      <line x1={x(week)} x2={x(week)} y1="25" y2="193" stroke="#e4f09d" opacity=".8" strokeDasharray="4 3"/>
      <path d={path(defaultProjection)} fill="none" stroke="#eaeee3" strokeWidth="2.4" strokeDasharray="6 6"/>
      <path d={path(speculative)} fill="none" stroke="#d4ed76" strokeWidth="3.1" strokeLinejoin="round"/>
      {speculative.map((n,i)=><circle key={i} cx={x(i)} cy={y(n)} r={i===week?6:3.4} fill={i===week?"#e5f78f":"#1e271d"} stroke="#d4ed76" strokeWidth="2"/>)}
      <circle cx={x(week)} cy={y(baseValue)} r="4.8" fill="#1c251a" stroke="#f5f7ed" strokeWidth="2"/>
     </svg>
     <div className="ob3-scrubber">
       <label htmlFor={uid+"-week"}>Semana em foco</label>
       <input id={uid+"-week"} type="range" min="0" max="4" step="1" value={week} onChange={e=>setWeek(Number(e.target.value))} aria-valuetext={markers[week]}/>
       <div aria-hidden="true">{markers.map((m,i)=><span key={m} data-active={week===i||undefined}>{m}</span>)}</div>
     </div>
    </figure>
    <div className="ob3-annotation" aria-live="polite" aria-atomic="true">
      <p className="ob2-label">LEITURA / {markers[week]}</p>
      <p className="ob3-counter">{money(caseValue)}</p>
      <p>{week===0?"O ponto de partida é igual nas duas projeções.":caseValue<0?"O saldo projetado cruza a linha de zero nesta semana.":delta===0?"Os dois trajetos chegam ao mesmo saldo nesta semana.":"Saldo projetado após os movimentos desta semana."}</p>
      <dl><div><dt>{refName}</dt><dd>{money(baseValue)}</dd></div><div><dt>Diferença</dt><dd>{deltaFormat(delta)}</dd></div></dl>
      {week>0&&<p className="ob3-causes">No cenário alternativo: entram {money(sequence[week-1].incoming)} e saem {money(sequence[week-1].outgoing)}.</p>}
    </div>
   </div>
   <div className="ob3-instrument-tail">
     <button className="ob3-table-trigger" type="button" aria-expanded={showTable} aria-controls={uid+"-breakdown"} onClick={()=>setShowTable(!showTable)}>{showTable?"Ocultar tabela de leitura":"Ver os números da projeção"} <span aria-hidden="true">{showTable?"−":"+"}</span></button>
     <a href={base+"/simulador?cenario="+alternative.id}>Editar premissas no simulador <Arrow diagonal/></a>
   </div>
   <div id={uid+"-breakdown"} className="ob3-breakdown" hidden={!showTable}>
    <table><caption>Saldo ao fim de cada semana, comparado ao plano original</caption><thead><tr><th scope="col">Intervalo</th><th scope="col">Original</th><th scope="col">Alternativo</th><th scope="col">Diferença</th></tr></thead><tbody>{baseRows.map((r,i)=><tr key={r.week}><th scope="row">{markers[i+1]}</th><td>{money(r.balance)}</td><td>{money(speculative[i+1])}</td><td>{deltaFormat(speculative[i+1]-r.balance)}</td></tr>)}</tbody></table>
   </div>
 </section>;
}

function Home({base}:{base:string}){
 return <>
  <div className="ob3-opening">
   <div className="ob3-opening-text">
    <p className="ob2-label"><i/> ÓRBITA FINTECH <span>ESTUDO DE PRODUTO</span></p>
    <div><h1>Onde o caixa<br/>muda de rumo.</h1><p>Teste uma mudança no calendário e siga o saldo semana a semana. Um mês que fecha no positivo ainda pode ter uma semana no vermelho.</p></div>
   </div>
   <ForecastInstrument base={base}/>
  </div>
  <section className="ob3-method" aria-labelledby="orbita-method-title">
   <figure className="ob3-method-art"><img src="/concepts/orbita-clearinghouse.webp" alt="Escadaria em metal e vidro translúcido num átrio de pedra, imagem conceitual da Órbita" srcSet="/concepts/orbita-clearinghouse-610.webp 610w, /concepts/orbita-clearinghouse.webp 1100w" sizes="(max-width: 760px) 100vw, 45vw" width="1100" height="1374" loading="lazy" decoding="async"/><figcaption>ESTUDO DE LUZ / CAMINHOS FORA DO EIXO</figcaption></figure>
   <div className="ob3-method-note"><p className="ob2-label">O método / 01</p><h2 id="orbita-method-title">Primeiro a data.<br/>Depois o total.</h2><p>O ponto de partida é um caixa fictício de R$ 18 mil. Alteramos apenas o momento da entrada ou o valor de uma despesa, mantendo o restante do calendário.</p>
    <div><a href={base+"/produto"}>Conhecer o mapa operacional <Arrow/></a><a href={base+"/cenarios"}>Ler o caderno de cenários <Arrow/></a></div>
   </div>
  </section>
 </>;
}

function Product({base}:{base:string}){
 const [step,setStep]=useState(0);
 const links=["Calendário de caixa","Comparação","Resumo de decisão"];
 return <>
  <section className="ob2-product-intro"><p className="ob2-label"><span/> Produto / mapa operacional</p><h1>Onde o planejamento encontra o calendário.</h1><p>Três momentos, uma hipótese registrada. Explore a mesa de trabalho, sem dados bancários nem integrações reais.</p></section>
  <section className="ob2-product-work" aria-label="Demonstração das etapas do produto">
   <div className="ob2-product-nav"><p>WORKSPACE / 01—03</p><div role="group" aria-label="Etapas do produto">{links.map((x,i)=><button key={x} type="button" aria-pressed={i===step} onClick={()=>setStep(i)}><span>{String(i+1).padStart(2,"0")}</span>{x}<Arrow/></button>)}</div></div>
   <div className="ob2-product-screen" key={step}><p className="ob2-label">{operations[step][0]}</p><h2>{operations[step][1]}</h2><p>{operations[step][2]}</p>
    {step===0?<div className="ob2-app-calendar">{projection(0,start).map(x=><div key={x.week}><small>Semana {x.week}</small><span>Entradas <strong>{money(x.incoming)}</strong></span><span>Saídas <strong>{money(x.outgoing)}</strong></span></div>)}</div>:
     step===1?<table className="ob2-table"><thead><tr><th>Hipótese</th><th>Menor saldo semanal</th></tr></thead><tbody>{situations.slice(0,2).map((x,i)=><tr key={x.id}><th scope="row">{x.title}</th><td>{money(Math.min(...projection(i,start).map(y=>y.balance)))}</td></tr>)}</tbody></table>:
     <div className="ob2-product-statement"><small>O indicador em foco</small><strong>Menor saldo</strong><p>A posição final não substitui a leitura do vale no meio do ciclo.</p></div>}
   </div>
  </section>
  <section className="ob2-product-foot"><h2>Experimente com números fictícios.</h2><a className="ob2-solid" href={base+"/simulador"}>Abrir o simulador <Arrow diagonal/></a></section>
 </>;
}

function Scenarios({base}:{base:string}){
 const [chosen,setChosen]=useState(1);
 const data=situations[chosen];
 const rows=projection(chosen,start);
 return <>
  <section className="ob2-scenario-intro"><p className="ob2-label"><span/> Experimentos / três hipóteses</p><h1>O saldo conta só metade da história.</h1><p>Escolha uma situação. Compare a hipótese com o calendário original usando o mesmo saldo de abertura de R$ 18 mil.</p></section>
  <section className="ob2-scenario-sheet" aria-label="Comparador de cenários">
   <div className="ob2-scenario-selector" role="group" aria-label="Hipóteses operacionais">{situations.map((x,i)=><button key={x.id} type="button" aria-pressed={i===chosen} onClick={()=>setChosen(i)}><small>{x.index}</small><span>{x.title}</span></button>)}</div>
   <div className="ob2-scenario-layout">
    <article className="ob2-scenario-story" key={chosen}><p className="ob2-label">{data.caption}</p><h2>{data.title}</h2><p>{data.context}</p><blockquote>{data.reading}</blockquote><a href={base+"/simulador?cenario="+data.id}>Editar no simulador <Arrow diagonal/></a></article>
    <Curve balances={rows.map(x=>x.balance)} startBalance={start} caption={"04 semanas / "+data.title}/>
   </div>
   <div className="ob2-scenario-results" role="status"><div><small>Fechamento</small><strong>{money(rows[3].balance)}</strong></div><div><small>Menor saldo semanal</small><strong>{money(Math.min(...rows.map(x=>x.balance)))}</strong></div></div>
  </section>
 </>;
}

function Simulator({base}:{base:string}){
 const [choice,setChoice]=useState(()=>{const name=typeof location!=="undefined"?new URLSearchParams(location.search).get("cenario"):null;const n=situations.findIndex(x=>x.id===name);return Math.max(0,n);});
 const [balance,setBalance]=useState(start);
 const [scale,setScale]=useState(100);
 const rows=projection(choice,balance,scale);
 const result=rows[rows.length-1]?.balance??balance;
 const low=Math.min(...rows.map(x=>x.balance));
 const sourceId=useId();
 return <>
  <section className="ob2-sim-intro"><p className="ob2-label"><span/> Laboratório / dados fictícios</p><h1>Simulador de caixa.</h1><p>Ajuste três premissas e confira o efeito nas quatro semanas. Não é necessário cadastro e os valores não são enviados.</p></section>
  <section className="ob2-simulator" aria-labelledby={sourceId}>
   <div className="ob2-sim-input"><h2 id={sourceId}>Premissas</h2>
    <label>Cenário<select value={choice} onChange={e=>setChoice(Number(e.target.value))}>{situations.map((x,i)=><option value={i} key={x.id}>{x.title}</option>)}</select></label>
    <label>Saldo inicial <output>{money(balance)}</output><input type="range" min="0" max="60000" step="500" value={balance} onChange={e=>setBalance(Number(e.target.value))} aria-valuetext={money(balance)}/></label>
    <label>Recebimentos previstos <output>{scale}%</output><input type="range" min="60" max="130" step="5" value={scale} onChange={e=>setScale(Number(e.target.value))} aria-valuetext={scale+" por cento"}/></label>
    <button type="button" onClick={()=>{setChoice(0);setBalance(start);setScale(100);}}>Voltar aos valores iniciais</button>
    <p>{situations[choice].context}</p>
   </div>
   <div className="ob2-sim-output">
    <div className="ob2-sim-metrics" role="status"><div><small>Saldo final</small><strong>{money(result)}</strong></div><div><small>Menor saldo semanal</small><strong>{money(low)}</strong></div></div>
    <Curve balances={rows.map(x=>x.balance)} startBalance={balance} caption="Trajetória projetada do caixa"/>
    <div className="ob2-table-wrap"><table className="ob2-table"><caption>Valores por semana</caption><thead><tr><th scope="col">Semana</th><th scope="col">Entradas</th><th scope="col">Saídas</th><th scope="col">Saldo</th></tr></thead><tbody>
     {rows.map(x=><tr key={x.week}><th scope="row">{String(x.week).padStart(2,"0")}</th><td>{money(x.incoming)}</td><td>{money(x.outgoing)}</td><td>{money(x.balance)}</td></tr>)}
    </tbody></table></div>
    <p className="ob2-formula">Saldo de cada semana = saldo anterior + recebimentos do cenário ajustados pelo percentual escolhido − despesas. O menor saldo considera os quatro fechamentos semanais.</p>
   </div>
  </section>
  <p className="ob2-sim-back"><a href={base+"/cenarios"}>Voltar ao caderno de cenários <Arrow/></a></p>
 </>;
}

export default function Orbita({page,base}:{page:string;base:string}){
 const active=pages.some(([key])=>key===page)?page:"inicio";
 const content=active==="produto"?<Product base={base}/>:active==="cenarios"?<Scenarios base={base}/>:active==="simulador"?<Simulator base={base}/>:<Home base={base}/>;
 return <div className="ob2" data-page={active}>
  <a className="ob2-skip" href="#orbita-main">Pular para o conteúdo</a>
  <header className="ob2-header"><a className="ob2-brand" href={base+"/inicio"} aria-label="Órbita, início"><Mark/><span>órbita<small>CAIXA OPERACIONAL</small></span></a>
   <nav aria-label="Navegação Órbita">{pages.map(([key,label])=><a key={key} href={base+"/"+key} aria-current={active===key?"page":undefined}>{label}</a>)}</nav>
   <div className="ob2-flag"><i/> ESTUDO CONCEITUAL</div>
  </header>
  <main id="orbita-main">{content}</main>
  <footer className="ob2-footer"><div><Mark/><span>Órbita / Estudo independente da Kubo Web</span></div><p>Protótipo conceitual com dados fictícios. Não executa operações financeiras nem oferece recomendações.</p><a href={base+"/inicio"}>Início <Arrow diagonal/></a></footer>
 </div>;
}
