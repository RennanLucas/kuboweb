import {SceneAtmosphere} from "./SceneAtmosphere";
import { useId } from "react";
import "./case-campaign-art.css";

const plates = [
  { index: "I", label: "Curva de decisão", material: "Luz / Dígitos / Capital" },
  { index: "II", label: "Poltrona F—01", material: "Nogueira / Alumínio escovado" },
  { index: "III", label: "Rede em operação", material: "Relevo / Trajetórias / Sinais" },
];

type CaseArtProps = { project: number; priority?: boolean };

function NexoPlate() {
  const id = useId().replace(/:/g, "");
  const filament = (index: number) => {
    const shift = index * 5.5;
    return `M -85 ${524+shift} C 132 ${514+shift}, 226 ${333+shift}, 359 ${357+shift} S 561 ${509-shift*.2}, 674 ${353-shift*.58} S 713 ${82+shift*.4}, 1037 ${20+shift*2.2}`;
  };
  return <svg viewBox="0 0 960 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="case-plate-media cine-overlay">
    <defs>
      <linearGradient id={id+"-nexo-bg"} x2=".8" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#07140e"/><stop offset="1" stopColor="#163224"/></linearGradient>
      <linearGradient id={id+"-thread"} gradientUnits="userSpaceOnUse" x1="10" x2="960" y1="550" y2="50"><stop stopColor="#304b3a"/><stop offset=".47" stopColor="#8db895"/><stop offset=".81" stopColor="#d9f9bb"/><stop offset="1" stopColor="#729ea7"/></linearGradient>
      <radialGradient id={id+"-nexo-light"}><stop stopColor="#426f55" stopOpacity=".62"/><stop offset="1" stopColor="#142b21" stopOpacity="0"/></radialGradient>
      <pattern id={id+"-grid"} width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#97bd9d" strokeWidth="1" opacity=".21"/></pattern>
    </defs>
    <rect width="960" height="640" fill={`url(#${id}-nexo-bg)`}/>
    <ellipse cx="611" cy="270" rx="490" ry="368" fill={`url(#${id}-nexo-light)`}/>
    <rect x="43" y="47" width="876" height="538" fill={`url(#${id}-grid)`} stroke="#93a98d" strokeOpacity=".25"/>
    <g fill="none" stroke={`url(#${id}-thread)`}>
      {Array.from({length:32}, (_,i)=><path key={i} d={filament(i)} opacity={.27+i/75} strokeWidth={i%7===0?2.25:1.15}/>)}
      <path className="kw-motion-trace" pathLength="1" d={filament(1)} stroke="#ebffd6" strokeWidth="2.5" opacity=".94"/>
    </g>
    <g fill="none" stroke="#cfedc4" opacity=".62"><path d="M756 84v467M130 443h722" strokeDasharray="2 8"/><circle cx="756" cy="170" r="31"/><circle cx="756" cy="170" r="7" fill="#e3ffc5"/><path d="M756 170l60 61h57"/><circle cx="360" cy="362" r="13"/><circle cx="360" cy="362" r="3" fill="#c6f4b5"/></g>
  </svg>;
}

const ridgelines = Array.from({length:28}, (_,index) => {
  const i=index*16;
  return `M -55 ${122+i} C 149 ${-31+i}, 237 ${275+i*.65}, 406 ${171+i*.85} C 581 ${63+i*.93}, 695 ${276+i*.56}, 1015 ${86+i}`;
});
const stations = [[150,395], [256,344], [369,388], [462,262], [576,190], [693,244], [808,147]];

function AtlasPlate() {
  const id=useId().replace(/:/g, "");
  return <svg viewBox="0 0 960 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="case-plate-media cine-overlay">
    <defs>
      <linearGradient id={id+"-atlas-bg"} x1="0" x2="1" y1="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#173332"/><stop offset="1" stopColor="#08191d"/></linearGradient>
      <radialGradient id={id+"-atlas-fog"} cx=".55" cy=".39"><stop stopColor="#82a584" stopOpacity=".41"/><stop offset="1" stopColor="#416258" stopOpacity="0"/></radialGradient>
      <pattern id={id+"-atlas-grid"} width="49" height="49" patternUnits="userSpaceOnUse"><path d="M49 0H0V49" fill="none" stroke="#abc6b2" opacity=".21" strokeWidth="1"/></pattern>
    </defs>
    <rect width="960" height="640" fill={`url(#${id}-atlas-bg)`}/>
    <rect width="960" height="640" fill={`url(#${id}-atlas-fog)`}/>
    <rect x="43" y="47" width="876" height="538" fill={`url(#${id}-atlas-grid)`} stroke="#719083" strokeOpacity=".32"/>
    <g fill="none" stroke="#8aaea0">{ridgelines.map((d,i)=><path key={i} d={d} opacity={i%4===0?.58:.3} strokeWidth={i%4===0?1.8:1.05}/>)}</g>
    <path className="kw-motion-trace" pathLength="1" d="M150 395L256 344 301 359 369 388 462 262 502 264 576 190 693 244 741 232 808 147" fill="none" stroke="#b5dbad" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round"/>
    <path d="M369 388L459 439 601 460 693 363 764 398 842 325M462 262L396 178 329 189 260 128" fill="none" stroke="#e0ae76" strokeWidth="2" strokeDasharray="4 6"/>
    {stations.map(([x,y],i)=><g key={x} fill="none" stroke={i===3?"#f9c084":"#bfe0c3"}><circle cx={x} cy={y} r={i===3?31:15} opacity=".57"/><circle cx={x} cy={y} r={i===3?11:5} fill={i===3?"#f9c084":"#bfe0c3"}/></g>)}
    <path d="M59 549h134m-67-9v18m-67-15v12m134-12v12M883 82v50m-24-26h48" fill="none" stroke="#bed1c4" opacity=".55"/>
  </svg>;
}

export function CaseCampaignArt({ project, priority = false }: CaseArtProps) {
  const plate = plates[project];
  if (!plate) return null;

  return <figure className={`case-campaign-plate case-campaign-plate-${project}`}>
    <div className="case-plate-view cine-photograph">
      <img className="case-plate-media" src={`/materia/cinema/${["nexo","forma","atlas"][project]}.webp`} width="760" height="510" alt={["Filamento de vidro verde e titânio em composição escultural.","Estudo da coleção Forma: poltrona de madeira e metal sob luz de fim de tarde.","Relevo de metal com uma rede de conexões luminosas."][project]} loading={priority?"eager":"lazy"} fetchPriority={priority?"high":"auto"} decoding="async"/>
      {project===0 ? <NexoPlate/> : project===2 ? <AtlasPlate/> : null}
      <SceneAtmosphere tone={project===1?"warm":project===2?"cool":"green"}/>
    </div>
    <figcaption><span>Prancha {plate.index}<strong>{plate.label}</strong></span><span>{plate.material}</span></figcaption>
  </figure>;
}
