import {useId,useRef,useState} from "react";
import "./Noma.css";

const editions = [
 {id:"01", name:"Íris de pedra", family:"Floral seco", origin:"Íris · semente de ambreta · cedro", description:"A delicadeza da íris contra uma base amadeirada. O acorde imaginado para uma manhã fria e luminosa.", moment:"Manhã fria", glass:"#55516b", mid:"#807c96", ink:"#dfcbb8", label:"#e8d6c5", petals:"#ad91ae"},
 {id:"02", name:"Folha de chuva", family:"Verde aromático", origin:"Folha de figo · alecrim · vetiver", description:"O cheiro imaginado de folhas partidas depois da chuva. Do verde cortante a um fundo terroso.", moment:"Depois da chuva", glass:"#475348", mid:"#89937a", ink:"#eddbbd", label:"#daddc1", petals:"#a8b987"},
 {id:"03", name:"Resina lenta", family:"Amadeirado âmbar", origin:"Bálsamo · casca de laranja · sândalo", description:"Casca cítrica e madeira macia, com um acorde resinoso que lembra o último sol numa parede de cal.", moment:"Fim de tarde", glass:"#65432e", mid:"#ad7651", ink:"#ecd9ba", label:"#e8c5a6", petals:"#cc936b"}
] as const;
type Edition = (typeof editions)[number];
const leaves = [[-18,393,248,1.03],[18,454,205,.91],[-12,478,169,1.12],[24,502,116,.8],[-21,154,353,.82],[12,109,304,.76],[-32,552,165,.77]] as const;

function Arrow({down=false}:{down?:boolean}){
 return <svg className={down?"nomaArrow nomaArrowDown":"nomaArrow"} width="15" height="15" viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M4 14 14 4m-7 0h7v7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function Emblem(){
 return <svg width="21" height="25" viewBox="0 0 28 32" fill="none" aria-hidden="true"><path d="M14 30C11 22 5 17 3 11 8 11 12 14 14 19 16 13 21 10 25 9 22 18 17 21 14 30ZM14 17C11 12 11 7 14 2 18 7 18 12 14 17Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/></svg>;
}

function StillLife({edition,light}:{edition:Edition;light:"morning"|"evening"}){
 const uid=useId().replace(/[^a-zA-Z0-9_-]/g,"");
 const id=(value:string)=>uid+"-"+value;
 const url=(value:string)=>"url(#"+id(value)+")";
 const isDay=light==="morning";
 return <svg className="nomaStill" viewBox="0 0 650 580" role="img" aria-label={"Ilustração original de frasco Noma, "+edition.name+", entre folhas sob luz de "+(isDay?"manhã":"fim de tarde")} xmlns="http://www.w3.org/2000/svg">
  <defs>
   <radialGradient id={id("room")} cx={isDay?".69":".36"} cy=".31" r=".78"><stop stopColor={isDay?"#a69075":"#5b4355"}/><stop offset=".53" stopColor={isDay?"#544c48":"#352637"}/><stop offset="1" stopColor="#201b22"/></radialGradient>
   <linearGradient id={id("plinth")} x2=".88" y2="1"><stop stopColor="#a78469"/><stop offset=".55" stopColor="#5b4541"/><stop offset="1" stopColor="#2b2228"/></linearGradient>
   <linearGradient id={id("plinth-front")} x2="0" y2="1"><stop stopColor="#5b4a43"/><stop offset="1" stopColor="#211a23"/></linearGradient>
   <linearGradient id={id("ray")} x1="1" y1="0" x2="0" y2="1"><stop stopColor={isDay?"#fff0cb":"#efb39b"} stopOpacity=".56"/><stop offset="1" stopColor="#faf1e7" stopOpacity="0"/></linearGradient>
   <linearGradient id={id("glass")} x2="1" y2=".85"><stop stopColor="#1e1721"/><stop offset=".08" stopColor={edition.mid}/><stop offset=".19" stopColor={edition.glass}/><stop offset=".7" stopColor={edition.mid}/><stop offset=".92" stopColor={edition.glass}/><stop offset="1" stopColor="#281e26"/></linearGradient>
   <linearGradient id={id("cap")}><stop stopColor="#130f16"/><stop offset=".18" stopColor="#4e3b43"/><stop offset=".35" stopColor="#201822"/><stop offset=".77" stopColor="#42343b"/><stop offset="1" stopColor="#131016"/></linearGradient>
   <linearGradient id={id("leaf")} y2="1"><stop stopColor={edition.petals}/><stop offset="1" stopColor="#474638"/></linearGradient>
   <filter id={id("shadow")}><feGaussianBlur stdDeviation="10"/></filter>
   <pattern id={id("cap-lines")} width="4" height="4" patternUnits="userSpaceOnUse"><path d="M1 0V4" stroke="#eee2da" strokeOpacity=".18" strokeWidth=".55"/></pattern>
   <pattern id={id("grain")} width="7" height="11" patternUnits="userSpaceOnUse"><path d="M0 1h2m3 6h1m-4 3h1" stroke="#f2e2d3" strokeOpacity=".14" strokeWidth=".42"/></pattern>
   <g id={id("sprig")}><path d="M0 106C15 76 23 47 24 0" fill="none" stroke="#b8a989" strokeWidth="1.5"/>{[8,21,34,47,60].map((y,i)=><g key={y} transform={"translate("+ (20-i*3) +" "+ y +") rotate("+(-5+i*2)+")"}><path d="M0 12C-1-6-13-14-24-18c-2 15 11 30 24 30ZM0 10C8-6 18-16 28-18c-1 16-15 27-28 28Z" fill={url("leaf")} stroke="#d9bea1" strokeOpacity=".19" strokeWidth=".7"/><path d="M-19-12 0 11l21-22" fill="none" stroke="#ded0aa" strokeOpacity=".46" strokeWidth=".65"/></g>)}</g>
  </defs>
  <rect width="650" height="580" fill={url("room")}/>
  <path d={isDay?"M398 0h97L269 580H78ZM526 0h58L452 580H305Z":"M74 0h61l427 580H409ZM161 0h39l450 555v25h-46Z"} fill={url("ray")} opacity={isDay?".83":".43"}/>
  <path d="M0 501 650 365v215H0Z" fill={url("plinth-front")}/>
  <path d="M0 484 650 350v92L110 572 0 549Z" fill={url("plinth")}/>
  <path d="M0 484 650 350M111 572 650 442" stroke="#d7ae89" strokeOpacity=".35"/>
  <ellipse cx="339" cy="462" rx="175" ry="25" transform="rotate(-12 339 462)" fill="#161016" opacity=".72" filter={url("shadow")}/>
  <g opacity=".62">{leaves.map(([r,x,y,scale])=><use key={x} href={"#"+id("sprig")} transform={"translate("+x+" "+y+") rotate("+r+") scale("+scale+")"}/>)}</g>
  <path d="M178 480C333 381 416 340 577 304M425 375C483 323 507 281 520 226M255 434C192 418 148 388 108 332" stroke="#ad9571" strokeWidth="1.65" fill="none" strokeOpacity=".5"/>
  <g transform="translate(215 122)">
   <path d="M101 70h82l16 86c27 17 48 33 48 66l-2 113c-.5 15-8 23-22 26l-159 14c-18 1-31-5-34-26L15 229c-4-35 11-55 49-74z" fill="#17141c" opacity=".53" transform="translate(17 9)" filter={url("shadow")}/>
   <path d="M92 68h74l6 56c0 11 17 18 29 24 17 10 23 21 23 42v131c0 16-9 29-27 31H63c-19-1-29-11-29-31V190c0-21 6-32 24-42 13-7 30-13 30-24z" fill={url("glass")} stroke="#dcc2a7" strokeOpacity=".43" strokeWidth="1.35"/>
   <path d="M41 189c4-23 19-31 43-43m128 34c-5-16-17-23-30-28M45 201v110c0 18 5 27 15 29m150-137v119q-1 14-11 20" fill="none" stroke={edition.ink} strokeOpacity=".48" strokeWidth="2.2"/>
   <path d="M81 48q0-7 7-7h82q7 0 7 7v59H81Z" fill={url("cap")} stroke="#94816e" strokeOpacity=".57"/>
   <path d="M84 48h90v54H84Z" fill={url("cap-lines")} opacity=".76"/>
   <ellipse cx="129" cy="47" rx="47" ry="6" fill="#68525b" stroke="#d0b49b" strokeOpacity=".27"/>
   <path d="M87 106h85v13H87z" fill="#9f7760" opacity=".64"/>
   <rect x="66" y="192" width="126" height="110" rx="1.5" fill={edition.label} stroke="#b49985"/>
   <rect x="71" y="197" width="116" height="100" fill="none" stroke="#432f37" strokeOpacity=".42" strokeWidth=".75"/>
   <text x="129" y="222" textAnchor="middle" fontFamily="Georgia,serif" letterSpacing="5" fontSize="21" fill="#34262c">NOMA</text>
   <path d="M94 230h70" stroke="#6a514f" strokeWidth=".65"/>
   <text x="129" y="252" textAnchor="middle" fontFamily="Georgia,serif" fontSize="12" fill="#34262c">{edition.name}</text>
   <text x="129" y="272" textAnchor="middle" fontFamily="sans-serif" letterSpacing="2" fontSize="6.5" fill="#4f3d42">ESTUDO {edition.id} · 30 ML</text>
   <path d="M60 318c44 10 92 8 134-1l6 20c-47 8-100 7-148-2z" fill={edition.ink} opacity=".16"/>
  </g>
  <use href={"#"+id("sprig")} transform="translate(510 361) rotate(34) scale(1.12)" opacity=".86"/>
  <use href={"#"+id("sprig")} transform="translate(130 403) rotate(-60) scale(.96)" opacity=".84"/>
  <rect width="650" height="580" fill={url("grain")} opacity=".6"/>
 </svg>;
}

export default function Noma(){
 const [current,setCurrent]=useState(0);
 const [light,setLight]=useState<"morning"|"evening">("morning");
 const [samples,setSamples]=useState<number[]>([]);
 const dialog=useRef<HTMLDialogElement>(null);
 const openButton=useRef<HTMLButtonElement>(null);
 const edition=editions[current];
 const selected=samples.includes(current);
 function toggleSample(index:number){
  setSamples(old=>old.includes(index)?old.filter(item=>item!==index):[...old,index]);
 }
 return <div className="nomaDemo">
  <a href="#noma-main" className="nomaSkip">Pular para o conteúdo do protótipo</a>
  <header className="nomaHeader">
   <a href="#noma-main" aria-label="Noma Botanicals — início"><Emblem/><span>NOMA<i>BOTANICALS</i></span></a>
   <nav aria-label="Navegação Noma"><a href="#noma-acordes">Acordes</a><a href="#noma-luz">Luz &amp; matéria</a></nav>
   <button type="button" ref={openButton} onClick={()=>dialog.current?.showModal()}>Amostras <span>{samples.length}</span></button>
  </header>
  <div className="nomaMain" id="noma-main" tabIndex={-1}>
   <section className="nomaHero" aria-labelledby="noma-title">
    <div className="nomaLead"><div className="nomaKicker"><span/> ATELIÊ DE FRAGRÂNCIAS · EDIÇÃO CONCEITUAL</div>
     <h1 id="noma-title">A natureza<br/>em <em>outra luz.</em></h1>
     <p>Três acordes imaginados a partir de folhas, raízes e resinas. Um pequeno arquivo de cheiros que a memória quase reconhece.</p>
     <a className="nomaCTA" href="#noma-acordes">Explorar os acordes <Arrow down/></a>
     <div className="nomaEdition"><span>ESTUDO {edition.id} / 03</span><span>{edition.moment}</span></div>
    </div>
    <figure className="nomaPlate" key={edition.id}>
     <StillLife edition={edition} light={light}/>
     <figcaption><span>Prancha olfativa  /  {edition.id}</span><em>{edition.name}</em></figcaption>
    </figure>
   </section>
   <section className="nomaAccords" id="noma-acordes" aria-labelledby="noma-accord-title">
    <div className="nomaSectionTop"><p className="nomaKicker"><span/> CATÁLOGO · 01 A 03</p><h2 id="noma-accord-title">Uma pequena coleção<br/>de <em>impressões.</em></h2></div>
    <div className="nomaCatalog">
     <div className="nomaAccordList" role="group" aria-label="Escolher acorde botânico">
      {editions.map((item,i)=><button key={item.id} type="button" aria-pressed={i===current} onClick={()=>setCurrent(i)}><span>{item.id}</span><strong>{item.name}</strong><Arrow/></button>)}
     </div>
     <div className="nomaAccordDetail">
      <div aria-live="polite"><span className="nomaFamily">{edition.family}</span><h3>{edition.name}</h3><p>{edition.description}</p><p className="nomaNotes">{edition.origin}</p></div>
      <button className="nomaSample" type="button" aria-pressed={selected} onClick={()=>toggleSample(current)}>{selected?"Remover da seleção":"Adicionar à seleção"}<span aria-hidden="true">{selected?"−":"+"}</span></button>
      <p className="nomaNoCommerce">Seleção demonstrativa. Não há compras nem envios.</p>
     </div>
    </div>
   </section>
   <section className="nomaLight" id="noma-luz" aria-labelledby="noma-light-title">
    <div><p className="nomaKicker"><span/> ESTUDO DE MATÉRIA</p><h2 id="noma-light-title">O mesmo frasco,<br/><em>outra hora.</em></h2><p>A cor do vidro não é fixa: a sombra, o rótulo e os reflexos mudam conforme a luz. Compare as duas cenas da edição selecionada.</p>
     <div className="nomaLightModes" role="group" aria-label="Iluminação da cena">
      <button type="button" aria-pressed={light==="morning"} onClick={()=>setLight("morning")}>Manhã</button>
      <button type="button" aria-pressed={light==="evening"} onClick={()=>setLight("evening")}>Fim de tarde</button>
     </div>
    </div>
    <figure key={light}><StillLife edition={edition} light={light}/><figcaption>{edition.name} · {light==="morning"?"Manhã":"Fim de tarde"}</figcaption></figure>
   </section>
  </div>
  <footer className="nomaFooter"><div><Emblem/> NOMA BOTANICALS</div><p>Protótipo autoral da Kubo Web. Marca, fragrâncias e embalagens fictícias.</p><a href="#noma-main">Voltar ao início ↑</a></footer>
  <dialog ref={dialog} className="nomaDrawer" aria-labelledby="noma-samples-title" onClose={()=>openButton.current?.focus()} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}}>
   <div className="nomaDrawerContent"><header><h2 id="noma-samples-title">Seleção de amostras</h2><button type="button" onClick={()=>dialog.current?.close()} aria-label="Fechar seleção">×</button></header>
    {samples.length?<ul>{samples.map(i=><li key={i}><span>{editions[i].name}</span><button type="button" aria-label={"Remover "+editions[i].name} onClick={()=>toggleSample(i)}>Remover</button></li>)}</ul>:<p>Nenhum acorde selecionado.</p>}
    <p>Esta lista só existe nesta sessão de demonstração. Nenhuma amostra será enviada.</p>
   </div>
  </dialog>
 </div>;
}
