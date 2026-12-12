import {useId} from "react";
type Kind="studio"|"local"|"directory"|"shop"|"care"|"guide"|"faq";
/* Original editorial diagrams, not photographs or fabricated client work. */
const regionalInk: Record<string, string> = { Sudeste: "#c7e6c8", Sul: "#c3dfeb", "Centro-Oeste": "#e8d6aa", Nordeste: "#f0cfaf", Norte: "#aee6d0" };
const terrain: Record<string, {angle:number; scales:[number,number]; profile:number[]; label:string}> = {
 Sudeste:{angle:-18,scales:[16,9],profile:[65,-17,42,-63,-51,-123],label:"SERRA / RETÍCULA"},
 Sul:{angle:16,scales:[17,8],profile:[-92,-42,58,14,97,61],label:"HORIZONTE / CAMPOS"},
 "Centro-Oeste":{angle:-4,scales:[17,11],profile:[31,8,-28,-48,-7,65],label:"PLANALTO / ESTRATOS"},
 Nordeste:{angle:-28,scales:[14,9],profile:[113,48,-24,-78,-45,-90],label:"LITORAL / VENTOS"},
 Norte:{angle:29,scales:[12,11],profile:[-80,18,51,-30,54,104],label:"RIOS / CONFLUÊNCIAS"},
};
export function EditorialPlate({kind, locality}:{kind:Kind; locality?: {slug:string;uf:string;regiao:string}}){
 const uid=useId().replace(/[^a-zA-Z0-9_-]/g,""), id="plate-"+uid;
 const light=kind==="guide"||kind==="faq", ink=light?"#45634f":regionalInk[locality?.regiao ?? ""] ?? "#c7e6c8";
 const stamp = locality?.slug ? [...locality.slug].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,7) : 19;
 const region=terrain[locality?.regiao ?? ""] ?? terrain.Sudeste;
 const pitch=stamp%13-6, pinY=stamp%49-24;
 const points=region.profile.map((y,i)=>[-223+i*89, y+(i===2||i===4?pinY:0)]);
 const segment=points.map(([x,y],i)=>(i===0?"M":"L")+x+" "+y).join(" ");
 const markers=points.filter((_,i)=>i===1||i===3||i===5);
 const label={shop:"CATÁLOGO / COMPRA",care:"MANUTENÇÃO / CONTINUIDADE",local:region.label,directory:"CONEXÕES / TERRITÓRIO",guide:"ESTRUTURA / CAMADAS",faq:"QUESTÕES / CLAREZA",studio:"FORMA / SISTEMA"}[kind];
 return <svg data-terrain={kind==="local" ? region.label : undefined} className="cinema-plate" viewBox="0 0 760 480" aria-hidden="true" focusable="false">
  <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor={ink} stopOpacity=".08"/><stop offset=".6" stopColor={ink} stopOpacity=".48"/><stop offset="1" stopColor={ink} stopOpacity=".06"/></linearGradient></defs>
  <g fill="none" stroke={ink} strokeOpacity=".14">{Array.from({length:13},(_,i)=><path key={i} d={"M"+(40+i*57)+" 0V480"}/>)}{Array.from({length:9},(_,i)=><path key={i} d={"M0 "+(20+i*55)+"H760"}/>)}</g>
  {kind==="shop"?<g transform="translate(98 75)" stroke={ink} fill="none">
    <path d="M0 248 325 55l302 73-326 192zM0 248v24l301 74 326-192v-26M301 320v26" strokeOpacity=".5"/>
    <path d="m70 238 256-152 231 56-256 152z" fill={`url(#${id})`} strokeOpacity=".7"/>
    {[0,1,2].map((i)=><g key={i} transform={`translate(${i*135} ${96-i*24})`} strokeWidth={i===1?2:1.2}>
      <path d="M78 95 163 44l91 22-85 51zM78 95v44l91 22 85-51V66M169 117v44" fill="#21302a"/>
      <path d="m110 77 85 20v28m-52 20 13 3m-26-7 5 1" opacity=".6"/>
      <path d="M165 31V8m-13 0h26" strokeDasharray="2 5" opacity=".65"/>
      <text x="166" y="0" fill={ink} stroke="none" fontSize="8" textAnchor="middle" letterSpacing="1.5">{["VITRINE","PEDIDO","ENVIO"][i]}</text>
    </g>)}
   </g>:kind==="care"?<g transform="translate(410 235)" fill="none" stroke={ink}>
    {[58,96,136,176].map((r,i)=><g key={r}><circle r={r} strokeOpacity={.35+i*.1}/><circle r={r-6} strokeOpacity=".25" strokeDasharray="2 8"/><circle cx={r*Math.cos(i*1.6)} cy={r*Math.sin(i*1.6)} r={i+4} fill={ink}/></g>)}
    <path d="M-245 0H245M0 -210V210" strokeDasharray="4 7"/><circle r="42" fill={`url(#${id})`}/><path d="M-24 1l15 14L24-19" strokeWidth="3"/>
   </g>:kind==="local"||kind==="directory"?<g transform={`translate(392 240) rotate(${pitch})`} fill="none" stroke={ink}>
    <ellipse rx="236" ry="156" transform={`rotate(${region.angle})`} fill={`url(#${id})`} opacity=".37" stroke="none"/>
    {Array.from({length:15},(_,i)=><ellipse key={i} cx={(i-7)*pitch*.62} cy={(i-7)*pinY*.2} rx={26+i*region.scales[0]} ry={18+i*region.scales[1]} transform={`rotate(${region.angle+(i-7)*1.7})`} strokeOpacity={.16+i*.042}/>)}
    <path d={segment} strokeWidth="2.2" strokeDasharray="5 7" strokeOpacity=".87"/>
    {markers.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={i===1?29:15} strokeOpacity=".5"/><circle cx={x} cy={y} r={i===1?6:4} fill={ink}/></g>)}
   </g>:kind==="guide"?<g transform="translate(120 70)" stroke={ink} fill="none">
    {[0,1,2,3].map(i=><g key={i} transform={"translate("+i*68+" "+i*30+")"}><path d="M0 110L260 0 380 52 120 162Z" fill={"url(#"+id+")"} strokeOpacity=".7"/><path d="M0 110V150L120 204 380 92V52M120 162V204" strokeOpacity=".7"/><path d="M55 110L280 15" strokeDasharray="4 7"/></g>)}
   </g>:kind==="faq"?<g transform="translate(400 240)" stroke={ink} fill="none">
    {Array.from({length:7},(_,i)=><rect key={i} x={-195+i*19} y={-120+i*9} width={390-i*38} height={240-i*18} rx="2" transform={"rotate("+(-20+i*6)+")"} strokeOpacity={.2+i*.1} fill={i===6?"url(#"+id+")":"none"}/>)}
    <path d="M-75 5H75M0 -48V58" strokeWidth="2"/><circle r="62" strokeDasharray="3 8"/>
   </g>:<g transform="translate(430 235)" fill="none" stroke={ink}>
    {Array.from({length:20},(_,i)=><ellipse key={i} rx={105+i*3.5} ry={28+i*4} transform={"rotate("+i*9+")"} strokeOpacity={.17+i*.025}/>)}
    <circle r="98" fill={"url(#"+id+")"} strokeOpacity=".6"/><path d="M-235 0H235M0 -190V190" strokeDasharray="4 8"/>
   </g>}
  {locality && <text x="706" y="392" fill={ink} fontSize="76" textAnchor="end" fontWeight="600" opacity=".56">{locality.uf}</text>}
  <g fill={ink} fontSize="10" letterSpacing="3" opacity=".7"><text x="42" y="43">KUBO / VISUAL STUDY</text><text x="42" y="444">{label}</text><text x="664" y="444">KW—26</text></g>
 </svg>;
}
