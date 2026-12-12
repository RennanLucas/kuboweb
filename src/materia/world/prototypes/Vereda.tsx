import {useState, type KeyboardEvent} from "react";
import "./Vereda.css";

type Props = {page:string;base:string};
const gallery = [
 ["vereda-lago.webp","Pátio e espelho d’água","O eixo da chegada revela a casa pelo reflexo."],
 ["vereda-patio.webp","O jardim por dentro","O pátio interrompe a planta e devolve luz ao percurso."],
 ["vereda-sala.webp","Luz na sala","A madeira contrasta com a massa fria do concreto."],
 ["vereda-detalhe.webp","A espessura da fachada","Brises e esquadrias desenham a transição para o jardim."]
] as const;
const photo=(picture:typeof gallery[number], eager=false)=><img src={"/concepts/"+picture[0]} alt={picture[1]} width={768} height={512} loading={eager?"eager":"lazy"} decoding="async"/>;
function Monogram(){return <svg viewBox="0 0 68 68" aria-hidden="true"><path d="M6 13h15l13 35 13-35h15M13 19l21 40 21-40M6 13v42m56-42v42" fill="none" stroke="currentColor" strokeWidth="1.3"/></svg>}
const route = [
 { label:"Chegada", x:15, y:79, direction:"Visual para nordeste", frame:"01.1", position:"50% 64%" },
 { label:"Pátio", x:44, y:56, direction:"Visual para leste", frame:"02.1", position:"60% 58%" },
 { label:"Sala", x:68, y:32, direction:"Visual para sul", frame:"03.1", position:"42% 53%" },
 { label:"Limiar", x:86, y:61, direction:"Visual para oeste", frame:"04.1", position:"70% 52%" },
] as const;

function Walkthrough() {
 const [selected,select] = useState(0);
 const stop = route[selected];
 const picture = gallery[selected];
 const move = (delta:number)=>select(value=>(value+delta+route.length)%route.length);
 const keyDown = (event:KeyboardEvent<HTMLElement>) => {
   if(!["ArrowLeft","ArrowRight","Home","End"].includes(event.key))return;
   if ((event.target as HTMLElement).tagName !== "BUTTON") return;
   event.preventDefault();
   if(event.key==="Home"||event.key==="End")select(event.key==="Home"?0:route.length-1);
   else move(event.key==="ArrowLeft"?-1:1);
 };
 return <section className="cv-walk" aria-labelledby="cv-title" onKeyDown={keyDown}>
   <div className="cv-walk-figure" data-frame={selected+1} id="cv-walk-frame">
    <div className="cv-walk-media" key={picture[0]}><img src={"/concepts/"+picture[0]} alt={picture[1]} width={768} height={512} loading="eager" fetchPriority={selected===0?"high":"auto"} style={{objectPosition:stop.position}}/></div>
    <div className="cv-walk-imprint"><p className="cv-label">CASA VEREDA / CADERNO 01</p><h1 id="cv-title">Entre Águas</h1><span>Residência conceitual</span></div>
    <div aria-hidden="true" className="cv-walk-camera"><span>VISTA</span><strong>{stop.frame}</strong></div>
    <div className="cv-walk-caption" aria-live="polite" aria-atomic="true">
     <p className="cv-label">{String(selected+1).padStart(2,"0")} / 04 · {stop.direction}</p>
     <h2>{stop.label}</h2><p>{picture[2]}</p>
    </div>
   </div>
   <div className="cv-walk-console">
    <div className="cv-walk-console-head"><p className="cv-label">PLANTA DE PERCURSO</p><span>SEM ESCALA</span></div>
    <div className="cv-walk-plan" role="group" aria-label="Pontos da planta. Use setas esquerda e direita para mudar a vista">
     <svg viewBox="0 0 320 188" aria-hidden="true">
      <defs><pattern id="cv-tile-grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 16V0h16" fill="none" stroke="#cbc8b7" strokeWidth=".5"/></pattern><pattern id="cv-water-grid" width="6" height="5" patternUnits="userSpaceOnUse"><path d="M0 3h6" stroke="#858c78" strokeWidth=".6"/></pattern></defs>
      <path d="M1 1h318v186H1z" fill="url(#cv-tile-grid)"/>
      <path d="M11 127h72v50H11z" fill="url(#cv-water-grid)" stroke="#858c78"/>
      <path d="M95 37h194v111H95zM111 49h157v82H111z" fill="#b9bcaa" fillRule="evenodd"/>
      <path d="M95 37h194v111H95zM111 49h157v82H111z" stroke="#515748" strokeWidth="1.2" fill="none"/>
      <path d="M174 37v111m-5-94v69m-58-72h56v63h-56m65-66h92v28h-92m38-25v21m22 13h31v42h-31m-21-38h15v32h-15m-95 29v25m-9-21h32m3-112h40m-78 123h179" stroke="#7f8372" strokeWidth="1" fill="none"/>
      <path d="M116 72q14-17 31-6 9 11-2 22-19 7-29-16zm34 22q8-9 16-1-3 10-13 9z" fill="#919b82"/>
      <path d="M48 149h48l45-44 77-45 57 55" fill="none" stroke="#715f4d" strokeWidth="1.6" strokeDasharray="4 4"/>
      <path d="M308 155v-27m-4 7 4-7 4 7" fill="none" stroke="#515748" strokeWidth="1.1"/><text x="305" y="122" fill="#515748" fontFamily="monospace" fontSize="7">N</text>
     </svg>
     {route.map((item,i)=><button key={item.label} type="button" style={{left:item.x+"%",top:item.y+"%"}} onClick={()=>select(i)} aria-pressed={i===selected} aria-controls="cv-walk-frame" aria-label={"Ponto "+(i+1)+": "+item.label}><span>{String(i+1).padStart(2,"0")}</span></button>)}
    </div>
    <div className="cv-walk-stepper"><button type="button" onClick={()=>move(-1)} aria-label="Vista anterior">←</button><span>VISTA {String(selected+1).padStart(2,"0")} / 04</span><button type="button" onClick={()=>move(1)} aria-label="Próxima vista">→</button></div>
   </div>
   <ol className="cv-walk-sequence" aria-label="Percurso em quatro vistas">
    {route.map(({label},i)=><li key={label}><button type="button" aria-current={selected===i?"step":undefined} aria-controls="cv-walk-frame" onClick={()=>select(i)}><span>{String(i+1).padStart(2,"0")}</span>{label}<i aria-hidden="true">→</i></button></li>)}
   </ol>
 </section>;
}

export default function Vereda({page,base}:Props){
 const [menu,setMenu]=useState(false);
 const [selected,setSelected]=useState(0);
 const url=(to:string)=>base+"/"+to;
 const home=page!=="projetos"&&page!=="residencia"&&page!=="estudio";
 const pages=[["inicio","Início"],["projetos","Projetos"],["estudio","Estúdio"]] as const;
 const controls=(delta:number)=>setSelected(value=>(value+delta+gallery.length)%gallery.length);
 return <article className="cv-site">
   <a className="cv-skip" href="#cv-content">Pular para o conteúdo</a>
   <header className="cv-header">
     <a className="cv-wordmark" href={url("inicio")} aria-label="Casa Vereda, início"><Monogram/><span>CASA<br/>VEREDA<span>ESTÚDIO</span></span></a>
     <span className="cv-header-note">ARQUITETURA<br/>E INTERIORES</span>
     <button type="button" className="cv-menu" onClick={()=>setMenu(!menu)} aria-controls="cv-nav" aria-expanded={menu}>{menu?"Fechar":"Menu"} <span aria-hidden="true">{menu?"×":"+"}</span></button>
     <nav className="cv-nav" id="cv-nav" data-open={menu} aria-label="Navegação Casa Vereda">{pages.map(([slug,label])=><a aria-current={(home&&slug==="inicio"||page===slug||page==="residencia"&&slug==="projetos")?"page":undefined} href={url(slug)} key={slug}>{label}</a>)}</nav>
   </header>
   <main id="cv-content">
   {home&&<>
    <Walkthrough/>
    <section className="cv-manifest"><p className="cv-label">01 — O ESTÚDIO</p><h2>Primeiro o terreno.<br/>Depois, o desenho.</h2><p>Uma árvore preservada pode mudar a entrada. Uma sombra longa pode definir a sala. Procuramos essas decisões antes de desenhar a primeira parede.</p><a className="cv-link" href={url("estudio")}>Conhecer o estúdio <span aria-hidden="true">→</span></a></section>
    <section className="cv-spread"><figure>{photo(gallery[1])}<figcaption>ENTRE ÁGUAS / CORTE DO PÁTIO</figcaption></figure><div><p className="cv-label">02 — CADERNO DE PROJETOS</p><h2>Um pátio entre duas águas.</h2><p>Atravessar o jardim é parte da experiência de chegar. No projeto, um espelho d’água marca a entrada e o pátio organiza a vida da casa.</p><a className="cv-link" href={url("projetos")}>Abrir caderno <span aria-hidden="true">→</span></a></div></section>
   </>}
   {page==="projetos"&&<section className="cv-projects">
    <div className="cv-section-title"><p className="cv-label">ÍNDICE / 01</p><h1>Projetos.</h1><p>Um caderno aberto. Cada estudo parte de um modo diferente de habitar um lugar.</p></div>
    <a className="cv-project-main" href={url("residencia")}>{photo(gallery[0],true)}<span><small>01 / ESTUDO RESIDENCIAL</small><strong>Entre Águas</strong><b aria-hidden="true">→</b></span></a>
    <div className="cv-index"><span>03 / CADERNO DE MATÉRIA</span><p>Textura, sombra e escala na arquitetura residencial.</p><a className="cv-link" href={url("estudio")}>Estúdio <span aria-hidden="true">→</span></a></div>
   </section>}
   {page==="residencia"&&<section className="cv-residence">
    <div className="cv-section-title"><a className="cv-link" href={url("projetos")}>← Caderno de projetos</a><p className="cv-label">01 / RESIDÊNCIA CONCEITUAL</p><h1>Entre Águas.</h1><p>Um pavilhão térreo em torno de um pátio. Água de um lado, árvores do outro.</p></div>
    <figure className="cv-gallery" aria-label="Galeria da residência" onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();controls(e.key==="ArrowLeft"?-1:1)}}}>
     <div className="cv-gallery-view" key={selected}>{photo(gallery[selected],true)}</div>
     <figcaption><div aria-live="polite" aria-atomic="true"><p className="cv-label">{String(selected+1).padStart(2,"0")} / 04</p><strong>{gallery[selected][1]}</strong><p>{gallery[selected][2]}</p></div><div className="cv-gallery-buttons"><button type="button" onClick={()=>controls(-1)} aria-label="Foto anterior">←</button><button type="button" onClick={()=>controls(1)} aria-label="Próxima foto">→</button></div></figcaption>
    </figure>
    <div className="cv-contact-sheet" aria-label="Escolher enquadramento">{gallery.map((picture,index)=><button key={picture[0]} type="button" aria-label={"Ver "+picture[1]} aria-pressed={index===selected} onClick={()=>setSelected(index)}>{photo(picture)}<span>{String(index+1).padStart(2,"0")}</span></button>)}</div>
    <div className="cv-planstory"><p className="cv-label">O PERCURSO</p><div><details open><summary>01 · Chegada</summary><p>Uma laje baixa comprime o acesso. Depois do primeiro degrau, o reflexo da água conduz à entrada.</p></details><details><summary>02 · Centro da casa</summary><p>O pátio não é sobra do terreno. É a sala descoberta em torno da qual se organizam cozinha e estar.</p></details><details><summary>03 · O fim da tarde</summary><p>Uma linha de brises de madeira prolonga a sombra à medida que a luz atravessa a galeria.</p></details></div></div>
   </section>}
   {page==="estudio"&&<section className="cv-studio">
    <div className="cv-section-title"><p className="cv-label">CADERNO DE TRABALHO</p><h1>A medida<br/><em>do lugar.</em></h1><p>Um estúdio conceitual dedicado à escala doméstica. Menos gestos, mais atenção ao que já está ali.</p></div>
    <figure className="cv-studio-image">{photo(gallery[3],true)}<figcaption>FRAGMENTO Nº 04 / ENTRE ÁGUAS</figcaption></figure>
    <div className="cv-manifest"><p className="cv-label">NOSSO MÉTODO</p><h2>Observar. Desenhar. Voltar.</h2><p>Começamos com a posição do sol, o ritmo de quem mora e as árvores que podem ficar. Voltamos a essas condições quando é hora de escolher os materiais.</p><a className="cv-link" href={url("projetos")}>Ver caderno de projetos <span aria-hidden="true">→</span></a></div>
   </section>}
   </main>
   <footer className="cv-footer"><Monogram/><div><strong>Casa Vereda</strong><p>Estudo fictício de arquitetura e interiores. Imagens conceituais; não representam um imóvel existente.</p></div><nav className="cv-footer-nav" aria-label="Mais Casa Vereda">{pages.map(([slug,label])=><a href={url(slug)} key={slug}>{label}</a>)}</nav></footer>
 </article>;
}
