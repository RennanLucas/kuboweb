import {useEffect,useMemo,useRef,useState} from "react";
import "./Noma.css";

type Props={page:string;base:string};
type Sample={id:string;size:string};
const notes=[
 {id:"iris",no:"01",name:"Íris de Pedra",accord:"Floral mineral",top:"Semente de ambreta",heart:"Absoluto de íris",base:"Cedro e pedra úmida",copy:"Íris fria, macia e contida. Um perfume sobre a distância entre uma flor e o chão onde ela nasce.",shade:"#3f2c46"},
 {id:"figo",no:"02",name:"Folha de Chuva",accord:"Verde aromático",top:"Folha de figueira",heart:"Alecrim fresco",base:"Vetiver e terra",copy:"O verde de uma folha inteira, cortado pela chuva. Depois, resta o cheiro escuro da terra.",shade:"#42503c"},
 {id:"resina",no:"03",name:"Resina Lenta",accord:"Âmbar amadeirado",top:"Laranja amarga",heart:"Resina de benjoim",base:"Sândalo",copy:"A última luz do dia transformada em casca cítrica, bálsamo e madeira aquecida.",shade:"#65412f"},
] as const;
const sizes=["2 ml","30 ml"] as const;
const baseImage="/concepts/";
const photos={hero:"noma-iris.webp",figo:"noma-figo.webp",resina:"noma-resina.webp",collection:"noma-collection.webp",atelier:"noma-atelier.webp"};
const editionArt=["hero","figo","resina"] as const;
const editionVisual=["Frasco violeta de Íris de Pedra, com pétalas de íris e pedra escura.", "Frasco de Folha de Chuva com folhas verdes molhadas sobre ardósia.", "Frasco âmbar de Resina Lenta acompanhado por casca cítrica e resina."];
const nav=[["colecao","Coleção"],["perfume","Perfume"],["atelier","Ateliê"]] as const;

function Arrow({back=false}:{back?:boolean}){return <svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" style={back?{transform:"rotate(180deg)"}:undefined}><path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg>}
function Mark(){return <span className="nmb-logo"><svg viewBox="0 0 30 34" width="24" height="28" aria-hidden="true" fill="none"><path d="M15 32C13 24 3 20 3 11c6 0 10 6 12 11 3-5 6-11 12-12-1 9-6 15-12 22Zm0-12c-4-6-4-12 0-17 4 6 4 11 0 17Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg><span>NOMA<small>PARFUMERIE BOTANIQUE</small></span></span>}
function Photo({which,alt,hero=false}:{which:keyof typeof photos;alt:string;hero?:boolean}){return <img src={baseImage+photos[which]} alt={alt} width={which==="figo"||which==="resina"?1200:1440} height={which==="atelier"?1080:which==="figo"||which==="resina"?1200:960} loading={hero?"eager":"lazy"} fetchPriority={hero?"high":"auto"} decoding="async"/>}
function initialSamples():Sample[]{try{const val=JSON.parse(sessionStorage.getItem("noma-retail-v2")||"[]");return Array.isArray(val)?val.filter(x=>x&&notes.some(n=>n.id===x.id)&&sizes.some(s=>s===x.size)):[]}catch{return []}}
function initialNote(){const id=new URLSearchParams(location.search).get("acorde");return Math.max(0,notes.findIndex(n=>n.id===id))}

export default function Noma({page,base}:Props){
 const route=page==="colecao"||page==="perfume"||page==="atelier"?page:"inicio";
 const [idx,setIdx]=useState(initialNote),[size,setSize]=useState<(typeof sizes)[number]>("2 ml"),[samples,setSamples]=useState(initialSamples);
 const dialog=useRef<HTMLDialogElement>(null),open=useRef<HTMLButtonElement>(null);
 const item=notes[idx],current=samples.some(s=>s.id===item.id&&s.size===size);
 const link=(id:string)=>id==="inicio"?base:base+"/"+id;
 const cases=useMemo(()=>samples.map(s=>({item:notes.find(n=>n.id===s.id)!,size:s.size})),[samples]);
 useEffect(()=>{try{sessionStorage.setItem("noma-retail-v2",JSON.stringify(samples))}catch{/* Session may be unavailable. */}},[samples]);
 function toggleSample(id:string,amount:string){setSamples(old=>old.some(s=>s.id===id&&s.size===amount)?old.filter(s=>s.id!==id||s.size!==amount):[...old,{id,size:amount}])}
 return <div className={"nmb nmb-"+route}>
  <a className="nmb-skip" href="#nmb-main">Ir para o conteúdo</a>
  <header className="nmb-header"><a href={link("inicio")} aria-label="Noma Botanicals — início"><Mark/></a><nav aria-label="Navegação Noma Botanicals">{nav.map(([id,label])=><a href={link(id)} key={id} aria-current={route===id?"page":undefined}>{label}</a>)}</nav><button type="button" ref={open} onClick={()=>dialog.current?.showModal()}>Seleção <span>{samples.length}</span></button></header>
  <main id="nmb-main" tabIndex={-1}>
  {route==="inicio"?<>
   <section className="nmb-atlas" aria-labelledby="nmb-atlas-title">
    <div className="nmb-atlas-heading"><div><p className="nmb-kicker">NOMA · CADERNO OLFATIVO</p><h1 id="nmb-atlas-title">Terra<br className="nmb-desktop-break"/> Interior.</h1></div><p>Três perfumes, do floral mineral ao âmbar. Escolha uma matéria para abrir sua prancha.</p><span>EDIÇÃO 01<br/>TRÊS FRAGRÂNCIAS</span></div>
    <div className="nmb-atlas-stage">
     <div className="nmb-atlas-index">
      <p className="nmb-atlas-instruction" id="nmb-index-label"><span/> Índice de matérias</p>
      <div className="nmb-atlas-choices" role="group" aria-labelledby="nmb-index-label" onKeyDown={event=>{
       const offset=event.key==="ArrowLeft"||event.key==="ArrowUp"?-1:event.key==="ArrowRight"||event.key==="ArrowDown"?1:0;
       if(!offset&&event.key!=="Home"&&event.key!=="End")return;
       event.preventDefault();
       const next=event.key==="Home"?0:event.key==="End"?notes.length-1:(idx+offset+notes.length)%notes.length;
       setIdx(next);event.currentTarget.querySelectorAll("button")[next]?.focus();
      }}>
       {notes.map((n,i)=><button key={n.id} type="button" aria-pressed={i===idx} aria-controls="nmb-plate" onClick={()=>setIdx(i)}><span>{n.no}</span><strong>{n.name}</strong><small>{n.accord}</small><Arrow/></button>)}
      </div>
      <p className="nmb-atlas-hint">Pequeno atlas de raízes, folhas e resinas.</p>
     </div>
     <figure id="nmb-plate" className="nmb-atlas-plate" data-note={item.id} key={item.id}>
      <Photo which={editionArt[idx]} alt={editionVisual[idx]} hero={idx===0}/>
      <span className="nmb-plate-cross nmb-plate-cross-a" aria-hidden="true"/><span className="nmb-plate-cross nmb-plate-cross-b" aria-hidden="true"/>
      <figcaption><span>PRANCHA {item.no} <span aria-hidden="true">/</span> 03</span><em>{item.heart}</em></figcaption>
     </figure>
     <div className="nmb-atlas-description">
      <p className="nmb-kicker">REGISTRO / {item.no}</p>
      <p className="nmb-atlas-name">{item.name}</p>
      <dl><div><dt>Saída</dt><dd>{item.top}</dd></div><div><dt>Coração</dt><dd>{item.heart}</dd></div><div><dt>Fundo</dt><dd>{item.base}</dd></div></dl>
      <a className="nmb-atlas-link" href={link("perfume")+"?acorde="+item.id}>Conhecer o perfume <Arrow/></a>
     </div>
    </div>
    <p className="nmb-sr" role="status">Prancha em exibição: {item.name}, {item.accord}.</p>
   </section>
   <section className="nmb-home-story"><div><p className="nmb-kicker">TRÊS MATÉRIAS · TRÊS ATMOSFERAS</p><h2>À primeira<br/>impressão.</h2></div><p>Conheça as notas antes de escolher. Do floral mineral ao âmbar amadeirado, cada acorde tem um começo, um coração e algo que fica.</p></section>
   <section className="nmb-home-feature"><Photo which="collection" alt="Três frascos Noma em violeta, verde e âmbar sobre travertino."/><div><p className="nmb-kicker">NOMA · COLEÇÃO 01</p><h2>Três formas de voltar para a terra.</h2><a className="nmb-inline" href={link("colecao")}>Conhecer os acordes <Arrow/></a></div></section>
  </>:route==="colecao"?<>
   <section className="nmb-collection-intro"><p className="nmb-kicker">CATÁLOGO DE PERFUMARIA · EDIÇÃO 01</p><h1>A coleção<br/>Terra Interior.</h1><div><p>Três eaux de parfum, três pontos de partida. Explore as famílias olfativas e escolha um formato para sua seleção demonstrativa.</p><span>PALETA 01 / 03</span></div></section>
   <figure className="nmb-catalog-photo"><Photo which="collection" alt="Linha de frascos Noma sobre travertino em luz de estúdio." hero/><figcaption>NECESSAIRE OLFATIVA — COLEÇÃO TERRA INTERIOR</figcaption></figure>
   <section className="nmb-catalog" aria-label="Fragrâncias da coleção">{notes.map(n=><article key={n.id} style={{"--nmb-swatch":n.shade} as React.CSSProperties}><span>{n.no}</span><i aria-hidden="true"/><div><p>{n.accord}</p><h2>{n.name}</h2></div><p>{n.copy}</p><a className="nmb-inline" href={link("perfume")+"?acorde="+n.id}>Conhecer <span className="nmb-sr">{n.name}</span> <Arrow/></a></article>)}</section>
  </>:route==="perfume"?<>
   <section className="nmb-product">
    <div className="nmb-product-photo" data-perfume={item.id}><Photo which={editionArt[idx]} alt={editionVisual[idx]} hero/><span>ESTUDO {item.no} · TERRA INTERIOR</span></div>
    <div className="nmb-product-copy"><a className="nmb-inline" href={link("colecao")}><Arrow back/> Voltar à coleção</a><p className="nmb-kicker">EAU DE PARFUM · {item.accord}</p><h1>{item.name}.</h1><p>{item.copy}</p>
     <div className="nmb-choices" role="group" aria-label="Escolher fragrância">{notes.map((n,i)=><button type="button" key={n.id} aria-pressed={idx===i} onClick={()=>setIdx(i)}>{n.name}</button>)}</div>
     <h2>Formato</h2><div className="nmb-choices" role="group" aria-label="Escolher tamanho">{sizes.map(s=><button type="button" key={s} aria-pressed={s===size} onClick={()=>setSize(s)}>{s}</button>)}</div>
     <button className="nmb-btn" type="button" aria-pressed={current} onClick={()=>toggleSample(item.id,size)}>{current?"Retirar da seleção":"Guardar na seleção"} <span aria-hidden="true">{current?"−":"+"}</span></button><p className="nmb-disclaimer">Demonstração visual. Não há pagamento, venda ou envio.</p><p className="nmb-sr" role="status">{samples.length} itens na seleção.</p>
    </div>
   </section>
   <section className="nmb-notes" aria-labelledby="nmb-note-title"><div><p className="nmb-kicker">ANATOMIA DO ACORDE</p><h2 id="nmb-note-title">O que fica na pele.</h2></div><dl><div><dt>Saída · 01</dt><dd>{item.top}</dd></div><div><dt>Coração · 02</dt><dd>{item.heart}</dd></div><div><dt>Fundo · 03</dt><dd>{item.base}</dd></div></dl></section>
  </>:<>
   <section className="nmb-atelier-intro"><p className="nmb-kicker">PARFUMERIE BOTANIQUE · NOMA</p><h1>Um ateliê<br/>de matérias.</h1><p>O nosso estudo nasce da observação: as mãos, o tempo e o que uma matéria faz quando encontra outra.</p></section>
   <figure className="nmb-atelier-image"><Photo which="atelier" alt="Mãos observam matéria botânica em um ateliê de perfumaria iluminado pela janela." hero/><figcaption>MATÉRIAS EM ESTUDO / 01</figcaption></figure>
   <section className="nmb-atelier-text"><h2>Da planta<br/>à memória.</h2><div><p>Começamos com a textura, não com uma lista de ingredientes. A secura da raiz de íris, a aspereza da casca e a umidade de uma folha são referências de composição.</p><p>Noma Botanicals é um projeto conceitual de marca e comércio digital da Kubo Web. A coleção apresentada é fictícia.</p><a className="nmb-inline" href={link("colecao")}>Voltar aos perfumes <Arrow/></a></div></section>
  </>}
  </main>
  <footer className="nmb-footer"><a href={link("inicio")} aria-label="Noma Botanicals — início"><Mark/></a><p>Projeto conceitual autoral da Kubo Web. Marca e produtos fictícios.</p><a href={link("colecao")}>Terra Interior <Arrow/></a></footer>
  <dialog ref={dialog} aria-labelledby="nmb-selection-title" className="nmb-drawer" onClose={()=>open.current?.focus()} onClick={e=>{if(e.currentTarget===e.target)dialog.current?.close()}}>
   <div className="nmb-drawer-body"><div><h2 id="nmb-selection-title">Sua seleção.</h2><button type="button" aria-label="Fechar seleção" onClick={()=>dialog.current?.close()}>×</button></div>
    {cases.length?<ul>{cases.map(({item:n,size:s})=><li key={n.id+s}><span>{n.name} <small>{s}</small></span><button type="button" onClick={()=>toggleSample(n.id,s)} aria-label={"Remover "+n.name+" "+s}>Remover</button></li>)}</ul>:<p>Nenhum perfume escolhido.</p>}
    <p>Lista local de demonstração: não há envio, pagamento ou compra.</p><a className="nmb-inline" href={link("colecao")}>Explorar coleção <Arrow/></a>
   </div>
  </dialog>
 </div>
}
