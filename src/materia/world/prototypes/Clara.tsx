import {useId,useState} from "react";
import "./Clara.css";

const formats=[{label:"Por vídeo",description:"Uma chamada no horário escolhido. Nenhum link será enviado nesta demonstração.",hours:["09:30","11:00","16:30"]},{label:"Presencial",description:"Uma visita ao consultório. O endereço e os horários deste estudo são fictícios.",hours:["10:00","14:30","17:00"]}];

function StudioIllustration(){
 const id=useId().replace(/:/g,"");
 return <svg viewBox="0 0 540 575" aria-labelledby={id+"t"} role="img"><title id={id+"t"}>Ilustração original de uma sala de espera banhada por luz natural</title>
  <defs><linearGradient id={id+"room"} x2="1" y2=".7"><stop stopColor="#c9b8a2"/><stop offset="1" stopColor="#6e7968"/></linearGradient><linearGradient id={id+"glass"} x2=".45" y2="1"><stop stopColor="#f0ddaa"/><stop offset="1" stopColor="#c4a88b"/></linearGradient><clipPath id={id+"arch"}><path d="M86 432V174a143 143 0 0 1 286 0v258z"/></clipPath></defs>
  <rect width="540" height="575" fill={"url(#"+id+"room)"}/>
  <path d="M385 6v421l155 66V0z" fill="#748575"/><path d="m0 451 385-24 155 66v82H0z" fill="#4c6458"/>
  <g clipPath={"url(#"+id+"arch)"}><rect x="86" y="25" width="286" height="407" fill={"url(#"+id+"glass)"}/><circle cx="173" cy="126" r="48" fill="#f5e7bb"/>
  <path d="M71 322 153 258l63 17 67-37 95 57 28 148H58z" fill="#b4b69b"/><path d="m61 367 110-63 113 53 100-44 40 100-14 38H38z" fill="#7c987e"/><path d="M229 33v399M86 269h286" stroke="#8d816a" strokeWidth="5"/></g>
  <path d="M86 432V174a143 143 0 0 1 286 0v258z" fill="none" stroke="#566d60" strokeWidth="6"/>
  <path d="m0 506 408-54 132 69v54H0z" fill="#8a7a61" opacity=".41"/>
  <path d="M224 431q13-28 46-28h110q27 0 30 35l4 74H206z" fill="#c1a886"/><path d="M198 456q-9-29 14-44 18-9 30 19l9 45h133l14-49q11-25 29-13 16 10 12 27l-14 71H210z" fill="#e2cdae"/><path d="m221 509-6 42m200-42 7 42" stroke="#303b31" strokeWidth="8"/>
  <path d="M438 298q42 13 39 148M471 450q-35-140-56-117M476 441q14-112 40-108M473 450q-8-150 29-179" fill="none" stroke="#303f30" strokeWidth="5"/>
  <path d="m439 444 65 1-10 73h-46z" fill="#9c735e"/><path d="M54 493h117m-59 0v43m-41 3h81" fill="none" stroke="#e0c49c" strokeWidth="10" strokeLinecap="round"/>
 </svg>;
}

export default function Clara(){
 const [format,setFormat]=useState(0),[time,setTime]=useState(""),[preview,setPreview]=useState(false);
 const current=formats[format];
 return <main className="clara" id="clara-home">
  <header className="clara-nav"><a className="clara-wordmark" href="#clara-home"><span aria-hidden="true">CM</span><strong>Clara Monteiro<small>CONSULTÓRIO CONCEITUAL</small></strong></a><nav aria-label="Navegação Clara"><a href="#clara-atendimento">Atendimento</a><a href="#clara-visita">Simular visita</a></nav></header>
  <section className="clara-cover" aria-labelledby="clara-title"><div><p className="clara-kicker">01 / ANTES DA PRIMEIRA VISITA</p><h1 id="clara-title">Clareza começa<br/>na chegada.</h1><p>Uma experiência que explica o formato do atendimento e aproxima a primeira conversa, sem pedir dados logo de saída.</p><a href="#clara-visita" className="clara-button">Ver como funciona <span aria-hidden="true">↘</span></a></div><figure><StudioIllustration/><figcaption>Ilustração original · um espaço fictício</figcaption></figure></section>
  <section className="clara-attend" id="clara-atendimento"><p className="clara-kicker">02 / PARA ENTENDER A VISITA</p><h2>O que você pode esperar.</h2><dl><div><dt>Antes</dt><dd>Veja como a visita é organizada e escolha a opção mais prática para você.</dd></div><div><dt>Durante</dt><dd>Conheça o processo de atendimento. O protótipo não oferece avaliação, diagnóstico ou orientação clínica.</dd></div><div><dt>Depois</dt><dd>Revise a escolha. Nenhuma mensagem é enviada e nenhum horário é reservado.</dd></div></dl></section>
  <section className="clara-book" id="clara-visita" aria-labelledby="clara-book-title"><div><p className="clara-kicker">03 / SIMULAÇÃO</p><h2 id="clara-book-title">Marque só no exemplo.</h2><p>Escolha o formato e um horário fictício. Não precisamos do seu nome nem do seu telefone.</p></div><div className="clara-flow"><fieldset><legend>1. Formato</legend><div className="clara-options">{formats.map(({label},i)=><button type="button" key={label} aria-pressed={i===format} onClick={()=>{setFormat(i);setTime("");setPreview(false);}}>{label}</button>)}</div></fieldset><p>{current.description}</p><fieldset><legend>2. Horário fictício</legend><div className="clara-options">{current.hours.map(hour=><button key={hour} type="button" aria-pressed={hour===time} onClick={()=>{setTime(hour);setPreview(false);}}>{hour}</button>)}</div></fieldset><button type="button" className="clara-button" disabled={!time} onClick={()=>setPreview(true)}>Revisar escolha</button><div className="clara-result" role="status">{preview&&<><strong>{current.label} · {time}</strong><p>Nenhum agendamento foi realizado.</p></>}</div></div></section>
  <footer className="clara-footer"><span>Clara Monteiro · Nome e consultório fictícios</span><a href="#clara-home">Voltar ao início ↑</a></footer>
 </main>;
}
