import { useId, useState } from "react";
import "./Aurea.css";

const materials = {
  onyx:{name:"Ônix", dial:"#161e1a", light:"#63736a", steel:"#a4a99e", strap:"#1f221c", note:"Mostrador escuro, aço escovado."},
  gold:{name:"Champagne", dial:"#63452a", light:"#ba9258", steel:"#cda777", strap:"#543524", note:"Dourado pálido, couro conhaque."},
  blue:{name:"Meia-noite", dial:"#122837", light:"#56849f", steel:"#9dafb8", strap:"#102030", note:"Azul petróleo, aço polido."}
} as const;
type Material=keyof typeof materials;
const indexes=Array.from({length:60},(_,i)=>i);
const rays=Array.from({length:88},(_,i)=>i);
function Meridian({finish,back}:{finish:Material;back:boolean}){
  const key=useId().replace(/:/g,"");
  const u=(name:string)=>"url(#"+key+name+")";
  const m=materials[finish];
  return <svg className="aur-watch" viewBox="0 0 400 455" role="img" aria-label={"Meridian, "+m.name+", "+(back?"movimento no verso":"mostrador de frente")}>
    <defs>
      <linearGradient id={key+"steel"} x2=".92" y2=".8">
        <stop stopColor="#343c36"/><stop offset=".19" stopColor={m.steel}/><stop offset=".33" stopColor="#e5e5d9"/><stop offset=".5" stopColor="#5d6158"/><stop offset=".76" stopColor={m.steel}/><stop offset="1" stopColor="#252923"/>
      </linearGradient>
      <linearGradient id={key+"rim"} x2=".28" y2="1">
        <stop stopColor="#e3e2d1"/><stop offset=".26" stopColor={m.steel}/><stop offset=".54" stopColor="#292d28"/><stop offset=".9" stopColor="#a6a99a"/><stop offset="1" stopColor="#eae5d4"/>
      </linearGradient>
      <linearGradient id={key+"strap"} x2="1" y2=".14">
        <stop stopColor="#080908"/><stop offset=".35" stopColor={m.strap}/><stop offset=".56" stopColor={m.light}/><stop offset=".64" stopColor={m.strap}/><stop offset="1" stopColor="#080908"/>
      </linearGradient>
      <radialGradient id={key+"dial"} cx=".36" cy=".26" r=".8"><stop stopColor={m.light}/><stop offset=".5" stopColor={m.dial}/><stop offset="1" stopColor="#111611"/></radialGradient>
      <linearGradient id={key+"crystal"} x2="1" y2=".65"><stop stopColor="#eeeede" stopOpacity=".21"/><stop offset=".46" stopColor="#eeeede" stopOpacity=".03"/><stop offset=".76" stopColor="#eeeede" stopOpacity="0"/></linearGradient>
      <pattern id={key+"brush"} width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 .5h3" stroke="#fff" opacity=".22" strokeWidth=".4"/></pattern>
      <pattern id={key+"stitch"} width="6" height="10" patternUnits="userSpaceOnUse"><path d="M2 1l2 5" stroke="#dcb681" opacity=".6"/></pattern>
      <clipPath id={key+"clip"}><circle cx="200" cy="230" r="106"/></clipPath>
      <filter id={key+"shadow"} x="-.3" y="-.3" width="1.6" height="1.7"><feDropShadow dx="14" dy="16" stdDeviation="15" floodColor="#050704" floodOpacity=".65"/></filter>
    </defs>
    <g filter={u("shadow")}>
      <path d="M148 38c2-9 25-12 52-12s50 3 52 12l10 128H138zM140 308h120l-9 118c-3 8-21 13-51 13s-48-5-52-13z" fill={u("strap")} stroke="#0b0b0a" strokeWidth="2"/>
      <path d="M149 43h6l-5 101h-6zm96 0h7l5 101h-6zm-98 282h7l4 100h-6zm100 0h7l-5 100h-6z" fill={u("stitch")}/>
      <path d="m133 118 23 15 88 0 23-15 8 39-19 25H144l-19-25zm0 223 23-14h88l23 14 8-40-19-24H144l-19 24z" fill={u("steel")} stroke="#282b24"/>
      <rect x="315" y="216" width="17" height="28" rx="5" fill={u("rim")} stroke="#73766d"/>
      <path d="M324 220h6m-6 4h7m-7 4h7m-7 4h7m-7 4h7m-7 4h6" stroke="#363931"/>
      <circle cx="200" cy="230" r="123" fill={u("steel")} stroke="#1c221d" strokeWidth="1.5"/>
      <circle cx="200" cy="230" r="120" fill={u("brush")} opacity=".55"/>
      <circle cx="200" cy="230" r="116" fill={u("rim")} stroke="#20241f"/>
      <circle cx="200" cy="230" r="109" fill="#141713" stroke="#ddd9c6" strokeOpacity=".55"/>
      <g clipPath={u("clip")}>
      {back ? <>
        <circle cx="200" cy="230" r="106" fill="#2e3027"/><circle cx="200" cy="230" r="98" fill={u("steel")} stroke="#a79a80" strokeWidth="2"/><circle cx="200" cy="230" r="97" fill={u("brush")}/>
        {[[155,181,35],[242,202,31],[190,257,36],[244,276,18],[140,244,22]].map(([x,y,r])=><g key={x}><circle cx={x} cy={y} r={r} fill="#252820" stroke="#c2a575" strokeWidth="3" strokeDasharray="1.9 2.3"/><circle cx={x} cy={y} r={r-5} fill="#685840" stroke="#c4ab7d"/><path d={"M"+(x-r+7)+" "+y+"h"+((r-7)*2)+"M"+x+" "+(y-r+7)+"v"+((r-7)*2)} stroke="#d5be89" strokeWidth="3"/><circle cx={x} cy={y} r="5" fill="#794552" stroke="#b68891"/></g>)}
        <g className="aur-rotor"><path d="M112 231a88 88 0 0 0 176 0h-20a68 68 0 0 1-136 0z" fill={u("rim")} stroke="#b5a68d"/><path d="M135 231a65 65 0 0 0 130 0h-14a51 51 0 0 1-102 0zM157 274l43-52 43 52-11 7-32-41-33 40z" fill={u("steel")}/><text x="200" y="301" fill="#111911" fontSize="8" textAnchor="middle" letterSpacing="2">AUREA</text></g>
        <circle cx="200" cy="230" r="7" fill={u("steel")} stroke="#20251c"/>
        {[30,90,150,210,270,330].map(a=><circle key={a} cx="200" cy="137" r="2" fill="#20251f" stroke="#c9b79d" transform={"rotate("+a+" 200 230)"}/>)}
      </> : <>
        <circle cx="200" cy="230" r="106" fill={u("dial")}/>
        {rays.map(i=><path key={i} d="M200 230v-107" stroke={i%2?"#f4eddf":"#090909"} strokeOpacity={i%2?".04":".13"} transform={"rotate("+(i*360/88)+" 200 230)"}/>)}
        <circle cx="200" cy="230" r="102" stroke="#d9cfb6" strokeOpacity=".38" fill="none"/>
        {indexes.map(i=><path key={i} d={i%5?"M200 130v5":"M200 130v14"} stroke={i%5?"#ddd7c1":"#fff2cc"} strokeOpacity={i%5?".65":".93"} strokeWidth={i%5?1:3} transform={"rotate("+(i*6)+" 200 230)"}/>)}
        <path d="m194 170 6-10 6 10m-9-3h6" stroke="#eace94" fill="none"/>
        <text x="200" y="187" fill="#f4f0e0" textAnchor="middle" fontSize="12" fontFamily="Georgia,serif" letterSpacing="3">AUREA</text>
        <text x="200" y="198" fill="#e6e0cb" textAnchor="middle" fontSize="5" letterSpacing="2">HORLOGERIE</text>
        <circle cx="200" cy="272" r="25" fill="#222923" fillOpacity=".74" stroke="#ded8bf" strokeOpacity=".48"/>
        <circle cx="200" cy="272" r="20" fill="none" stroke="#ede9cc" strokeOpacity=".6" strokeWidth="2" strokeDasharray=".8 4.6"/>
        <path d="m200 272 9-12" stroke="#e7cc97" strokeWidth="1.5"/><circle cx="200" cy="272" r="2.3" fill="#dbbb80"/>
        <path d="m197 232-36-22-7-11 15 5 34 22zm1-2 44-35 11-4-7 9-44 34z" fill="#eae4d1" stroke="#605948" strokeWidth=".65"/>
        <path d="m186 241 59-46" stroke="#d7ab70" strokeWidth=".8"/><circle cx="200" cy="230" r="4" fill="#d9b77b" stroke="#816638"/>
        <path d="M75 197Q165 97 310 121l-1 44Q193 185 79 250z" fill={u("crystal")}/>
      </>}
      </g>
    </g>
  </svg>;
}

export default function Aurea(){
  const [finish,setFinish]=useState<Material>("onyx");
  const [back,setBack]=useState(false);
  const [angle,setAngle]=useState(0);
  return <div className="aur-page">
    <a className="aur-skip" href="#aurea-main">Pular para o conteúdo</a>
    <header className="aur-nav">
      <a className="aur-brand" href="#aurea-main" aria-label="Aurea Horlogerie, início"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 26 16 5l11 21M10 18h12M8 28h16" stroke="currentColor" fill="none" strokeWidth="1.25"/></svg><span>Aurea<small>Horlogerie</small></span></a>
      <nav aria-label="Aurea"><a href="#aurea-atelier">Ateliê</a><a href="#aurea-construction">Construção</a></nav>
      <a className="aur-case" href="/portfolio/aurea-horlogerie">Voltar ao case ↗</a>
    </header>
    <main id="aurea-main">
      <section className="aur-hero" id="aurea-atelier" aria-labelledby="aur-h">
        <div className="aur-intro">
          <p className="aur-kicker">Coleção 01 / Estudo conceitual</p>
          <h1 id="aur-h">Meridian<span>.</span></h1>
          <p className="aur-tag">O tempo em<br/>contraluz.</p>
          <p>Um relógio desenhado para revelar o material. Vire a peça, ajuste a inclinação e veja como cada acabamento responde à luz.</p>
          <a className="aur-more" href="#aurea-construction">Conhecer a construção ↓</a>
        </div>
        <figure className="aur-stage">
          <div className="aur-stage-label"><span>Meridian / AH–01</span><span>{back?"02 / Verso":"01 / Frente"}</span></div>
          <div className="aur-object" style={{transform:"perspective(800px) rotateY("+angle+"deg)"}}><Meridian finish={finish} back={back}/></div>
          <figcaption>Render vetorial original / Peça conceitual</figcaption>
        </figure>
        <section className="aur-console" aria-labelledby="aur-config">
          <p className="aur-kicker">Mesa de inspeção</p>
          <h2 id="aur-config">Escolha o acabamento.</h2>
          <fieldset><legend>Material da caixa e do mostrador</legend><div className="aur-materials">{(Object.keys(materials) as Material[]).map(id=><label key={id} data-selected={finish===id}>
            <input type="radio" name="aur-finish" checked={finish===id} onChange={()=>setFinish(id)}/><i aria-hidden="true" style={{background:materials[id].light}}/>{materials[id].name}
          </label>)}</div></fieldset>
          <p className="aur-note" role="status">{materials[finish].note}</p>
          <div className="aur-sides" role="group" aria-label="Face da peça"><button type="button" aria-pressed={!back} onClick={()=>setBack(false)}>Mostrador</button><button type="button" aria-pressed={back} onClick={()=>setBack(true)}>Movimento</button></div>
          <label className="aur-range">Inclinação <output>{angle>0?"+":""}{angle}°</output><input type="range" aria-label="Inclinação da peça" min="-28" max="28" step="2" value={angle} onChange={(e)=>setAngle(e.target.valueAsNumber)}/></label>
        </section>
      </section>
      <section className="aur-story" id="aurea-construction" aria-labelledby="aur-story-h">
        <p className="aur-kicker">01 / Leitura do objeto</p>
        <div><h2 id="aur-story-h">A precisão também tem textura.</h2><p>As linhas radiais acompanham o mostrador. No verso, o rotor deixa a arquitetura do movimento à vista. A mesa de inspeção aproxima a materialidade do relógio sem depender de uma galeria passiva.</p></div>
        <dl><div><dt>Caixa</dt><dd>Metal com escovamento radial</dd></div><div><dt>Mostrador</dt><dd>Minuteria periférica e pequenos segundos</dd></div><div><dt>Verso</dt><dd>Movimento e rotor em vista</dd></div></dl>
      </section>
    </main>
    <footer className="aur-footer"><span>Aurea Horlogerie / Meridian</span><p>Projeto conceitual da Kubo Web. Marca e peça fictícias, sem venda ou encomenda.</p><a href="/portfolio/aurea-horlogerie">Ler o case ↗</a></footer>
  </div>;
}
