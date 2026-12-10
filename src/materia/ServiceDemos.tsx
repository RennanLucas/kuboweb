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

export function WebsiteDemo() {
  return <div className="demo-browser">
    <div className="demo-browser-nav"><b>LINHA</b><span>Coleção　Estúdio</span></div>
    <div className="demo-browser-grid">
      <div><small>Estúdio de mobiliário</small><strong>Madeira.<br/><em>Matéria.</em></strong><span>Ver coleção ↗</span></div>
      <div className="demo-ribs"/>
    </div>
    <div className="demo-browser-end">Coleção de interiores</div>
  </div>;
}

export function LandingDemo({ mode }: DemoProps) {
  return <>
    <div className="lamp-halo"/>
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
    <div className="acquisition-flow">
      {funnels[mode].map((stage, index) => (
        <div key={index}>{stage.map(node => <span key={node}>{node}</span>)}</div>
      ))}
    </div>
  </div>;
}

export function AppDemo({ mode }: DemoProps) {
  return <>
    <div className="app-disc"/>
    <div className="app-device secondary"><div className="app-status"/><b>Rotina</b><p>Agenda da semana</p><i/><i/><i/></div>
    <div className="app-device primary">
      <div className="app-status"/>
      <small>Rotina / Agenda</small>
      <strong>{["Hoje", "Sessão", "Confirmada"][mode]}</strong>
      <div className="app-event"><b>{mode === 2 ? "Horário reservado" : "Sessão de trabalho"}</b><span>14:00 · Estúdio</span></div>
      <span className="app-action">{["Abrir sessão", "Confirmar horário", "✓ Na agenda"][mode]}</span>
    </div>
  </>;
}
