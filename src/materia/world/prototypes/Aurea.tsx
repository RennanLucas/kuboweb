import { lazy, Suspense, useRef, useState } from "react";
import "./Aurea.css";

type AureaProps={page:string;base:string};
const links=[["inicio","Início"],["colecao","Coleção"],["meridian","Meridian"],["manufatura","Manufatura"]] as const;
const stations=[
 {name:"Mostrador",lens:"00 / Luz radial",title:"Verde em movimento.",text:"Mude o ângulo e observe a relação entre o mostrador verde, os índices de ouro e a minuteria de pequenos segundos.",file:"aurea-product.webp",alt:"Mostrador verde circular, com ponteiros dourados e pequenos segundos",angle:8},
 {name:"Caixa",lens:"01 / Perfil usinado",title:"A linha do aço.",text:"As asas unem a caixa à pulseira. O aro é estreito de frente; no perfil aparece a diferença entre a seção escovada e a borda polida.",file:"aurea-hero.webp",alt:"Perfil da caixa de aço, sobre uma placa de pedra verde",angle:37},
 {name:"Movimento",lens:"02 / Trem de rodas",title:"O tempo por dentro.",text:"A ponte fixa as rodas do movimento. Separe as duas camadas para ver onde o trem de engrenagens encontra seus pontos de apoio.",file:"aurea-workshop.webp",alt:"Movimento mecânico com engrenagens de latão, apoios e pinça de montagem",angle:-18},
] as const;
const Stage=lazy(()=>import("./AureaStage"));

function Bench({product,href}:{product:boolean;href:(slug:string)=>string}){
 const [station,setStation]=useState(0),[angle,setAngle]=useState(8),[layers,setLayers]=useState(0);
 const [interactive,setInteractive]=useState(false),[state,setState]=useState<"loading"|"ready"|"unavailable">("loading");
 const drag=useRef<{x:number;angle:number;id:number}|null>(null);
 const data=stations[station];
 const orbit=(next:number)=>setAngle(Math.min(75,Math.max(-75,next)));
 const select=(index:number)=>{setStation(index);setAngle(stations[index].angle);setLayers(0);};
 const live=interactive&&state==="ready";
 return <section className="ar3-bench" aria-labelledby="ar3-h1">
  <div className="ar3-heading">
   <p className="ar2-label">Aurea Horlogerie / Série 01</p>
   <h1 id="ar3-h1">{product?"Meridian":"Em exame:"}<em>{product?"Desenho e matéria.":"Meridian."}</em></h1>
   <p className="ar3-preface">Três vistas para ler um relógio de 38 mm: de frente, de perfil e por dentro.</p>
  </div>
  <div className="ar3-instrument">
   <div className="ar3-instrument-id"><span>AH 01 / MERIDIAN</span><span>Mesa de inspeção</span></div>
   <div className="ar3-stations" role="group" aria-label="Vistas do Meridian" onKeyDown={e=>{
    if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;
    e.preventDefault();const index=(station+(e.key==="ArrowRight"?1:2))%3;select(index);
    e.currentTarget.querySelectorAll("button")[index].focus();
   }}>{stations.map((x,i)=><button type="button" aria-pressed={i===station} key={x.name} onClick={()=>select(i)}><small>0{i+1}</small>{x.name}<span aria-hidden="true">→</span></button>)}</div>
   <div className="ar3-instrument-control">
    <span className="ar3-label">{live?"Modelo tridimensional": interactive&&state==="unavailable"?"3D indisponível. Pranchas preservadas.":"Prancha óptica"} / {station+1} de 3</span>
    <button type="button" aria-disabled={interactive&&state==="loading"||undefined} onClick={()=>{
      if(!interactive){setState("loading");setInteractive(true);}
      else if(state!=="loading")setInteractive(false);
     }}>{!interactive?"Ativar bancada 3D →":state==="loading"?"Carregando bancada 3D…":"Voltar às pranchas"}</button>
    <span className="ar3-sr" role="status">{interactive&&state==="unavailable"?"Falha ao abrir a bancada 3D. As vistas fotográficas continuam disponíveis.":live?"Bancada 3D pronta. Arraste a vista ou use os controles de ângulo.":""}</span>
   </div>
   <div className="ar3-loupe" data-live={live} data-station={station}
    onPointerDown={e=>{if(!live||e.button!==0)return;drag.current={x:e.clientX,angle,id:e.pointerId};e.currentTarget.setPointerCapture(e.pointerId);}}
    onPointerMove={e=>{const start=drag.current;if(start?.id===e.pointerId)orbit(start.angle+(e.clientX-start.x)*.3);}}
    onPointerUp={()=>{drag.current=null;}} onPointerCancel={()=>{drag.current=null;}}>
    <img src={"/concepts/"+data.file} alt={live?"":data.alt} aria-hidden={live||undefined} fetchPriority="high" width="1120" height="930"/>
    {interactive&&state!=="unavailable"&&<Suspense fallback={null}><Stage station={station} angle={angle} layers={layers} onState={setState}/></Suspense>}
    <i aria-hidden="true" className="ar3-reticle ar3-reticle-a"/><i aria-hidden="true" className="ar3-reticle ar3-reticle-b"/>
   </div>

  </div>
  <div className="ar3-side">
   <div className="ar3-reading" aria-live="polite"><p className="ar2-label">{data.lens}</p><h2>{data.title}</h2><p>{data.text}</p></div>
   {live&&<div className="ar3-tuning">
    <label>Ângulo <output>{angle}°</output><input aria-label="Ângulo" type="range" min="-75" max="75" step="1" value={angle} onChange={e=>orbit(e.target.valueAsNumber)}/></label>
    {station!==1&&<label>{station===2?"Separar trem e ponte":"Separar mostrador e caixa"} <output>{layers}%</output><input aria-label={station===2?"Separar trem e ponte":"Separar mostrador e caixa"} type="range" min="0" max="100" value={layers} onChange={e=>setLayers(e.target.valueAsNumber)}/></label>}
    <button type="button" onClick={()=>{setLayers(0);setAngle(data.angle);}}>Reenquadrar</button>
   </div>}
   <a className="ar2-link" href={href(product?"manufatura":"meridian")}>{product?"Ler o caderno de manufatura":"Consultar a ficha do Meridian"} →</a>
  </div>
 </section>;
}

const process=[
 {title:"Cortar",text:"O projeto começa pelo perfil. A caixa e as asas devem repartir o volume sem deixar que a espessura domine a peça."},
 {title:"Acabar",text:"A face e a lateral recebem acabamentos distintos: a escovação dispersa a luz; o polimento desenha o contorno."},
 {title:"Montar",text:"Mostrador, ponteiros e pequenos segundos são alinhados em camadas. Uma folga visual mínima mantém a leitura clara."},
] as const;

export default function Aurea({ page,base }:AureaProps){
 const view=links.some(([slug])=>slug===page)?page:"inicio";
 const [chapter,setChapter]=useState(0);
 const href=(slug:string)=>base+"/"+slug;
 return <div className="ar2">
  <a className="ar2-skip" href="#ar2-main">Pular para o conteúdo</a>
  <header className="ar2-head">
   <a className="ar2-mark" href={href("inicio")} aria-label="Aurea Horlogerie, início"><svg width="35" height="46" viewBox="0 0 35 46" aria-hidden="true"><path d="M4 34 17.5 5 31 34M10 23h15M4 41h27" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg><span>AUREA<small>HORLOGERIE</small></span></a>
   <nav aria-label="Navegação da Aurea">{links.map(([slug,title])=><a key={slug} href={href(slug)} aria-current={view===slug?"page":undefined}>{title}</a>)}</nav>
   <span className="ar2-edition">Estudo conceitual<br/>Edição 01</span>
  </header>
  <main id="ar2-main">
  {view==="inicio" && <>
   <Bench product={false} href={href}/>
   <section className="ar3-plate"><img src="/concepts/aurea-hero.webp" loading="lazy" alt="Meridian em aço sobre uma placa de pedra escura." width="1440" height="820"/><div><p className="ar2-label">Prancha 01 / Luz oblíqua</p><h2>O aro captura a luz.<br/>O mostrador segura o olhar.</h2></div></section>
   <section className="ar2-spread ar2-spread-home"><span className="ar2-label">A coleção / 01</span><div><h2>Uma medida.<br/>Muitas leituras.</h2><p>A coleção começa em 38 mm. O tamanho contido deixa que a mudança de luz, e não a imponência da caixa, defina a presença da peça.</p><a className="ar2-link" href={href("colecao")}>Explorar a coleção <span aria-hidden="true">→</span></a></div></section>
   <a className="ar2-work-link" href={href("manufatura")}><img src="/concepts/aurea-workshop.webp" loading="lazy" alt="Pinça de relojoaria junto a engrenagens de latão"/><div><span className="ar2-label">Caderno de manufatura</span><strong>O trabalho que a luz revela.</strong><span>Entrar no ateliê →</span></div></a>
  </>}

  {view==="colecao" && <section className="ar2-catalog">
   <div className="ar2-catalog-heading"><p className="ar2-label">Inventário / 01</p><h1>Primeira<br/><em>edição.</em></h1><p>Uma coleção concentrada em um desenho. Conheça a variante de estreia e o raciocínio por trás de sua escala.</p></div>
   <article className="ar2-catalog-item"><a href={href("meridian")} className="ar2-catalog-img"><img src="/concepts/aurea-product.webp" alt="Meridian em aço e verde sobre calcário"/><span aria-hidden="true">01</span></a><div className="ar2-catalog-caption"><div><p className="ar2-label">AH–01 / Aço &amp; verde</p><h2><a href={href("meridian")}>Meridian →</a></h2></div><span>38 mm<br/>Pequenos segundos</span></div></article>
   <div className="ar2-catalog-note"><p className="ar2-label">O ponto de partida</p><p>Uma caixa fina permite que o relógio acompanhe a manga. O mostrador sombreado mantém contraste suficiente para uma leitura rápida. O desenho não depende de uma cor chamativa nem de um aro pesado.</p><a className="ar2-link" href={href("manufatura")}>Como a peça foi pensada →</a></div>
  </section>}

  {view==="meridian" && <>
   <Bench product href={href}/>
   <section className="ar3-plate ar3-plate-movement"><img src="/concepts/aurea-workshop.webp" loading="lazy" alt="Detalhe das engrenagens e da pinça de montagem." width="1240" height="870"/><div><p className="ar2-label">Prancha 02 / Movimento aberto</p><h2>A arquitetura<br/>sob os ponteiros.</h2></div></section>
   <section className="ar2-spread ar2-spread-product"><p className="ar2-label">Ficha conceitual</p><div><h2>O desenho em três decisões.</h2><dl><div><dt>Caixa</dt><dd>38 mm, perfil fino, aro estreito.</dd></div><div><dt>Leitura</dt><dd>Índices em bastão e pequenos segundos às seis.</dd></div><div><dt>Movimento</dt><dd>Arquitetura mecânica de corda manual no conceito.</dd></div></dl><a className="ar2-link" href={href("manufatura")}>Ler o caderno de manufatura →</a></div></section>
  </>}

  {view==="manufatura" && <>
   <section className="ar2-atelier"><div><p className="ar2-label">Caderno de manufatura — 01</p><h1>O gesto<br/><em>antes da hora.</em></h1><p>Da forma bruta à leitura precisa: três operações dão à peça uma identidade que não depende de um logotipo.</p></div><figure><img src="/concepts/aurea-workshop.webp" alt="Movimento mecânico aberto com pinça sobre a bancada"/><figcaption>ESTUDO DE BANCADA / MONTAGEM</figcaption></figure></section>
   <section className="ar2-chapters" aria-label="Etapas de manufatura"><div className="ar2-chapters-nav" role="group" aria-label="Selecionar capítulo">{process.map((item,i)=><button type="button" key={item.title} aria-pressed={chapter===i} onClick={()=>setChapter(i)}><span>0{i+1}</span>{item.title}</button>)}</div><div className="ar2-chapter" role="status"><span className="ar2-label">Etapa 0{chapter+1}</span><h2>{process[chapter].title}.</h2><p>{process[chapter].text}</p><a className="ar2-link" href={href("meridian")}>Ver a peça montada →</a></div></section>
  </>}
  </main>
  <footer className="ar2-foot"><span>AUREA<br/><small>HORLOGERIE</small></span><p>Uma marca fictícia em estudo de design da Kubo Web. Imagens de conceito; sem comercialização.</p><a href="/portfolio/aurea-horlogerie">Voltar ao case →</a></footer>
 </div>;
}
