import { useState } from "react";
import "./Aurea.css";

type AureaProps={page:string;base:string};
const links=[["inicio","Início"],["colecao","Coleção"],["meridian","Meridian"],["manufatura","Manufatura"]] as const;
const details=[
 {label:"01 / Mostrador",title:"Verde profundo",text:"A escovação radial conduz a luz do centro à periferia. A cor muda conforme o pulso se move, sem depender de elementos luminosos.",spec:"Acabamento radial, índices dourados aplicados",position:"50% 52%"},
 {label:"02 / Caixa",title:"Metal, sem ornamento",text:"O aro fino deixa o mostrador respirar. O contraste entre laterais polidas e asas escovadas ajuda a ler a forma de perfil.",spec:"Aço, 38 mm de diâmetro no estudo",position:"63% 52%"},
 {label:"03 / Pulseira",title:"O couro como moldura",text:"O couro escuro não disputa a atenção com o mostrador. As costuras acompanham o contorno e afinam em direção à fivela.",spec:"Couro escuro com costura tonal",position:"50% 76%"},
] as const;

const process=[
 {title:"Cortar",text:"O projeto começa pelo perfil. A caixa e as asas devem repartir o volume sem deixar que a espessura domine a peça."},
 {title:"Acabar",text:"A face e a lateral recebem acabamentos distintos: a escovação dispersa a luz; o polimento desenha o contorno."},
 {title:"Montar",text:"Mostrador, ponteiros e pequenos segundos são alinhados em camadas. Uma folga visual mínima mantém a leitura clara."},
] as const;

export default function Aurea({ page,base }:AureaProps){
 const view=links.some(([slug])=>slug===page)?page:"inicio";
 const [detail,setDetail]=useState(0), [chapter,setChapter]=useState(0);
 const active=details[detail];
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
   <section className="ar2-hero">
    <picture><source media="(max-width:600px)" srcSet="/concepts/aurea-product.webp"/><img src="/concepts/aurea-hero.webp" alt="Relógio de mostrador verde e caixa prateada sobre uma pedra escura" fetchPriority="high"/></picture>
    <div className="ar2-hero-content"><p className="ar2-label">Aurea / Primeira edição</p><h1>O tempo.<br/><em>Em contraluz.</em></h1><p>Meridian, um relógio de linhas finas que deixa a luz revelar o metal, o couro e a profundidade do mostrador.</p><a className="ar2-cta" href={href("meridian")}>Conheça o Meridian <span aria-hidden="true">↗</span></a></div>
    <span className="ar2-plate">01 / MERIDIAN · AH–01</span>
   </section>
   <section className="ar2-spread ar2-spread-home"><span className="ar2-label">A coleção / 01</span><div><h2>Uma medida.<br/>Muitas leituras.</h2><p>A coleção começa em 38 mm. O tamanho contido deixa que a mudança de luz, e não a imponência da caixa, defina a presença da peça.</p><a className="ar2-link" href={href("colecao")}>Explorar a coleção <span aria-hidden="true">↗</span></a></div></section>
   <a className="ar2-work-link" href={href("manufatura")}><img src="/concepts/aurea-workshop.webp" loading="lazy" alt="Pinça de relojoaria junto a engrenagens de latão"/><div><span className="ar2-label">Caderno de manufatura</span><strong>O trabalho que a luz revela.</strong><span>Entrar no ateliê ↗</span></div></a>
  </>}

  {view==="colecao" && <section className="ar2-catalog">
   <div className="ar2-catalog-heading"><p className="ar2-label">Inventário / 01</p><h1>Primeira<br/><em>edição.</em></h1><p>Uma coleção concentrada em um desenho. Conheça a variante de estreia e o raciocínio por trás de sua escala.</p></div>
   <article className="ar2-catalog-item"><a href={href("meridian")} className="ar2-catalog-img"><img src="/concepts/aurea-product.webp" alt="Meridian em aço e verde sobre calcário"/><span aria-hidden="true">01</span></a><div className="ar2-catalog-caption"><div><p className="ar2-label">AH–01 / Aço &amp; verde</p><h2><a href={href("meridian")}>Meridian ↗</a></h2></div><span>38 mm<br/>Pequenos segundos</span></div></article>
   <div className="ar2-catalog-note"><p className="ar2-label">O ponto de partida</p><p>Uma caixa fina permite que o relógio acompanhe a manga. O mostrador sombreado mantém contraste suficiente para uma leitura rápida. O desenho não depende de uma cor chamativa nem de um aro pesado.</p><a className="ar2-link" href={href("manufatura")}>Como a peça foi pensada ↗</a></div>
  </section>}

  {view==="meridian" && <>
   <section className="ar2-product">
    <figure data-inspection={detail}><img src="/concepts/aurea-product.webp" alt="Fotografia conceitual do Meridian de frente, com mostrador verde e pulseira de couro" style={{objectPosition:active.position}}/><figcaption>AH–01 / Estudo de material</figcaption></figure>
    <div className="ar2-product-info"><a className="ar2-link" href={href("colecao")}>← Coleção</a><p className="ar2-label">Aço &amp; verde / AH–01</p><h1>Meridian.</h1><p>Proporção contida, mostrador radial e pequenos segundos. Explore a superfície para descobrir por que cada material está onde está.</p>
    <div className="ar2-options" role="group" aria-label="Inspecionar material">{details.map((item,i)=><button type="button" key={item.label} aria-pressed={i===detail} onClick={()=>setDetail(i)}>{item.label}</button>)}</div>
    <div className="ar2-panel" role="status"><h2>{active.title}</h2><p>{active.text}</p><small>{active.spec}</small></div>
    </div>
   </section>
   <section className="ar2-spread ar2-spread-product"><p className="ar2-label">Ficha conceitual</p><div><h2>O desenho em três decisões.</h2><dl><div><dt>Caixa</dt><dd>38 mm, perfil fino, aro estreito.</dd></div><div><dt>Leitura</dt><dd>Índices em bastão e pequenos segundos às seis.</dd></div><div><dt>Movimento</dt><dd>Arquitetura mecânica de corda manual no conceito.</dd></div></dl><a className="ar2-link" href={href("manufatura")}>Ler o caderno de manufatura ↗</a></div></section>
  </>}

  {view==="manufatura" && <>
   <section className="ar2-atelier"><div><p className="ar2-label">Caderno de manufatura — 01</p><h1>O gesto<br/><em>antes da hora.</em></h1><p>Da forma bruta à leitura precisa: três operações dão à peça uma identidade que não depende de um logotipo.</p></div><figure><img src="/concepts/aurea-workshop.webp" alt="Movimento mecânico aberto com pinça sobre a bancada"/><figcaption>ESTUDO DE BANCADA / MONTAGEM</figcaption></figure></section>
   <section className="ar2-chapters" aria-label="Etapas de manufatura"><div className="ar2-chapters-nav" role="group" aria-label="Selecionar capítulo">{process.map((item,i)=><button type="button" key={item.title} aria-pressed={chapter===i} onClick={()=>setChapter(i)}><span>0{i+1}</span>{item.title}</button>)}</div><div className="ar2-chapter" role="status"><span className="ar2-label">Etapa 0{chapter+1}</span><h2>{process[chapter].title}.</h2><p>{process[chapter].text}</p><a className="ar2-link" href={href("meridian")}>Ver a peça montada ↗</a></div></section>
  </>}
  </main>
  <footer className="ar2-foot"><span>AUREA<br/><small>HORLOGERIE</small></span><p>Uma marca fictícia em estudo de design da Kubo Web. Imagens de conceito; sem comercialização.</p><a href="/portfolio/aurea-horlogerie">Voltar ao case ↗</a></footer>
 </div>;
}
