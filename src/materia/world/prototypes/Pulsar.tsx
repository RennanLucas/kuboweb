import { useEffect, useId, useState } from "react";
import "./Pulsar.css";

const scenarios = [
  {
    name: "Pesquisa", mark: "R / 01", query: "Compare sinais de interesse pelo lançamento da série Atlas.",
    inputs: ["Notas de pesquisa", "Entrevistas simuladas"], count: "08", unit: "fontes da amostra",
    steps: ["Ler o material", "Cruzar hipóteses", "Entregar a síntese"],
    notes: ["8 fontes fictícias foram separadas por tipo.", "Os relatos convergem em 3 temas. Não há inferência de tamanho de mercado.", "Principal sinal: as pessoas querem experimentar antes de decidir."],
    output: "Priorize uma demonstração curta. As entrevistas simuladas destacam três perguntas que a próxima versão precisa responder.",
  },
  {
    name: "Suporte", mark: "S / 02", query: "Separe os pedidos de uma fila de atendimento de exemplo.",
    inputs: ["Fila sintética", "Regras de roteamento"], count: "12", unit: "chamados de amostra",
    steps: ["Ler a fila", "Agrupar por tema", "Preparar encaminhamentos"],
    notes: ["12 mensagens fictícias foram carregadas no ambiente local.", "8 dúvidas de uso, 3 pedidos de alteração e 1 caso com informação incompleta.", "Os encaminhamentos são rascunhos. Nenhum retorno foi enviado."],
    output: "Comece pelas dúvidas de uso e encaminhe o caso incompleto para revisão humana. O material não saiu do protótipo.",
  },
  {
    name: "Produto", mark: "P / 03", query: "Transforme observações sobre um protótipo em um plano de teste.",
    inputs: ["Anotações de teste", "Critérios de priorização"], count: "06", unit: "observações de amostra",
    steps: ["Separar evidências", "Priorizar fricções", "Montar o próximo teste"],
    notes: ["6 observações fictícias foram organizadas por tarefa.", "O primeiro ponto de atrito é encontrar o próximo passo.", "Plano local: validar navegação, rótulo e retorno visual após confirmação."],
    output: "Teste dois rótulos para a ação principal e observe se as pessoas encontram o caminho sem ajuda.",
  },
] as const;

function Sign() {
  return <svg viewBox="0 0 32 32" aria-hidden="true" width="30" height="30"><path d="M3 16c0-7 6-13 13-13M29 16c0 7-6 13-13 13M10 16a6 6 0 0 1 6-6m6 6a6 6 0 0 1-6 6" fill="none" stroke="currentColor" strokeWidth="1.3"/><path d="M16 12v8m-4-4h8m-17 0h4m18 0h4M16 3v4m0 18v4" fill="none" stroke="currentColor" strokeWidth="1.3"/></svg>;
}

function OrbitalSignal({ index }: { index: number }) {
  const uid = useId().replace(/:/g, "");
  const rings = Array.from({ length: 4 }, (_, i) => i);
  return (
    <div className="ps-signal" aria-hidden="true" data-signal={index}>
      <svg viewBox="0 0 670 650" focusable="false">
        <defs>
          <radialGradient id={uid + "atmo"} cx="53%" cy="49%" r="53%"><stop offset="0" stopColor="#d74228" stopOpacity=".32"/><stop offset=".5" stopColor="#5b1917" stopOpacity=".51"/><stop offset="1" stopColor="#160e0e" stopOpacity="0"/></radialGradient>
          <radialGradient id={uid + "planet"} cx="41%" cy="34%" r="69%"><stop stopColor="#fa8e62"/><stop offset=".24" stopColor="#ad392a"/><stop offset=".53" stopColor="#501816"/><stop offset=".82" stopColor="#180a0a"/><stop offset="1" stopColor="#0d0809"/></radialGradient>
          <linearGradient id={uid + "sweep"} x1="0" x2=".94" y1="0" y2=".6"><stop stopColor="#b8402d" stopOpacity=".06"/><stop offset=".35" stopColor="#ee8365"/><stop offset=".7" stopColor="#ffc6a5"/><stop offset="1" stopColor="#692d27" stopOpacity=".13"/></linearGradient>
          <clipPath id={uid + "clip"}><circle cx="345" cy="318" r="105"/></clipPath>
          <pattern id={uid + "grid"} width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#f4d5c5" strokeOpacity=".12" strokeWidth=".6"/><circle cx="0" cy="0" r="1.35" fill="#c86f5c" opacity=".53"/></pattern>
        </defs>
        <rect width="670" height="650" fill={`url(#${uid}atmo)`}/>
        <rect x="45" y="20" width="590" height="590" fill={`url(#${uid}grid)`}/>
        <path d="M38 318H637M345 38v574" stroke="#f4b29c" strokeOpacity=".29" strokeDasharray="2 7"/>
        {[132,179,224,267].map(r => <circle key={r} cx="345" cy="318" r={r} fill="none" stroke="#ed8e77" strokeOpacity=".35" strokeDasharray={r === 179 ? "1 6" : undefined}/>)}
        <circle cx="345" cy="318" r="105" fill={`url(#${uid}planet)`} stroke="#ed795c" strokeOpacity=".58"/>
        <g clipPath={`url(#${uid}clip)`} opacity=".55">{Array.from({length: 12}, (_, i) => <path key={i} d={`M223 ${249+i*13}q93 -37 237 22`} strokeWidth={i % 3 === 0 ? "1.75" : ".8"} stroke="#ff946f" strokeOpacity={1 - i*.07} fill="none"/>)}</g>
        <g transform="rotate(-27 345 318)">{rings.map(i => <ellipse key={i} cx="345" cy="318" rx={198+i*16} ry={52+i*14} fill="none" stroke={`url(#${uid}sweep)`} strokeWidth={i === 1 ? "2.4" : ".8"}/>)}</g>
        <g className="ps-orbit-cursor"><circle cx="492" cy="209" r="14" fill="#f97a57" fillOpacity=".12"/><circle cx="492" cy="209" r="5" fill="#ffc8a7"/><path d="M499 205l22-19h66M237 406l-28 24h-58" stroke="#ffc9ac" strokeOpacity=".65" fill="none"/></g>
        <path d="M65 98v-16h16m533 16V82h-16M65 542v16h16m533-16v16h-16" stroke="#ffbda0" strokeOpacity=".9" fill="none"/>
        <text x="88" y="102" fill="#ffc7ad" className="ps-svg-label">EIXO 01 / SINAL</text>
        <text x="423" y="560" fill="#ffc7ad" className="ps-svg-label">Ð / {(index + 1).toString().padStart(2, "0")}.09</text>
      </svg>
    </div>
  );
}

export default function Pulsar() {
  const [selected, select] = useState(0);
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [paused, pause] = useState(false);
  const [showLog, toggleLog] = useState(false);
  const scene = scenarios[selected];
  const completed = step === scene.steps.length;

  useEffect(() => {
    if (!running || step >= scene.steps.length) return;
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step + 1 === scene.steps.length) setRunning(false);
    }, 570);
    return () => window.clearTimeout(timer);
  }, [running, step, scene.steps.length]);

  function choose(index: number) {
    if (index === selected) return;
    select(index);
    setRunning(false);
    setStep(0);
  }

  return (
    <main className="ps" data-paused={paused}>
      <a className="ps-skip" href="#pulsar-console">Pular para o simulador</a>
      <header className="ps-header">
        <a href="#pulsar-top" className="ps-brand"><Sign/><span>PULSAR<sup>AI</sup></span></a>
        <nav aria-label="Navegação da Pulsar">
          <a href="#pulsar-console">Console</a><a href="#pulsar-criteria">Princípios</a>
        </nav>
        <button type="button" onClick={() => pause(!paused)} className="ps-quiet" aria-pressed={paused}><span aria-hidden="true">||</span><span>{paused ? "Retomar movimento" : "Pausar movimento"}</span></button>
      </header>

      <section id="pulsar-top" className="ps-hero">
        <OrbitalSignal index={selected}/>
        <div className="ps-intro">
          <span className="ps-code"><i/> SISTEMAS DE OPERAÇÃO / 01</span>
          <h1>Agentes<br/>em <em>órbita.</em></h1>
          <p>Orquestre fluxos assistidos por IA. Veja de onde cada resposta parte, o que foi feito e o que ainda precisa de você.</p>
          <a href="#pulsar-console" className="ps-primary">Abrir simulador <span aria-hidden="true">↘</span></a>
          <p className="ps-caption">ESTUDO CONCEITUAL · SEM SERVIÇO DE IA CONECTADO</p>
        </div>
        <div className="ps-coordinate"><span aria-hidden="true">⊕</span><span>OBSERVATÓRIO 01<br/>PULSAR SYSTEMS</span></div>
      </section>

      <section id="pulsar-console" className="ps-console">
        <div className="ps-console-lead">
          <p className="ps-tag">01 / AMBIENTE DE TESTE</p>
          <h2>Do sinal<br/>ao resultado.</h2>
          <div><p>Escolha um cenário e acompanhe a execução passo a passo. Tudo aqui é determinístico e fica nesta página.</p><span className="ps-local"><i/> SIMULAÇÃO LOCAL</span></div>
        </div>
        <div className="ps-workbench">
          <div aria-label="Escolha um cenário" role="group" className="ps-switch">
            {scenarios.map((s, index) => <button type="button" aria-pressed={index === selected} onClick={() => choose(index)} key={s.mark}><small>{s.mark}</small>{s.name}</button>)}
          </div>
          <div className="ps-board">
            <div className="ps-brief">
              <span className="ps-tag">ENTRADA / MISSÃO {selected + 1}</span>
              <h3>{scene.query}</h3>
              <ul aria-label="Insumos fictícios">{scene.inputs.map(input => <li key={input}>{input}</li>)}</ul>
              <button type="button" className="ps-primary" onClick={() => {
                if (running) { setRunning(false); return; }
                if (completed) setStep(0);
                setRunning(true);
              }}>{running ? "Interromper execução" : completed ? "Executar de novo" : step > 0 ? "Continuar execução" : "Executar simulação"}<span aria-hidden="true">{running ? "■" : "▶"}</span></button>
            </div>
            <div className="ps-run">
              <div className="ps-run-top"><div><span className="ps-tag">INSUMOS / BASE FICTÍCIA</span><p><strong>{scene.count}</strong> {scene.unit}</p></div><span className="ps-run-status" role="status">{running ? "Em execução" : completed ? "Concluído" : step > 0 ? "Interrompido" : "Aguardando"}</span></div>
              <ol aria-label="Etapas da execução" className="ps-steps">{scene.steps.map((label, index) => (
                <li key={label} data-state={index < step ? "done" : index === step && running ? "running" : "waiting"}>
                  <span>{String(index + 1).padStart(2, "0")}</span>{label}
                  <small>{index < step ? "Concluída" : index === step && running ? "Em execução" : "Pendente"}</small>
                </li>
              ))}</ol>
              <button type="button" className="ps-log-toggle" aria-expanded={showLog} aria-controls="pulsar-log" onClick={() => toggleLog(!showLog)}>{showLog ? "Ocultar" : "Ver"} registro da execução <span aria-hidden="true">{showLog ? "−" : "+"}</span></button>
              <div hidden={!showLog} id="pulsar-log" className="ps-log"><ol>{scene.notes.slice(0, step).map(note => <li key={note}>{note}</li>)}</ol>{step === 0 && <p>O registro aparece conforme a simulação avança.</p>}</div>
              {completed && <div className="ps-output" role="status"><strong>Resultado de exemplo</strong><p>{scene.output}</p></div>}
            </div>
          </div>
        </div>
      </section>

      <section id="pulsar-criteria" className="ps-criteria">
        <span className="ps-tag">02 / PROJETO DE PRODUTO</span>
        <h2>Automatize o fluxo.<br/><em>Não o julgamento.</em></h2>
        <dl><div><dt>01 / Rastreável</dt><dd>As etapas ficam na ordem em que aconteceram. Cada resultado tem um caminho de volta à origem.</dd></div><div><dt>02 / Interrompível</dt><dd>Você pode parar a sequência, trocar o cenário ou continuar do mesmo ponto.</dd></div><div><dt>03 / Dentro do protótipo</dt><dd>Os exemplos são fictícios. Não há modelo externo, conta, envio de mensagens nem coleta de dados.</dd></div></dl>
      </section>
      <footer className="ps-footer"><a href="#pulsar-top" className="ps-brand"><Sign/><span>PULSAR<sup>AI</sup></span></a><span>ESTUDO CONCEITUAL / KUBO WEB</span><a href="#pulsar-top">Voltar ao topo ↑</a></footer>
    </main>
  );
}
