import { useId, useState } from "react";
import "./Velox.css";

const distances = [5, 10, 21.1] as const;
const defaultMinutes: Record<(typeof distances)[number], number> = {5: 25, 10: 50, 21.1: 110};
const clock = (seconds:number) => {
  const s=Math.round(seconds), h=Math.floor(s/3600), m=Math.floor(s%3600/60);
  return (h ? h+":"+String(m).padStart(2,"0") : String(m)) + ":" + String(s%60).padStart(2,"0");
};
function Mark(){
 return <svg aria-hidden="true" viewBox="0 0 36 26" width="36" height="26"><path fill="currentColor" d="M0 1h9l7 13L27 1h9L15 26ZM19 1h5l-7 8-2-4Z"/></svg>;
}
function RunningPlate(){
 const uid=useId();
 const tex=uid+"tex",paint=uid+"paint",skin=uid+"skin",face=uid+"face",light=uid+"light";
 return <svg className="vx-plate" viewBox="0 0 800 650" role="img" aria-labelledby={uid+"runner"} preserveAspectRatio="xMidYMid meet">
  <title id={uid+"runner"}>Ilustração original de uma corredora em aceleração, sobre linhas de pista</title>
  <defs>
   <linearGradient id={paint} x1="0" x2="1" y2="1"><stop stopColor="#fdf5dc"/><stop offset=".43" stopColor="#bab19e"/><stop offset="1" stopColor="#484335"/></linearGradient>
   <linearGradient id={skin} x1="0" x2=".8" y2="1"><stop stopColor="#fff0d2"/><stop offset=".47" stopColor="#c3a492"/><stop offset="1" stopColor="#725144"/></linearGradient>
   <linearGradient id={face} x1="0" x2="1" y2=".45"><stop stopColor="#805e53"/><stop offset=".6" stopColor="#c7a48c"/><stop offset="1" stopColor="#f3cfac"/></linearGradient>
   <radialGradient id={light} cx=".55" cy=".47" r=".55"><stop stopColor="#ff7643" stopOpacity=".8"/><stop offset="1" stopColor="#cb301d" stopOpacity="0"/></radialGradient>
   <pattern id={tex} width="6" height="5" patternUnits="userSpaceOnUse"><path d="M0 5h6M2 2h1" stroke="#fff0d4" strokeOpacity=".22" fill="none"/></pattern>
  </defs>
  <g className="vx-track">
   <path fill="#f34a29" d="M144 209 801 34v453L55 579Z"/>
   <path fill={`url(#${light})`} d="M0 0h800v650H0z"/>
   <path fill={`url(#${tex})`} opacity=".7" d="M144 209 801 34v453L55 579Z"/>
   <g fill="none" stroke="#17150f" strokeOpacity=".56"><path d="m7 537 791-97M64 494 736 384M178 434 800 310M124 388 762 240M212 319 800 156M256 255 800 88"/><circle cx="561" cy="306" r="177"/><circle cx="561" cy="306" r="218" strokeDasharray="2 8"/></g>
   <path d="M104 572 707 444M85 333l184-46M598 115l168-46" stroke="#f9d9ad" strokeWidth="2" fill="none"/>
  </g>
  <g className="vx-athlete" stroke="#231e14" strokeLinejoin="round" strokeWidth="2.6">
   <path fill="#3b3127" d="M394 335c-40 60-63 86-89 102l-135 59-17 22-46 13-25-5-5-9 31-19 22-34 20-10 37-1 101-57c22-32 48-72 77-91z"/>
   <path fill="#d8cbaa" d="m149 459 17 25-17 26-37 15-27-1-5-9 29-20 22-34z"/>
   <path fill="#a9806e" d="M455 331c23 8 59 26 86 48 12 10 15 24 5 40l-102 109-13 31-32 14-43-2-8-11 40-19 23-32 81-105-111-34z"/>
   <path fill="#ede0c0" d="m388 540 18 3 14 10 15-4-5 18-28 14-48-2-9-10 3-9 29-12z"/>
   <path fill={`url(#${skin})`} d="m476 216 63 39 75-63 13-31 30-17 21 7 4 8-11 7-15 1-25 46-70 86-26 9-93-46z"/>
   <path fill="#151610" d="M494 175c-28-35-8-62 20-75 25-12 58-3 68 16l-5 24-64 36z"/>
   <path fill="#171610" d="M514 107c-34-37-74-13-109 7 13-1 47-4 74 14-33 16-76 35-121 32 37 21 108 18 150-19z"/>
   <path fill={`url(#${face})`} d="M529 118c19-12 43-11 55 5l1 20 12 13-13 5-3 17-14 12-20-8-25 34-37-32 22-22-2-24z"/>
   <path fill="none" stroke="#714d40" d="m568 149 12-3m-2 19 9 1m-60-19-6-4-7 7 7 10 6-1m17 23 9-2"/>
   <path fill={`url(#${paint})`} d="M490 181c33-6 50 13 58 40-6 24-32 54-55 66l-47 35-53 27-53-43c24-12 48-35 61-56 22-40 52-63 89-69z"/>
   <path fill="#1e221b" d="M446 311c13 6 30 17 33 30l-30 36-49 9-13-21-44 17-23-27 22-50 44 17 23-8 11 8z"/>
   <path fill="#ed5b38" d="m354 316 15 6-24 52-13-10zm61 39 14 25-20 4-19-21z"/>
   <path fill={`url(#${skin})`} d="M480 199c23 3 35 28 21 46l-35 46-38 17-79-37-34-6-29-17-1-7 13-6 27 3 32 9 76 14 24-51z"/>
   <path fill="none" stroke="#78584a" d="M499 241c-27 20-56 39-72 47l-73-27m-7-12-19-10m-22 3 17 7m332-89 13-6"/>
   <path fill="none" stroke="#ebddbf" strokeWidth="1.5" d="M475 184c18 12 36 34 33 55m-4 28-44 33m-108 6 25 9m-199 166 118-45m160 91 84-99m-181 245 54-8"/>
   <path stroke="#25231a" d="m450 229 18-10-7 18 18-6-28 23 7-15-17 6z"/>
  </g>
  <g fill="#f6dabb" fontFamily="monospace" fontSize="11" letterSpacing="2"><text x="585" y="605">VELOCIDADE / 01</text><text x="104" y="379">FASE / IMPULSO</text></g>
 </svg>;
}

export default function Velox(){
 const [distance,setDistance]=useState<(typeof distances)[number]>(10);
 const [minutes,setMinutes]=useState(50);
 const [splits,setSplits]=useState(false);
 const pace=minutes*60/distance;
 const segments=distance===21.1?[5,10,15,20,21.1]:distance===10?[2,4,6,8,10]:[1,2,3,4,5];
 const heading=useId();
 return <div className="vx">
  <header className="vx-header"><a href="#vx-inicio" className="vx-brand"><Mark/><b>VELOX</b><span>PERFORMANCE</span></a>
   <nav aria-label="Navegação Velox"><a href="#vx-metodo">Método</a><a href="#vx-ritmo">Simular ritmo <span aria-hidden="true">↗︎</span></a></nav>
  </header>
  <section className="vx-hero" id="vx-inicio" aria-labelledby={heading}>
   <div className="vx-hero-copy"><p className="vx-label"><span/> ESTUDO DE MARCA · CORRIDA DE RUA</p>
    <h1 id={heading}>RITMO É<br/> UMA <em>DECISÃO.</em></h1>
    <p>A meta é sua. Descubra quanto tempo cada quilômetro precisa levar para chegar até ela.</p>
    <a className="vx-button" href="#vx-ritmo">Simular meu ritmo <span aria-hidden="true">↘︎</span></a>
   </div>
   <figure className="vx-figure"><RunningPlate/><figcaption><span>FIG. 01 — IMPULSO</span><span>ARTE ORIGINAL / VELOX</span></figcaption></figure>
  </section>
  <section className="vx-signal" aria-label="Fundamentos do simulador"><span><i>01</i> DISTÂNCIA</span><span><i>02</i> TEMPO-ALVO</span><span><i>03</i> RITMO</span><span><i>04</i> PARCIAIS</span></section>
  <section className="vx-method" id="vx-metodo">
   <p className="vx-label">/ O MÉTODO</p>
   <h2>DIVIDA A PROVA.<br/>LEIA O RITMO.</h2>
   <p>Em vez de olhar só o tempo final, veja os pontos de passagem. A simulação usa ritmo constante em pista plana. Ela não prevê o esforço, a altimetria ou o desempenho real.</p>
  </section>
  <section className="vx-lab" id="vx-ritmo" aria-labelledby="vx-lab-title">
   <div className="vx-lab-copy"><p className="vx-label">/ LABORATÓRIO DE RITMO</p><h2 id="vx-lab-title">DO ALVO<br/> AO KM.</h2><p>Escolha a distância. Ajuste o tempo total. O simulador recalcula o ritmo e as parciais.</p></div>
   <div className="vx-console">
     <fieldset><legend>01 / Distância</legend><div className="vx-distances">{distances.map(d=><button key={d} type="button" aria-pressed={distance===d} onClick={()=>{setDistance(d);setMinutes(defaultMinutes[d]);}}>{d.toLocaleString("pt-BR")} km</button>)}</div></fieldset>
     <fieldset><legend>02 / Tempo-alvo</legend><div className="vx-time">
       <button type="button" aria-label="Reduzir tempo-alvo em um minuto" onClick={()=>setMinutes(m=>Math.max(10,m-1))} disabled={minutes===10}>−</button>
       <output aria-live="polite" aria-label="Tempo total">{clock(minutes*60)} <small>total</small></output>
       <button type="button" aria-label="Aumentar tempo-alvo em um minuto" onClick={()=>setMinutes(m=>Math.min(240,m+1))} disabled={minutes===240}>+</button>
     </div>
     <label className="vx-range"><span>Ajuste de tempo em minutos</span><input aria-label="Ajuste de tempo em minutos" type="range" min="10" max="240" value={minutes} onChange={e=>setMinutes(Number(e.currentTarget.value))} /></label></fieldset>
     <div className="vx-result" role="status"><span>Ritmo médio</span><strong>{clock(pace)}<small> /km</small></strong></div>
     <button className="vx-toggle" type="button" aria-expanded={splits} aria-controls="vx-splits-table" onClick={()=>setSplits(v=>!v)}>{splits?"Ocultar parciais":"Ver parciais"} <span aria-hidden="true">{splits?"−":"+"}</span></button>
     <div id="vx-splits-table" hidden={!splits}><table><caption className="vx-sr">Passagens acumuladas no ritmo escolhido</caption><thead><tr><th scope="col">Distância</th><th scope="col">Tempo acumulado</th></tr></thead><tbody>{segments.map(km=><tr key={km}><th scope="row">{km.toLocaleString("pt-BR")} km</th><td>{clock(km*pace)}</td></tr>)}</tbody></table></div>
   </div>
  </section>
  <footer className="vx-footer"><div className="vx-brand"><Mark/><b>VELOX</b><span>PERFORMANCE</span></div><p>Protótipo conceitual da Kubo Web. Não é cliente real, produto comercial ou orientação de treino.</p></footer>
 </div>;
}
