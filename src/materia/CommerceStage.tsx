import {useEffect,useId,useRef,useState} from "react";

const steps=["Vitrine","Sacola","Entrega"] as const;
const finish=["Nogueira","Carvalho"] as const;

export function CommerceStage() {
  const title=useId(),panel=useId(),[step,setStep]=useState(0),[variant,setVariant]=useState<(typeof finish)[number]>(finish[0]),[units,setUnits]=useState(0),[message,setMessage]=useState("");
  const heading=useRef<HTMLHeadingElement>(null), moveFocus=useRef(false);
  useEffect(()=>{if(moveFocus.current){moveFocus.current=false;heading.current?.focus();}},[step]);
  function choose(index:number, focus=false) {
    moveFocus.current=focus;
    setStep(index);
    setMessage("");
  }
  return <section className="commercial-spread" aria-labelledby={title}>
    <div className="commercial-spread__intro">
      <p>01 / COMÉRCIO EM CENA</p>
      <h2 id={title}>Do olhar <em>ao pedido.</em></h2>
      <p>Explore uma vitrine de exemplo, escolha o acabamento e veja como a sacola e a revisão do pedido se encaixam na mesma experiência.</p>
      <strong>Demonstração interativa. Nenhuma compra é realizada.</strong>
    </div>
    <div className="commerce-frame">
      <div className="commerce-frame__mast"><span>forma.</span><span>OBJETOS COM PRESENÇA</span></div>
      <div className="commerce-frame__steps" role="group" aria-label="Etapas da demonstração comercial">
        {steps.map((label,index)=><button type="button" key={label} aria-controls={panel} aria-pressed={step===index} onClick={()=>choose(index)}><span aria-hidden="true">0{index+1}</span>{label}</button>)}
      </div>
      <div id={panel} className="commerce-frame__scene" data-scene={step}>
        {step===0?<><figure className="commerce-art"><img src="/materia/cases/forma-f01.webp" width="1440" height="960" alt="Poltrona conceitual da Forma, com estrutura metálica e acabamento de madeira" loading="lazy" decoding="async"/><figcaption>FIG. 01 / ESTUDO CONCEITUAL</figcaption></figure>
          <div className="commerce-frame__reading"><p>EDIÇÃO 01</p><h3 ref={heading} tabIndex={-1}>Poltrona F–01</h3><label>Acabamento para a demonstração<select value={variant} onChange={e=>setVariant(e.target.value as (typeof finish)[number])}>{finish.map(v=><option key={v}>{v}</option>)}</select></label><button type="button" onClick={()=>{setUnits(1);choose(1,true);setMessage("Poltrona adicionada à sacola de demonstração.");}}>Adicionar à sacola</button></div></>
        :step===1?<div className="commerce-frame__reading commerce-frame__reading--wide"><p>SELEÇÃO / 02</p><h3 ref={heading} tabIndex={-1}>A sua sacola</h3>{units>0?<><dl><div><dt>Poltrona F–01</dt><dd>{variant} · {units} {units===1?"unidade":"unidades"}</dd></div></dl><div className="commerce-quantity" role="group" aria-label="Quantidade"><button type="button" aria-label="Diminuir quantidade" onClick={()=>{if(units===1)heading.current?.focus();setUnits(n=>Math.max(0,n-1));}}>−</button><span aria-live="polite">{units}</span><button type="button" aria-label="Aumentar quantidade" disabled={units>=3} onClick={()=>setUnits(n=>Math.min(3,n+1))}>+</button></div><button type="button" onClick={()=>choose(2,true)}>Revisar entrega</button></>:<><p>Sua sacola está vazia.</p><button type="button" onClick={()=>choose(0,true)}>Ver vitrine</button></>}</div>
        :<div className="commerce-frame__reading commerce-frame__reading--wide"><p>REVISÃO / 03</p><h3 ref={heading} tabIndex={-1}>Antes de finalizar</h3>{units>0?<><dl><div><dt>Pedido de exemplo</dt><dd>{units} × Poltrona F–01 · {variant}</dd></div><div><dt>Entrega</dt><dd>Simulação, sem endereço ou pagamento.</dd></div></dl><button type="button" onClick={()=>choose(1,true)}>Voltar à sacola</button></>:<><p>Adicione um item para ver o resumo da entrega.</p><button type="button" onClick={()=>choose(0,true)}>Ver vitrine</button></>}</div>}
      </div>
      <div className="commerce-frame__credit"><span>PROTÓTIPO / FORMA</span><span>SEM PAGAMENTO</span></div>
      <p className="sr-only" role="status">{message}</p>
    </div>
  </section>;
}

export function CareTimeline({items}:{items:string[][]}) {
  const title=useId();
  return <section className="care-timeline" aria-labelledby={title}>
    <div className="care-timeline__lead"><p>02 / DEPOIS DA ESTREIA</p><h2 id={title}>Seu site continua <em>em movimento.</em></h2><p>Na manutenção, o que precisa mudar fica separado do que mantém o site funcionando.</p></div>
    <ol>{items.map(([name,detail],index)=><li key={name}><span aria-hidden="true">0{index+1}</span><div><h3>{name}</h3><p>{detail}</p></div></li>)}</ol>
  </section>;
}
