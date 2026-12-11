import {useId} from "react";
type Kind="studio"|"local"|"directory"|"shop"|"care"|"guide"|"faq";
/* Original editorial diagrams, not photographs or fabricated client work. */
const regionalInk: Record<string, string> = { Sudeste: "#c7e6c8", Sul: "#c3dfeb", "Centro-Oeste": "#e8d6aa", Nordeste: "#f0cfaf", Norte: "#aee6d0" };
export function EditorialPlate({kind, locality}:{kind:Kind; locality?: {slug:string;uf:string;regiao:string}}){
 const uid=useId().replace(/[^a-zA-Z0-9_-]/g,""), id="plate-"+uid;
 const light=kind==="guide"||kind==="faq", ink=light?"#45634f":regionalInk[locality?.regiao ?? ""] ?? "#c7e6c8";
 const stamp = locality?.slug ? [...locality.slug].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,7) : 19;
 const pitch = stamp % 23 - 11, pinY = stamp % 55 - 27;
 return <svg className="cinema-plate" viewBox="0 0 760 480" aria-hidden="true" focusable="false">
  <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor={ink} stopOpacity=".08"/><stop offset=".6" stopColor={ink} stopOpacity=".48"/><stop offset="1" stopColor={ink} stopOpacity=".06"/></linearGradient></defs>
  <g fill="none" stroke={ink} strokeOpacity=".14">{Array.from({length:13},(_,i)=><path key={i} d={"M"+(40+i*57)+" 0V480"}/>)}{Array.from({length:9},(_,i)=><path key={i} d={"M0 "+(20+i*55)+"H760"}/>)}</g>
  {kind==="shop"?<g transform="translate(115 72)" stroke={ink} fill="none">
    {[0,1,2,3].map(i=><g key={i} transform={`translate(${i*52},${i*41})`}><path d="M0 90L150 0 390 68 240 157Z" fill={`url(#${id})`} strokeOpacity=".7"/><path d="M0 90V145L240 210 390 120V68M240 157V210" strokeOpacity=".52"/><path d="M72 91L218 9M124 108L276 26" strokeOpacity=".24"/></g>)}
   </g>:kind==="care"?<g transform="translate(410 235)" fill="none" stroke={ink}>
    {[58,96,136,176].map((r,i)=><g key={r}><circle r={r} strokeOpacity={.35+i*.1}/><circle r={r-6} strokeOpacity=".25" strokeDasharray="2 8"/><circle cx={r*Math.cos(i*1.6)} cy={r*Math.sin(i*1.6)} r={i+4} fill={ink}/></g>)}
    <path d="M-245 0H245M0 -210V210" strokeDasharray="4 7"/><circle r="42" fill={`url(#${id})`}/><path d="M-24 1l15 14L24-19" strokeWidth="3"/>
   </g>:kind==="local"||kind==="directory"?<g transform={`translate(390 240) rotate(${pitch})`} fill="none" stroke={ink}>
    {Array.from({length:16},(_,i)=><ellipse key={i} rx={35+i*16} ry={19+i*10} transform={"rotate("+(-27+i*1.4)+")"} strokeOpacity={.15+i*.035}/>)}
    <path d={`M-216 72L-100 25 -31 63 45 ${-56+pinY} 116 -30 200 -110`} strokeWidth="2.5" strokeDasharray="8 8"/>
    {[[-100,25],[45,-56+pinY],[200,-110]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="18" strokeOpacity=".45"/><circle cx={x} cy={y} r="5" fill={ink}/></g>)}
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
  <g fill={ink} fontSize="10" letterSpacing="3" opacity=".7"><text x="42" y="43">KUBO / VISUAL STUDY</text><text x="42" y="444">{kind==="shop"?<g transform="translate(115 72)" stroke={ink} fill="none">
    {[0,1,2,3].map(i=><g key={i} transform={`translate(${i*52},${i*41})`}><path d="M0 90L150 0 390 68 240 157Z" fill={`url(#${id})`} strokeOpacity=".7"/><path d="M0 90V145L240 210 390 120V68M240 157V210" strokeOpacity=".52"/><path d="M72 91L218 9M124 108L276 26" strokeOpacity=".24"/></g>)}
   </g>:kind==="care"?<g transform="translate(410 235)" fill="none" stroke={ink}>
    {[58,96,136,176].map((r,i)=><g key={r}><circle r={r} strokeOpacity={.35+i*.1}/><circle r={r-6} strokeOpacity=".25" strokeDasharray="2 8"/><circle cx={r*Math.cos(i*1.6)} cy={r*Math.sin(i*1.6)} r={i+4} fill={ink}/></g>)}
    <path d="M-245 0H245M0 -210V210" strokeDasharray="4 7"/><circle r="42" fill={`url(#${id})`}/><path d="M-24 1l15 14L24-19" strokeWidth="3"/>
   </g>:kind==="local"||kind==="directory"?"CONEXÕES / TERRITÓRIO":kind==="guide"?"ESTRUTURA / CAMADAS":kind==="faq"?"QUESTÕES / CLAREZA":"FORMA / SISTEMA"}</text><text x="664" y="444">KW—26</text></g>
 </svg>;
}
