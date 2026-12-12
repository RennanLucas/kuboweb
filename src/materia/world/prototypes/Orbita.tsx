import { useId, useState } from "react";
import "./Orbita.css";

const scenarios = [
  { name: "Base", description: "Receitas e despesas seguem o calendário previsto.", incoming: 26400, outgoing: 18200, points: [34, 39, 38, 52, 49, 61, 59, 65] },
  { name: "Receita antecipada", description: "Parte dos recebimentos chega antes, sem alterar o total do período.", incoming: 26400, outgoing: 18200, points: [42, 51, 56, 59, 60, 62, 63, 65] },
  { name: "Custo extra", description: "Uma despesa simulada de R$ 5.000 é acrescentada no meio do ciclo.", incoming: 26400, outgoing: 23200, points: [34, 39, 38, 48, 37, 42, 43, 48] },
] as const;
const movements = [
  ["Recebimento de serviços", "03 set", 13200],
  ["Operação e fornecedores", "06 set", -8200],
  ["Recebimento de projeto", "12 set", 13200],
  ["Equipe e infraestrutura", "17 set", -10000],
] as const;
const real = (x: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(x);
const opening = 12500;

function OrbitaMark() {
  return <svg aria-hidden="true" viewBox="0 0 44 44" width="41" height="41" fill="none">
    <circle cx="22" cy="22" r="13" stroke="currentColor" strokeWidth="1.4"/>
    <ellipse cx="22" cy="22" rx="20" ry="7" transform="rotate(-33 22 22)" stroke="currentColor" strokeWidth="1.4"/>
    <circle cx="32.9" cy="14.5" r="2.6" fill="currentColor"/>
  </svg>;
}

export default function Orbita() {
  const uid = useId().replace(/:/g, "");
  const [choice, setChoice] = useState(0);
  const [filter, setFilter] = useState<"all" | "in" | "out">("all");
  const selected = scenarios[choice];
  const points = selected.points.map((x, i) => [48 + i * 65, 168 - x * 1.8]);
  const trajectory = points.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  const amount = opening + selected.incoming - selected.outgoing;
  const timeline = choice === 2 ? [...movements.slice(0, 3), ["Despesa extraordinária", "15 set", -5000] as const, ...movements.slice(3)]
    : choice === 1 ? [movements[0], ["Recebimento de projeto", "05 set", 13200] as const, movements[1], movements[3]] : movements;
  const rows = timeline.filter(([, , value]) => filter === "all" || (filter === "in" ? value > 0 : value < 0));

  return <div className="orbitx">
    <a className="orbitx-skip" href={`#${uid}-sim`}>Ir ao simulador</a>
    <header className="orbitx-header">
      <a href={`#${uid}-top`} className="orbitx-brand" aria-label="Órbita, início"><OrbitaMark/> <span>órbita<small>FINTECH</small></span></a>
      <nav aria-label="Navegação Órbita"><a href={`#${uid}-sim`}>Simulador</a><a href={`#${uid}-ledger`}>Movimentos</a></nav>
      <span className="orbitx-stamp"><span/> Ambiente demo</span>
    </header>
    <section className="orbitx-intro" id={`${uid}-top`} aria-labelledby={`${uid}-title`}>
      <div className="orbitx-core" aria-hidden="true">
        <svg viewBox="0 0 640 475" className="orbitx-illustration">
          <defs>
            <radialGradient id={`${uid}-globe`} cx=".39" cy=".32" r=".72"><stop stopColor="#dfcfea"/><stop offset=".2" stopColor="#a7a8d7"/><stop offset=".48" stopColor="#526896"/><stop offset=".7" stopColor="#232743"/><stop offset="1" stopColor="#090e1e"/></radialGradient>
            <linearGradient id={`${uid}-line`}><stop stopColor="#bac5ff" stopOpacity=".08"/><stop offset=".5" stopColor="#a1ccc5" stopOpacity=".8"/><stop offset="1" stopColor="#bbc7e9" stopOpacity=".25"/></linearGradient>
          </defs>
          <circle cx="348" cy="226" r="131" fill={`url(#${uid}-globe)`} stroke="#90adcf" strokeWidth=".5"/>
          <g className="orbitx-grid-lines" stroke="#b9c2ed" fill="none" opacity=".28" strokeWidth=".7">
            <ellipse cx="348" cy="226" rx="131" ry="42"/><ellipse cx="348" cy="226" rx="131" ry="86"/>
            <ellipse cx="348" cy="226" rx="38" ry="131"/><ellipse cx="348" cy="226" rx="88" ry="131"/>
            <path d="M217 226h262M348 95v262"/>
          </g>
          <g transform="rotate(-29 348 226)" fill="none" stroke={`url(#${uid}-line)`}>
            <ellipse cx="348" cy="226" rx="258" ry="82" strokeWidth="1.3"/><ellipse cx="348" cy="226" rx="280" ry="105" strokeDasharray="3 6"/>
            <ellipse cx="348" cy="226" rx="218" ry="58"/>
            <circle cx="593" cy="253" r="4.3" fill="#c3f1dc" stroke="none"/><circle cx="175" cy="271" r="3" fill="#e6c8eb" stroke="none"/>
          </g>
          <g fill="none" stroke="#9faff4" opacity=".45"><path d="M74 72v21h-21m539 295h-21v21M75 382h-22m11-11v22M557 90h22m-11-11v22"/><circle cx="568" cy="90" r="17"/></g>
          <text x="77" y="112" fill="#b4c4e0" fontSize="10" letterSpacing="2">TRAJETÓRIA / O-26</text>
        </svg>
      </div>
      <div className="orbitx-copy">
        <p className="orbitx-kicker">ESTUDO CONCEITUAL <i/> 001</p>
        <h1>Veja o caixa<br/>em <em>órbita.</em></h1>
        <p>Um mapa de fluxo de caixa para enxergar o impacto do calendário antes que o mês termine.</p>
        <a href={`#${uid}-sim`}>Explorar cenários <span aria-hidden="true">↓</span></a>
      </div>
      <div className="orbitx-credit"><span>ÓRBITA LAB / FLUXO OPERACIONAL</span><span>DADOS INTEIRAMENTE FICTÍCIOS</span></div>
    </section>

    <section className="orbitx-lab" id={`${uid}-sim`} aria-labelledby={`${uid}-simtitle`}>
      <div className="orbitx-lab-strip"><span>01 / LABORATÓRIO DE CAIXA</span><span>SETEMBRO / SIMULAÇÃO</span></div>
      <div className="orbitx-lab-layout">
        <div className="orbitx-controls">
          <p className="orbitx-kicker">SELETOR DE CENÁRIO</p>
          <h2 id={`${uid}-simtitle`}>O que muda<br/>no percurso?</h2>
          <div role="group" aria-label="Escolher cenário" className="orbitx-scenarios">
            {scenarios.map(({ name }, index) => <button key={name} type="button" aria-pressed={index === choice} onClick={() => setChoice(index)}><small>{String(index + 1).padStart(2, "0")}</small>{name}<span aria-hidden="true">↗</span></button>)}
          </div>
        </div>
        <figure className="orbitx-chart">
          <figcaption><span>PROJEÇÃO DE CAIXA</span><strong key={amount}>{real(amount)}</strong><span>Saldo estimado no fim do período</span></figcaption>
          <svg viewBox="0 0 552 190" role="img" aria-label={`Trajetória ilustrativa do cenário ${selected.name}, fechando em ${real(amount)}`}>
            <defs><linearGradient id={`${uid}-area`} x1="0" x2="0" y1="0" y2="1"><stop stopColor="#9ee4c5" stopOpacity=".27"/><stop offset="1" stopColor="#9ee4c5" stopOpacity="0"/></linearGradient></defs>
            {[30, 65, 100, 135].map(y => <path key={y} d={`M48 ${y}H504`} stroke="#445676" strokeWidth=".8" strokeDasharray="2 5"/>)}
            <g key={choice} className="orbitx-course">
              <path d={`${trajectory} L503 147 H48 Z`} fill={`url(#${uid}-area)`}/>
              <path d={trajectory} stroke="#b8f4d4" strokeWidth="2.6" strokeLinejoin="round" fill="none"/>
              {points.map(([x,y]) => <circle key={x} cx={x} cy={y} r="3.3" fill="#0e1b31" stroke="#b8f4d4" strokeWidth="1.5"/>)}
            </g>
            <g fill="#acb9d4" fontSize="10" letterSpacing="1.15"><text x="48" y="174">01 SET</text><text x="243" y="174">15 SET</text><text x="458" y="174">30 SET</text></g>
          </svg>
          <div className="orbitx-chart-foot" role="status"><span>{selected.description}</span><span>Saldo inicial {real(opening)}</span></div>
        </figure>
      </div>
    </section>

    <section className="orbitx-ledger" id={`${uid}-ledger`} aria-labelledby={`${uid}-ledgertitle`}>
      <div className="orbitx-ledger-head"><div><p className="orbitx-kicker">02 / BRIEF OPERACIONAL</p><h2 id={`${uid}-ledgertitle`}>Rastro do mês.</h2></div><div role="group" aria-label="Filtrar movimentos">{[["all", "Todos"], ["in", "Entradas"], ["out", "Saídas"]].map(([value, label]) => <button type="button" key={value} aria-pressed={filter === value} onClick={() => setFilter(value as typeof filter)}>{label}</button>)}</div></div>
      <table><thead><tr><th scope="col">Movimento</th><th scope="col">Data</th><th scope="col">Valor</th></tr></thead><tbody>
        {rows.map(([name,date,value]) => <tr key={name}><th scope="row">{name}</th><td>{date}</td><td data-in={value > 0}>{value > 0 ? "+" : "−"} {real(Math.abs(value))}</td></tr>)}
      </tbody></table>
      <p className="orbitx-legal">Protótipo conceitual. Não há dados reais, recomendação financeira, transação ou conexão bancária.</p>
    </section>
    <footer className="orbitx-foot"><span><OrbitaMark/> Estudo digital independente</span><a href={`#${uid}-top`}>Voltar ao início ↑</a></footer>
  </div>;
}
