type DemoProps = { mode: number };

export const demoModes = [
  ["Estrutura", "Desktop", "Mobile"],
  ["Oferta", "Detalhes", "Ação"],
  ["Aquisição", "Comportamento", "Otimização"],
  ["Agenda", "Sessão", "Confirmar"],
];

export const demoCaptions = [
  ["A hierarquia começa no wireframe.", "A navegação acompanha a escala da página.", "O mesmo conteúdo passa para uma coluna."],
  ["A primeira tela apresenta o produto.", "Materiais e função ajudam na decisão.", "A ação principal abre o formulário de interesse."],
  ["Busca, redes e indicação levam à página.", "Cliques e contatos são eventos distintos.", "Os eventos orientam ajustes de anúncio e página."],
  ["A agenda dá acesso à próxima sessão.", "A sessão mostra tarefas e horário.", "A interface confirma a alteração de estado."],
];

export function WebsiteDemo({mode}: DemoProps) {
  return <div className="demo-browser">
    <div className="demo-browser-nav"><b>LINHA.</b><span>{mode===0?"ESTRUTURA / 01":"Coleção　Estúdio"}</span></div>
    <div className="demo-browser-grid">
      <div><small>{mode===0?"01 / CONTEÚDO":"Estúdio de mobiliário"}</small><strong>Madeira.<br/><em>Matéria.</em></strong><span>{mode===0?"CTA principal":"Ver coleção ↗"}</span></div>
      <div className="furniture-study">
        <svg aria-hidden="true" viewBox="0 0 180 180" preserveAspectRatio="xMidYMid meet">
          <ellipse cx="88" cy="149" rx="66" ry="10" fill="#263326" opacity=".18"/>
          {Array.from({length: 22}, (_, rib) => <path key={rib} transform={`translate(${rib * 1.95} ${-rib * .58})`}
            d="M36 145 C42 133 52 119 52 104 C52 94 40 66 45 43 C47 31 57 32 61 44 L75 87 Q79 97 94 98 L113 100 Q127 102 124 115 L119 145"
            fill="none" stroke={rib % 3 === 0 ? "#6e4931" : "#a17c55"} strokeWidth="3.5" strokeLinecap="round"/>)}
        </svg>
      </div>
    </div>
    <div className="demo-browser-end">Coleção de interiores</div>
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
