type DemoProps = { mode: number };

export const demoModes = [
  ["Estrutura", "Desktop", "Mobile"],
  ["Oferta", "Detalhes", "Ação"],
  ["Aquisição", "Comportamento", "Otimização"],
  ["Agenda", "Sessão", "Confirmar"],
];

export const demoCaptions = [
  ["A hierarquia começa no wireframe.", "O estudo Vereda demonstra a composição desktop.", "O mesmo conceito se adapta à leitura no celular."],
  ["A primeira tela apresenta o produto.", "Materiais e função ajudam na decisão.", "A ação principal abre o formulário de interesse."],
  ["Busca, redes e indicação levam à página.", "Cliques e contatos são eventos distintos.", "Os eventos orientam ajustes de anúncio e página."],
  ["A agenda dá acesso à próxima sessão.", "A sessão mostra tarefas e horário.", "A interface confirma a alteração de estado."],
];

export function WebsiteDemo({mode}:DemoProps) {
 return <div className={"site-proof site-proof-"+mode}>
   <div className="site-proof-frame"><div className="site-proof-bar"><span>VEREDA / ESTUDO AUTORAL</span><span>0{mode+1}</span></div>{mode===0?<div className="site-wireframe"><div className="site-wire-header"><b>VEREDA</b><span>PROJETOS　ESTÚDIO</span></div><div className="site-wire-photo"><span>01 / FOTOGRAFIA</span><strong>Arquitetura<br/>e natureza.</strong></div><div className="site-wire-bottom"><span>MEMORIAL</span><span>CONTATO ↗</span></div></div>:<img src={mode===1?"/materia/show0.webp":"/materia/v1.webp"} alt="" decoding="async" loading="lazy"/>}</div>
   {mode===1&&<img className="site-proof-mobile" src="/materia/v1.webp" alt="" decoding="async" loading="lazy"/>}
 </div>;
}
export function LandingDemo({ mode }: DemoProps) {
  return <>
    <div className="lamp-halo"/>
    {mode === 1 && <div className="lamp-loupe" aria-hidden="true"/>}
    <img className="lamp" src="/atelier/luma.webp" alt="" loading="lazy" decoding="async"/>
    <div className="demo-offer">
      <small>Luminária Luma</small>
      <strong>{["Luz baixa.", "Alumínio. Luz indireta.", "Receba os detalhes."][mode]}</strong>
      {mode === 2 && <span className="offer-input">Seu e-mail</span>}
      <span className="offer-cta">{mode === 2 ? "Tenho interesse" : "Conhecer a luminária"} →</span>
    </div>
  </>;
}

const funnels = [
  [["Busca", "Redes", "Indicação"], ["Página"], ["Contato"]],
  [["Clique"], ["Leitura", "CTA", "Formulário"], ["Envio"]],
  [["Termos de busca", "Contatos válidos"], ["Diagnóstico"], ["Criativo", "Página"]],
];

export function AdsDemo({ mode }: DemoProps) {
  return <div className="acquisition">
    <div className="acquisition-label"><strong>{demoModes[2][mode]}</strong><small>Mapa de eventos</small></div>
    <svg className="channel-map" viewBox="0 0 600 168" aria-hidden="true">
      {funnels[mode].flatMap((stage, column) => stage.map((label, row) => {
        const x = 8 + column * 218;
        const y = (row + 1) * 168 / (stage.length + 1);
        return <g key={label}>
          {(funnels[mode][column + 1] || []).map((target, nextRow, targets) => {
            const end = (nextRow + 1) * 168 / (targets.length + 1);
            return <path key={target} pathLength="1" d={`M${x+150} ${y} C${x+187} ${y},${x+181} ${end},${x+218} ${end}`}/>;
          })}
          <rect x={x} y={y-16} width="150" height="32" rx="4"/>
          <text x={x+75} y={y+6} textAnchor="middle">{label}</text>
        </g>;
      }))}
    </svg>
  </div>;
}

export function AppDemo({ mode }: DemoProps) {
  return <>
    <div className="app-disc"/>
    <div className="app-device secondary"><div className="app-status"/><b>Rotina</b><p>Agenda da semana</p><div className="agenda-week">{["S","T","Q","Q","S","S","D"].map((day,i) => <span key={i}>{day}</span>)}</div><div className="agenda-line">09:00　 Revisão</div><div className="agenda-line">14:00　 Sessão</div></div>
    <div className="app-device primary">
      <div className="app-status"/>
      <small>Rotina / Agenda</small>
      <strong>{["Hoje", "Sessão", "Confirmada"][mode]}</strong>
      <div className="app-event"><b>{mode === 2 ? "Horário reservado" : "Sessão de trabalho"}</b><span>{mode === 1 ? "Revisar a interface" : "14:00 · Estúdio"}</span></div>
      <span className="app-action">{["Abrir sessão", "Confirmar horário", "✓ Na agenda"][mode]}</span>
    </div>
  </>;
}
