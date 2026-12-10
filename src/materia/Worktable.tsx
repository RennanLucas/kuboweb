import { useState } from "react";
import { steps } from "./content";

function Proof({ phase }: { phase: number }) {
  const labels = ["Briefing de projeto", "Estudo tipográfico", "Composição responsiva", "Fluxo de interação", "Revisão de lançamento"];
  return <div className={"proof-board board-" + phase} aria-hidden="true">
    <div className="proof-paper" key={phase}>
      <span className="proof-label">{labels[phase]}</span>
      {phase === 0 && <><strong>Para quem<br/><em>desenhamos?</em></strong><div className="brief-notes"><span>Público</span><span>Objetivo</span><span>Prioridades</span></div></>}
      {phase === 1 && <><strong>Aa<em>Gg</em></strong><div className="ink-strip"><i/><i/><i/><i/></div></>}
      {phase === 2 && <div className="proof-responsive"><img src="/materia/show0.webp" alt="" loading="lazy"/><img src="/materia/v0.webp" alt="" loading="lazy"/></div>}
      {phase === 3 && <div className="proof-flow"><span>Interface</span><b>↓</b><span>Formulário</span><b>↓</b><span>Contato</span></div>}
      {phase === 4 && <><strong>Pronto para<br/><em>publicar.</em></strong><div className="proof-check">Leitura ✓　 Links ✓　 Toque ✓</div></>}
    </div>
  </div>;
}

export function Worktable() {
  const [phase, select] = useState(0);
  const [name, question, detail] = steps[phase];
  return <section id="processo" className="worktable">
    <div className="book-heading"><h2>Do esboço <em>ao uso.</em></h2><p>Como trabalhamos</p></div>
    <div className="workbench">
      <Proof phase={phase}/>
      <div className="workbench-notes">
        <div className="workbench-index" role="group" aria-label="Escolher etapa do processo">
          {steps.map(([title], index) => <button type="button" key={title} aria-pressed={phase === index} onClick={() => select(index)}>{title}</button>)}
        </div>
        <div className="workbench-copy" aria-live="polite"><small>0{phase+1} / 0{steps.length} · {name}</small><h3>{question}</h3><p>{detail}</p></div>
      </div>
    </div>
  </section>;
}
