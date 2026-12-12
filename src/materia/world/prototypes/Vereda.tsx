import { useId, useState } from "react";
import "./Vereda.css";

type RoomKey = "patio" | "sala" | "galeria";
const rooms = {
  patio: { n: "01", label: "Pátio", title: "O exterior como centro.", text: "Um pátio descoberto traz luz para o centro da planta. A circulação acompanha o jardim, em vez de atravessar a sala.", material: "Pedra natural", dimension: "30 m²", shape: "M111 60h118v96H111z", anchor: [171, 109] },
  sala: { n: "02", label: "Sala", title: "Uma sala que respira.", text: "As portas de correr prolongam o piso da sala até o pátio. O teto mais baixo na circulação marca a passagem para o espaço aberto.", material: "Carvalho natural", dimension: "38 m²", shape: "M229 60h118v96H229z", anchor: [291, 109] },
  galeria: { n: "03", label: "Galeria", title: "Entre sombra e jardim.", text: "O corredor ganha largura para parar, sentar e ver o jardim. Um brise filtra a luz da tarde sobre a parede de cal.", material: "Cal pigmentada", dimension: "16 m²", shape: "M111 156h236v43H111z", anchor: [234, 179] },
} as const;

function Sign() {
  return <svg viewBox="0 0 34 34" aria-hidden="true"><path d="M4 5l13 24L30 5M10 5l7 13 7-13M6 26h22" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square"/></svg>;
}

function Pavilion({ light, id }: { light: number; id: string }) {
  const ref = (key: string) => `url(#${id}-${key})`;
  const dim = light / 100;
  return <svg className="vereda-pavilion" viewBox="0 0 1200 760" role="img" aria-label="Ilustração em perspectiva de um pavilhão de tijolo terroso, jardim e espelho d’água, com luz ajustável">
    <defs>
      <linearGradient id={id+"-sky"} x2="0" y2="1"><stop stopColor={dim > .55 ? "#29232a" : "#77837d"}/><stop offset=".57" stopColor={dim > .55 ? "#bf8862" : "#dbc7a2"}/><stop offset="1" stopColor="#b49f80"/></linearGradient>
      <linearGradient id={id+"-earth"} x2=".7" y2="1"><stop stopColor="#523b29"/><stop offset=".52" stopColor="#987555"/><stop offset="1" stopColor="#1f2e25"/></linearGradient>
      <linearGradient id={id+"-front"} x2=".6" y2="1"><stop stopColor="#dba77e"/><stop offset=".37" stopColor="#b77855"/><stop offset="1" stopColor="#654232"/></linearGradient>
      <linearGradient id={id+"-inside"} x2="1" y2=".7"><stop stopColor="#302820"/><stop offset=".61" stopColor={dim > .55 ? "#ad633d" : "#bb9274"}/><stop offset="1" stopColor="#584638"/></linearGradient>
      <linearGradient id={id+"-water"} x2=".45" y2="1"><stop stopColor="#59695c"/><stop offset=".49" stopColor="#314439"/><stop offset="1" stopColor="#172c25"/></linearGradient>
      <linearGradient id={id+"-glaze"} x2=".9" y2="1"><stop stopColor="#c3cfb5" stopOpacity=".53"/><stop offset=".46" stopColor="#b9b9a1" stopOpacity=".05"/><stop offset="1" stopColor="#533e34" stopOpacity=".7"/></linearGradient>
      <pattern id={id+"-brick"} width="15" height="8" patternUnits="userSpaceOnUse"><path d="M0 0h15M0 4h15M4 0v4M11 4v4" stroke="#381d14" strokeWidth=".38" opacity=".57"/></pattern>
      <filter id={id+"-grain"}><feTurbulence baseFrequency=".83" numOctaves="3" seed="11" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
      <radialGradient id={id+"-vignette"}><stop offset=".22" stopColor="#14241b" stopOpacity="0"/><stop offset="1" stopColor="#0e1914" stopOpacity=".37"/></radialGradient>
    </defs>
    <path d="M0 0h1200v760H0z" fill={ref("sky")}/>
    <g opacity={.84-dim*.28}>
      <circle cx={849+dim*174} cy={150+dim*116} r={24+dim*5} fill="#fbe1bb"/>
      <path d="M0 387l56-23 41 10 53-27 64-10 45 13 59-61 85 19 48-42 72 26 44-9 55 38 50-13 76 33 51-24 68 2 24 20 45-19 124 36v151H0Z" fill="#56635a"/>
      <path d="M0 428l61-27 78 9 37-26 51 7 39-41 89 17 38-21 88 11 82 16 39-39 61-3 52 27 35-8 79 38 40-11 82 2 31-25 118 23v67H0Z" fill="#445346"/>
    </g>
    <path d="M0 487l1200 5v268H0Z" fill={ref("earth")}/>
    <path d="M24 529l232-45 922 33-177 50L0 593Z" fill="#c49a72"/>
    <path d="M240 522l753 16-89 222H39Z" fill={ref("water")}/>
    <path d="M242 524l751 16-10 18-754-17Z" fill="#cad0a2" opacity=".42"/>
    <path d="M973 560l-46 142-171-4 86-151Z" fill="#879d75" opacity=".2"/>
    <path d="M504 534l-99 226H219l173-228Z" fill="#c38d67" opacity=".25"/>
    <path d="M581 533l116 227H475l-19-225Z" fill="#c69065" opacity=".14"/>
    <g opacity=".35" fill="none" stroke="#cfdbb3" strokeWidth=".65">
      {Array.from({length:19},(_,i)=>{
        const y=544+i*i*.53;
        return <path key={i} d={`M${235-i*9} ${y}q${26+i*7} ${i*.31} ${61+i*16} 0m${50+i*1.2} 0h${111+i*5}`}/>;
      })}
    </g>
    <path d="M350 301l525-39 187 52-521 81Z" fill="#54392e"/>
    <path d="M542 391l520-78v196l-520 31Z" fill="#6f4938"/>
    <path d="M542 394l520-80v196l-520 30Z" fill={ref("brick")} opacity=".58"/>
    <path d="M157 347l193-46 192 91v148l-385-21Z" fill={ref("front")}/>
    <path d="M157 346l193-45 192 91v148l-385-21Z" fill={ref("brick")}/>
    <path d="M239 383l93-30 167 66v101l-260-9Z" fill={ref("inside")}/>
    <path d="M240 505l101-9 157 24Z" fill="#d6ae87"/>
    <path d="M338 362v134l160 24v-101Z" fill={ref("glaze")}/>
    <path d="M237 385l105-33m-87 27v132m37-140v142m47-159v165m56-146v147m55-125v126m49-104v106" fill="none" stroke="#41382d" strokeWidth="3"/>
    <path d="M546 394l515-76-34 14-479 79Z" fill="#d49c70"/>
    <path d="M600 413l296-41v133l-296 21Z" fill={ref("inside")}/>
    <path d="M617 423l72-10v104l-72 6Zm110-15 65-9v108l-65 6Zm106-15 53-7v113l-53 5Z" fill={ref("glaze")}/>
    <path d="M600 414l297-44v136l-297 21Zm45-6v115m45-121v118m47-125v123m47-130v127m50-134v130m45-136v133" stroke="#33261f" fill="none" strokeWidth="3"/>
    <path d="M947 362l80-13v155l-80 6Z" fill="#ba885e" opacity=".72"/>
    <path d="M951 365l75-14m-75 27 75-13m-76 26 76-12m-76 26 76-12m-76 27 76-11m-76 24 76-10m-76 25 76-11m-76 24 76-10m-76 26 76-10m-76 26 76-10" stroke="#4a3023" opacity=".74"/>
    <path d="M155 522l391 19 518-33v14l-520 35-391-21Z" fill="#dac5a5"/>
    <path d="M153 537l391 19 520-34v7l-520 42-391-25Z" fill="#6b5845"/>
    <g fill="#283f31">
      <path d="M1200 343q-61-19-130 10-43 20-102 43l129-41-76 80 112-71-46 116 74-97-8 149 47-90Z"/>
      <path d="M0 474q54-49 117-16l-33 20-73 10 52 6-63 33Z"/>
      <path d="M0 581q159 18 211-26-20 28-118 66 94-20 141-16l-72 21 57-4L0 695Z"/>
      <path d="M1200 583q-152 43-237 100 123-50 183-44l-79 40 133-19Z"/>
    </g>
    <g opacity={dim*.22}><path d="M0 0h1200v760H0z" fill="#262439"/></g>
    <path d="M0 0h1200v760H0z" fill={ref("vignette")}/>
    <path d="M0 0h1200v760H0z" filter={ref("grain")} opacity=".13" style={{mixBlendMode:"soft-light"}}/>
  </svg>;
}

export default function Vereda() {
  const id = useId().replace(/:/g, "");
  const [light, setLight] = useState(27);
  const [selected, setSelected] = useState<RoomKey>("patio");
  const room = rooms[selected];
  const hour = 10 + Math.floor(light * 8 / 100);
  const minutes = String(Math.floor((light*8/100 % 1)*60)).padStart(2,"0");
  return <article className="vereda-site">
    <a className="vereda-skip" href={`#${id}-opening`}>Pular para o projeto</a>
    <header className="vereda-header">
      <a href={`#${id}-opening`} className="vereda-brand" aria-label="Casa Vereda, início"><Sign/><span>CASA<br/>VEREDA</span></a>
      <nav aria-label="Navegação Casa Vereda"><a href={`#${id}-plan`}>Planta</a><a href={`#${id}-atelier`}>Matéria</a></nav>
      <span className="vereda-tag">ESTUDO CONCEITUAL</span>
    </header>
    <section className="vereda-opening" id={`${id}-opening`} aria-labelledby={`${id}-title`}>
      <div className="vereda-openingcopy"><span className="vereda-eyebrow"><i/> CADERNO Nº 01 · ARQUITETURA</span>
      <h1 id={`${id}-title`}>A casa que<br/><em>escuta o lugar.</em></h1>
      <p>Um estudo de residência em torno de um pátio. O projeto começa pelo caminho da luz.</p>
      <a className="vereda-link" href={`#${id}-plan`}>Explorar a planta <span aria-hidden="true">↓</span></a></div>
      <figure className="vereda-hero">
        <div className="vereda-frame"><Pavilion light={light} id={id}/></div>
        <figcaption><span>FIG. 01 / PÁTIO E ESPELHO D’ÁGUA</span><span>ILUSTRAÇÃO AUTORAL</span></figcaption>
        <div className="vereda-light"><label htmlFor={`${id}-light`}>Luz do dia</label><input id={`${id}-light`} type="range" value={light} min="0" max="100" aria-valuetext={`${hour}h${minutes}`} onChange={e=>setLight(Number(e.target.value))}/><output htmlFor={`${id}-light`}>{hour}h{minutes}</output></div>
      </figure>
    </section>
    <section className="vereda-planning" id={`${id}-plan`} aria-labelledby={`${id}-plan-title`}>
      <div className="vereda-plan-head"><p className="vereda-eyebrow">02 / CORTE HORIZONTAL</p><h2 id={`${id}-plan-title`}>Leia a planta.</h2><p>Escolha um ambiente e veja o que orientou seu desenho.</p></div>
      <div className="vereda-plan-body">
        <div className="vereda-diagram"><svg viewBox="66 25 314 230" role="img" aria-label={`Planta baixa ilustrativa com ${room.label.toLowerCase()} em destaque`}>
          <defs><pattern id={id+"-hatch"} width="6" height="6" patternUnits="userSpaceOnUse"><path d="M-2 2 2-2M0 6l6-6M4 8l6-6" fill="none" stroke="#9e998a" strokeWidth=".4"/></pattern></defs>
          <path d="M90 37h278v182H90zM111 60h236v139H111z" fill={`url(#${id}-hatch)`} fillRule="evenodd" stroke="#726d59" strokeWidth=".5"/>
          <path d={room.shape} fill="#b67755" opacity=".59"/>
          <path d="M111 60h236v139H111zm118 0v96m-118 0h236m-236 5h236" fill="none" stroke="#32382e" strokeWidth="1.7"/>
          <path d="M122 68v75h94V68zM258 83h72v26h-72zm-8 39h45v22h-45zM282 171h42v16h-42z" fill="none" stroke="#746b59" strokeWidth=".8"/>
          <path d="M105 48h248m-248-3v6m248-6v6M101 59v140m-3-140h6m-6 140h6m8 17h42m-42 3v-6m42 6v-6" stroke="#726d59" strokeWidth=".7"/>
          <path d="M134 99q16-33 39 0-16 26-39 0Zm12 26q11-19 27-4-13 18-27 4Z" fill="#657b57" opacity=".7"/>
          <circle cx={room.anchor[0]} cy={room.anchor[1]} r="8" fill="#253a2b"/><text x={room.anchor[0]} y={room.anchor[1]+2.5} fill="#fff7e9" textAnchor="middle" fontSize="7">{room.n}</text>
          <text x="112" y="233" fill="#665b48" fontSize="6.7">PLANTA CONCEITUAL · SEM ESCALA</text>
          <path d="M343 233v-18m-3 6 3-6 3 6" stroke="#665b48" strokeWidth=".8"/><text x="350" y="224" fill="#665b48" fontSize="6">N</text>
        </svg></div>
        <div className="vereda-room">
          <div className="vereda-controls" role="group" aria-label="Escolher ambiente">{(Object.keys(rooms) as RoomKey[]).map(key=><button type="button" key={key} aria-pressed={selected===key} onClick={()=>setSelected(key)}>{rooms[key].label}</button>)}</div>
          <div className="vereda-roomcopy" aria-live="polite" aria-atomic="true"><p className="vereda-eyebrow">AMBIENTE / {room.n}</p><h3>{room.title}</h3><p>{room.text}</p><dl><div><dt>Material</dt><dd>{room.material}</dd></div><div><dt>Área ilustrativa</dt><dd>{room.dimension}</dd></div></dl></div>
        </div>
      </div>
    </section>
    <section className="vereda-atelier" id={`${id}-atelier`} aria-labelledby={`${id}-atelier-title`}>
      <div className="vereda-atelierswatch" aria-hidden="true"><i/><i/><i/><span>VEREDA / AMOSTRA Nº 01</span></div>
      <div><p className="vereda-eyebrow">03 / PALETA MATERIAL</p><h2 id={`${id}-atelier-title`}>Matéria que guarda luz.</h2><p>Tijolo maciço para a fachada, cal clara na galeria e pedra escura no espelho d’água. A combinação aproxima o interior do terreno, sem esconder as diferenças de textura.</p><a className="vereda-link" href={`#${id}-opening`}>Voltar ao pátio <span aria-hidden="true">↑</span></a></div>
    </section>
    <footer className="vereda-footer"><Sign/><p>Casa Vereda · Arquitetura e interiores<br/><small>Estudo fictício de direção de arte. Não é um imóvel disponível.</small></p></footer>
  </article>;
}
