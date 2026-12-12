import { useId, useState } from "react";

const chapters = [
  { key:"architecture", title:"A marca", emphasis:"em escala.", label:"ARQUITETURA / IDENTIDADE", contrast:"Chassi editorial", proof:"Uma proposta clara antes da primeira dobra, com páginas e navegação que sustentam o restante." },
  { key:"sequence", title:"Uma oferta.", emphasis:"Um percurso.", label:"NARRATIVA / CONVERSÃO", contrast:"Sequência de campanha", proof:"Um percurso da promessa inicial à ação, sem misturar ofertas ou competir com o contato." },
  { key:"signal", title:"O clique", emphasis:"é o começo.", label:"MENSURAÇÃO / AQUISIÇÃO", contrast:"Mapa de intenção", proof:"Uma leitura que distingue interesse, visita e oportunidade de negócio, sem confundir clique com venda." },
  { key:"system", title:"Menos atrito.", emphasis:"Mais fluxo.", label:"PRODUTO / ENGENHARIA", contrast:"Sistema em camadas", proof:"Uma tarefa por vez, com estados da interface claros e um protótipo para testar o percurso." },
] as const;

function Plate({ n, selected }: { n:number; selected:number }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g,"");
  const radial=id+"-light";
  return <svg className="service-chapter__plate" viewBox="0 0 680 420" aria-hidden="true" focusable="false">
    <defs><radialGradient id={radial} cx="67%" cy="36%" r="62%"><stop stopColor="currentColor" stopOpacity=".2"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></radialGradient></defs>
    <rect width="680" height="420" fill={"url(#"+radial+")"}/>
    <g fill="none" stroke="currentColor" opacity=".12">{Array.from({length:18},(_,i)=><path key={"x"+i} d={"M"+(i*41)+" 0v420"}/>)}{Array.from({length:12},(_,i)=><path key={"y"+i} d={"M0 "+(i*40)+"h680"}/>)}</g>
    {n===0 ? <g fill="none" stroke="currentColor">
      {[0,1,2].map(i=><g key={i} opacity={selected===i?1:.34} transform={`translate(${64+i*102},${48+i*58})`} strokeWidth={selected===i?2.15:1} className="service-chapter__layer"><rect height="224" width="318" rx="3"/><path d="M0 35H318M22 21h86 M205 21h84M24 62h190M24 91h133m-133 24h100M24 159h76v42H24zM119 159h76v42h-76zM214 159h79v42h-79z"/><path d="M218 63h75v68h-75z" strokeDasharray="4 4"/></g>)}
    </g>:n===1?<g fill="none" stroke="currentColor">
      <path d="M73 255c190 4 274-123 510-111" strokeDasharray="4 8" opacity=".54"/>
      {[0,1,2].map(i=><g key={i} opacity={selected===i?1:.32} transform={`translate(${98+i*172},${241-i*52})`} strokeWidth={selected===i?2.15:1} className="service-chapter__layer"><rect x="-39" y="-94" width="126" height="160" rx="2"/><path d="M-23-72h62m-62 21h90m-90 16h51m-51 22h94m-94 18h62m-62 32h68v16h-68z"/><circle cx="111" cy="-14" r="8"/></g>)}
    </g>:n===2?<g fill="none" stroke="currentColor">
      <path d="M80 275C180 275 195 170 315 185S487 277 594 96M80 289C180 289 195 184 315 199S487 291 594 110M80 303C180 303 195 198 315 213S487 305 594 124" opacity=".58"/>
      {[[150,265],[335,194],[540,188]].map(([x,y],i)=><g key={x} opacity={selected===i?1:.32} strokeWidth={selected===i?2.15:1} className="service-chapter__layer"><circle cx={x} cy={y} r={32+i*5}/><circle cx={x} cy={y} r="8" fill="currentColor"/><path d={`M${x} ${y-46}V70m-34 0h68`} strokeDasharray="4 7"/></g>)}
    </g>:<g fill="none" stroke="currentColor">
      {[0,1,2].map(i=><g key={i} opacity={selected===i?1:.3} transform={`translate(75,${33+i*79})`} strokeWidth={selected===i?2.15:1} className="service-chapter__layer"><path d="M0 133 291 0l223 58-290 133zM0 133v27l224 59 290-132V58M224 191v28"/><path d="m91 124 218-98 98 24-214 98z" strokeDasharray="5 7"/><path d="m148 115 93-41 42 10-92 42z"/><circle cx="346" cy="76" r="10"/></g>)}
    </g>}
  </svg>;
}

export function ServiceChapters({ n, scope }: { n:number; scope:string[] }) {
  const [selected,setSelected] = useState(0);
  const model=chapters[n];
  const id=useId();
  if (!model) return null;
  return <section className={"service-chapter service-chapter--"+model.key} aria-labelledby={id} data-service-chapter={model.key}>
    <div className="service-chapter__copy">
      <p className="service-chapter__eyebrow">02 / {model.label}</p>
      <h2 id={id}>{model.title} <em>{model.emphasis}</em></h2>
      <p>{model.proof}</p>
    </div>
    <figure className="service-chapter__image">
      <Plate n={n} selected={selected}/>
      <figcaption><span>ESTUDO DE ESTRUTURA</span><span>{model.contrast}</span></figcaption>
    </figure>
    <div className="service-chapter__scope">
      <h3>O que está incluído</h3>
      <div className="service-chapter__controls" role="group" aria-label="Explorar etapas da entrega">
        {scope.map((value,index)=><button type="button" key={value} aria-pressed={index===selected} aria-controls={id+"-detail"} onClick={()=>setSelected(index)}><span aria-hidden="true">0{index+1}</span>{value.split("|")[0]}</button>)}
      </div>
      <p id={id+"-detail"} role="status">{scope[selected]?.split("|")[1]}</p>
      <details className="service-chapter__all"><summary>Ver todas as etapas</summary><dl>{scope.map(value=>{const [name,detail]=value.split("|");return <div key={value}><dt>{name}</dt><dd>{detail}</dd></div>})}</dl></details>
    </div>
  </section>;
}
