import { useState, type CSSProperties } from "react";
import "./orbit-showcase.css";

const fields = [
  {name:"Websites",headline:"Presença que se reconhece.",caption:"Sites que apresentam sua marca e tornam o primeiro contato simples.",href:"/servicos/sites-institucionais",icon:"M2 3h20v18H2zM2 8h20M6 5.5h1m2 0h1",tint:"#d6ead0"},
  {name:"Landing pages",headline:"Uma oferta em foco.",caption:"Uma página feita para explicar, convencer e levar a uma ação.",href:"/servicos/landing-pages",icon:"M3 4h18v16H3zM7 8h10m-10 4h6m-6 4h8",tint:"#e9d5a5"},
  {name:"Google Ads",headline:"Anúncio com destino.",caption:"Campanhas de busca e páginas organizadas para medir oportunidades.",href:"/servicos/anuncios",icon:"M3 20h18M6 16l4-5 4 2 5-7m-4 0h4v4",tint:"#c6dcd5"},
  {name:"Aplicativos",headline:"Menos atrito no uso.",caption:"Interfaces e sistemas pensados para a rotina de quem usa.",href:"/servicos/aplicativos",icon:"M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM10 18h4",tint:"#cbd7e4"},
] as const;

function Glyph({ path }: { path: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35"><path d={path} strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function Sculpture() {
  return <svg viewBox="0 0 420 420" className="kubo-orbit__sculpture" focusable="false">
    <defs>
      <linearGradient id="kw-ob-ridge" x2=".85" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#fbfaf0"/><stop offset=".18" stopColor="#a9c5a8"/><stop offset=".43" stopColor="#2e5041"/><stop offset=".68" stopColor="#101d16"/><stop offset=".9" stopColor="#66816b"/><stop offset="1" stopColor="#26392e"/></linearGradient>
      <linearGradient id="kw-ob-fold" x1="1" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#102715"/><stop offset=".3" stopColor="#5f866c"/><stop offset=".48" stopColor="#cde4be"/><stop offset=".55" stopColor="#879e81"/><stop offset=".75" stopColor="#192c22"/><stop offset="1" stopColor="#101d17"/></linearGradient>
      <linearGradient id="kw-ob-glass" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#e8f3d2" stopOpacity=".9"/><stop offset=".35" stopColor="#c1e4b7" stopOpacity=".35"/><stop offset=".62" stopColor="#527c51" stopOpacity=".12"/><stop offset=".82" stopColor="#a2b79b" stopOpacity=".5"/><stop offset="1" stopColor="#627a66" stopOpacity=".16"/></linearGradient>
      <radialGradient id="kw-ob-shadow"><stop stopColor="#15271c" stopOpacity=".56"/><stop offset="1" stopColor="#15271c" stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx="215" cy="360" rx="163" ry="36" fill="url(#kw-ob-shadow)"/>
    <path d="M83 267L126 146L293 58L267 179L167 299Z" fill="url(#kw-ob-ridge)" stroke="#66836f"/>
    <path d="M126 146L222 210L293 58L265 70Z" fill="url(#kw-ob-glass)" stroke="#d2e6ba" strokeOpacity=".8"/>
    <path d="M167 299L222 210L362 134L327 257L186 339Z" fill="url(#kw-ob-fold)" stroke="#6d9179"/>
    <path d="M222 210L268 232L362 134L268 159Z" fill="url(#kw-ob-glass)" stroke="#b1caa6"/>
    <path d="M83 267L167 299L186 339L110 302Z" fill="#263d32" stroke="#7a9781"/>
    <path d="M126 146L222 210L268 232L327 257M167 299l101-67m0 0 25-174" fill="none" stroke="#d1e4bf" strokeOpacity=".73"/>
    <path d="M130 159L221 221L268 242L330 269M133 170L215 230L262 253L309 272M137 183L209 238L264 262M144 199L203 249L258 271" stroke="#d7e7cf" strokeOpacity=".24" fill="none"/>
    <path d="M126 146L83 267L167 299L222 210Z" fill="url(#kw-ob-glass)" opacity=".4"/>
  </svg>;
}

export function OrbitShowcase() {
  const [active, setActive] = useState(0);
  const current=fields[active];
  return <section className="kubo-orbit" aria-labelledby="kubo-orbit-title">
    <div className="kubo-orbit__edition"><span>ESTÚDIO EM MOVIMENTO</span><span>KW—26 &nbsp; · &nbsp; MATÉRIA DIGITAL</span></div>
    <div className="kubo-orbit__intro">
      <div><h2 id="kubo-orbit-title">Quatro forças.<br/><em>Uma direção.</em></h2></div>
      <p>Da forma como sua marca aparece ao jeito como as pessoas usam seu produto. Escolha uma frente para ver o que a Kubo constrói.</p>
    </div>
    <div className="kubo-orbit__plate" aria-hidden="true" style={{"--kubo-orbit-tint":current.tint} as CSSProperties}>
      <div className="kubo-orbit__diagnostic"><span>SISTEMA / 04</span><span>0{active+1} / {current.name}</span></div>
      <div className="kubo-orbit__field">
        <div className="kubo-orbit__rail"/>
        <div className="kubo-orbit__object" style={{rotate:(active*90)+"deg"}}><Sculpture/></div>
        <div className="kubo-orbit__axis">
          <div className="kubo-orbit__spin">
            {fields.map((field,index)=><div key={field.name} className="kubo-orbit__satellite" data-lit={active===index} style={{"--kubo-orbit-angle":`${70+index*90}deg`,"--kubo-orbit-tint":field.tint} as CSSProperties}><Glyph path={field.icon}/></div>)}
          </div>
        </div>
      </div>
      <div className="kubo-orbit__coordinate"><span>ÓRBITA KUBO</span><span>{["ARQUITETURA","CONVERSÃO","AQUISIÇÃO","INTERFACE"][active]}</span></div>
    </div>
    <div className="kubo-orbit__console">
      <div className="kubo-orbit__selectors" role="group" aria-label="Frentes da Órbita">
        {fields.map((field,index)=><button type="button" key={field.name} aria-pressed={active===index} aria-controls="kubo-orbit-details" onClick={()=>setActive(index)}><span>0{index+1}</span>{field.name}</button>)}
      </div>
      <div id="kubo-orbit-details" className="kubo-orbit__details">
        <div aria-live="polite"><strong>{current.headline}</strong><p>{current.caption}</p></div>
        <a href={current.href}>Explorar {current.name}<span aria-hidden="true" className="kubo-orbit__arrow"><Glyph path="M5 19 19 5M7 5h12v12"/></span></a>
      </div>
    </div>
  </section>;
}
