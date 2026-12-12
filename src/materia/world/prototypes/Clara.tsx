import {useState} from "react";
import "./Clara.css";

type Props={page:string;base:string};
const nav=[["inicio","Início"],["atendimento","Atendimento"],["consultorio","Consultório"],["agendar","Agendar"]] as const;
const image="/concepts/clara-sala.webp", detail="/concepts/clara-detalhe.webp";
const modes:ReadonlyArray<{id:string;name:string;copy:string;days:ReadonlyArray<readonly [string,...string[]]>}>=[
 {id:"presencial",name:"Presencial",copy:"Um horário reservado para você chegar, se acomodar e conversar. O endereço deste consultório é fictício.",days:[["Terça","10:30","15:00"],["Quinta","09:00","17:30"]]},
 {id:"online",name:"Por vídeo",copy:"Uma conversa reservada por vídeo. Este site conceitual não abre chamadas nem envia links.",days:[["Segunda","09:30","16:30"],["Quarta","11:00","18:00"]]},
] as const;
const arrow=<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M3 15 15 3M6 3h9v9" stroke="currentColor" strokeWidth="1.45"/></svg>;
const mark=<svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M27 13a9 9 0 1 0 0 14M29 8l-7 22m6-7h3v8M11 7h18M11 33h18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>;
function Photo({src,alt,priority=false}:{src:string;alt:string;priority?:boolean}){
 return <img src={src} alt={alt} width="1160" height="870" loading={priority?"eager":"lazy"} fetchPriority={priority?"high":"auto"} decoding="async"/>;
}
function Availability(){
 const [mode,setMode]=useState(0),[choice,setChoice]=useState<{day:string;hour:string}|null>(null),[review,setReview]=useState(false);
 const current=modes[mode];
 return <div className="cln-booking" data-step={review?"review":choice?"selected":"choice"}>
  <div className="cln-booking__main">
   <p className="cln-label">01 <span/> Formato</p>
   <div className="cln-format" role="group" aria-label="Formato da visita">
    {modes.map((m,i)=><button key={m.id} type="button" aria-pressed={mode===i} onClick={()=>{setMode(i);setChoice(null);setReview(false)}}>{m.name}</button>)}
   </div>
   <p className="cln-format-copy">{current.copy}</p>
   <p className="cln-label">02 <span/> Disponibilidade fictícia</p>
   <div className="cln-slots">
   {current.days.map(([day,...hours])=><fieldset key={day}>
    <legend>{day}</legend>
    {hours.map(hour=><button key={hour} type="button" aria-pressed={choice?.hour===hour} onClick={()=>{setChoice({day,hour});setReview(false)}}>{hour}</button>)}
   </fieldset>)}
   </div>
  </div>
  <div className="cln-booking__summary">
   <p className="cln-label">03 <span/> Revisão</p>
   <h2>Antes de confirmar.</h2>
   <dl><div><dt>Formato</dt><dd>{current.name}</dd></div><div><dt>Horário</dt><dd>{choice?choice.day+" · "+choice.hour:"Ainda não escolhido"}</dd></div></dl>
   <button type="button" className="cln-action" disabled={!choice} onClick={()=>setReview(true)}>Revisar escolha {arrow}</button>
   <div className="cln-result" role="status">{review&&<>Escolha revisada. Nenhum agendamento foi realizado.</>}</div>
  </div>
 </div>;
}
export default function Clara({page,base}:Props){
 const to=(slug:string)=>base+"/"+slug;
 return <div className="cln-site">
  <a className="cln-skip" href="#cln-main">Pular para conteúdo</a>
  <header className="cln-header">
   <a href={to("inicio")} className="cln-brand" aria-label="Dra. Clara Monteiro, início">{mark}<span>Clara Monteiro<small>ATENDIMENTO EM PSICOLOGIA</small></span></a>
   <nav aria-label="Navegação do consultório">{nav.slice(1,3).map(([id,label])=><a key={id} href={to(id)} aria-current={page===id?"page":undefined}>{label}</a>)}</nav>
   <a className="cln-header-cta" href={to("agendar")}>Agendar visita {arrow}</a>
  </header>
  <main id="cln-main" tabIndex={-1}>
  {page==="inicio"?<>
   <section className="cln-hero">
    <div className="cln-hero__copy"><p className="cln-label">Consultório conceitual <span/> São Paulo</p><h1>Um tempo<br/>pra <em>escutar.</em></h1><p>Um espaço reservado para conversar com calma. Descubra como funciona o primeiro encontro, presencial ou por vídeo.</p><div className="cln-actions"><a className="cln-action" href={to("atendimento")}>Conhecer o atendimento {arrow}</a><a className="cln-link" href={to("consultorio")}>Ver o espaço</a></div></div>
    <figure className="cln-hero__photo"><Photo src={image} alt="Sala reservada com poltronas em vinho e bege, iluminada pela janela." priority/><figcaption>01 / Sala de atendimento <span>Imagem conceitual</span></figcaption></figure>
   </section>
   <section className="cln-manifest"><p className="cln-label">Primeiro encontro</p><h2>Você não precisa chegar com tudo decidido.</h2><p>A primeira conversa é para conhecer o formato, esclarecer dúvidas e combinar como o atendimento seria organizado.</p><a href={to("atendimento")} className="cln-link">Entender como funciona {arrow}</a></section>
   <section className="cln-end"><div><p className="cln-label">Por vídeo ou presencial</p><h2>Escolha o formato.</h2><p>O percurso é curto: formato, horário fictício e revisão. Nenhum dado pessoal é solicitado.</p></div><a className="cln-action" href={to("agendar")}>Ver horários de exemplo {arrow}</a></section>
  </>:page==="atendimento"?<>
   <section className="cln-thought"><p className="cln-label">01 / Atendimento</p><h1>Antes da primeira conversa.</h1><p>O que esperar de uma visita, quais formatos são possíveis e como encontrar a próxima etapa.</p></section>
   <div className="cln-service"><aside><p className="cln-label">Uma conversa. Dois formatos.</p><p>As informações abaixo descrevem a experiência fictícia do site, não orientação clínica.</p><a className="cln-link" href={to("agendar")}>Explorar horários {arrow}</a></aside><div>
    <article><strong>01</strong><h2>Presencial</h2><p>Um encontro no consultório, em uma sala reservada e sem circulação de outras pessoas. Horários e local são ilustrativos neste projeto.</p><a href={to("consultorio")} className="cln-link">Conhecer o espaço {arrow}</a></article>
    <article><strong>02</strong><h2>Por vídeo</h2><p>Uma conversa individual por chamada. Na simulação não há sala virtual, confirmação ou link enviado.</p><a href={to("agendar")} className="cln-link">Ver formatos e horários {arrow}</a></article>
   </div></div>
   <section className="cln-questions"><h2>Informações práticas.</h2>{[["Preciso escrever o motivo da visita?","Não. O fluxo que você vai ver não pede informações clínicas ou contato."],["Isso é uma consulta real?","Não. É um site conceitual, criado para demonstrar a experiência digital de um consultório fictício."],["Onde vejo o espaço?","Na página Consultório, com fotografias conceituais e detalhes da proposta visual."]].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
  </>:page==="consultorio"?<>
   <section className="cln-room"><div><p className="cln-label">02 / Consultório</p><h1>O espaço também acolhe.</h1><p>Luz natural, materiais táteis e uma sala reservada: a direção de arte dá forma ao tempo de uma conversa.</p></div><Photo src={image} alt="Poltrona vinho diante de uma parede clara com uma faixa de luz natural." priority/></section>
   <section className="cln-room-detail"><Photo src={detail} alt="Detalhe da passagem em cal branca, madeira escura e linho."/><div><p className="cln-label">Luz / Matéria / Privacidade</p><h2>Menos ruído entre a rua e a sala.</h2><p>A sequência passa de uma entrada suavemente iluminada para um interior mais silencioso. As imagens são originais e conceituais; não representam um consultório disponível para visita.</p><a className="cln-link" href={to("atendimento")}>Conhecer os formatos {arrow}</a></div></section>
  </>:<>
   <section className="cln-thought cln-thought--visit"><p className="cln-label">03 / Agendamento simulado</p><h1>Um horário para conversar.</h1><p>Escolha o formato e revise um horário de exemplo. Nenhum agendamento ou envio é realizado.</p></section>
   <Availability/>
  </>}
  </main>
  <footer className="cln-footer"><a href={to("inicio")} className="cln-brand">{mark}<span>Clara Monteiro<small>CONSULTÓRIO CONCEITUAL</small></span></a><nav aria-label="Índice do consultório">{nav.map(([p,l])=><a key={p} href={to(p)}>{l}</a>)}</nav><p>Nome, espaço e horários fictícios.<br/>Sem atendimento real por este site.</p></footer>
 </div>;
}
