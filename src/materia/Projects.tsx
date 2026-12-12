import { useState } from "react";
const money = (value: number) =>
  value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
function Nexo() {
  const [month, setMonth] = useState(1),
    [reserve, allocate] = useState(25);
  const balance = [7600, 9800, 8340][month];
  const portion = Math.round((balance * reserve) / 100);
  return (
    <section className="kw-prototype nx">
      <div className="brandline">
        <strong>nexo.</strong>Fluxo mensal · simulação
      </div>
      <div className="nx-ledger">
        <div>
          <h2>Quanto guardar?</h2>
          <div className="switch">
            {["Abril", "Maio", "Junho"].map((m, i) => (
              <button
                key={m}
                aria-pressed={i === month}
                onClick={() => setMonth(i)}
              >
                {m}
              </button>
            ))}
          </div>
          <label>
            Separar para reserva · {reserve}%
            <input
              aria-label="Separar para reserva"
              type="range"
              min={0}
              max={100}
              step={5}
              value={reserve}
              onChange={(e) => allocate(+e.target.value)}
            />
          </label>
          <p>Saldo do mês · {money(balance)}</p>
        </div>
        <output aria-live="polite">
          <span>Disponível</span>
          <strong>{money(balance - portion)}</strong>
          <div className="nx-scale" aria-hidden="true">
            <i style={{ width: reserve + "%" }} />
          </div>
          Reserva · {money(portion)}
        </output>
      </div>
    </section>
  );
}
function Forma() {
  const [oak, finish] = useState(false),
    [count, quantity] = useState(0),
    [bag, open] = useState(false);
  return (
    <section className="kw-prototype fm">
      <div className="brandline">
        <strong>forma</strong>
        <button onClick={() => open(!bag)}>
          {bag ? "Voltar à peça" : "Sacola · " + count}
        </button>
      </div>
      <div className="fm-stage">
        <img
          src="/materia/cases/forma-f01.webp"
          alt="Poltrona F–01"
          style={{ filter: oak ? "brightness(1.25) saturate(.64)" : "none" }}
        />
        <div>
          <span>Objetos / 01</span>
          <h2>{bag ? "Sua seleção" : "Poltrona F–01"}</h2>
          {bag ? (
            <>
              <p role="status">
                {count
                  ? count +
                    " " +
                    (count === 1 ? "ITEM NA SELEÇÃO" : "ITENS NA SELEÇÃO")
                  : "Sacola vazia"}
              </p>
              {count > 0 && (
                <>
                  <p>F–01 · {oak ? "Carvalho" : "Nogueira"}</p>
                  <div className="switch">
                    <button
                      aria-label="Tirar uma unidade"
                      onClick={() => quantity(count - 1)}
                    >
                      −
                    </button>
                    <button
                      aria-label="Incluir outra unidade"
                      onClick={() => quantity(count + 1)}
                    >
                      +
                    </button>
                  </div>
                </>
              )}
              <p>Estudo de coleção. Sem venda ou pagamento.</p>
            </>
          ) : (
            <>
              <p>
                Uma curva contínua de madeira envolve o assento. Escolha o tom
                da peça.
              </p>
              <div className="switch">
                {["Nogueira", "Carvalho"].map((v, i) => (
                  <button
                    key={v}
                    aria-pressed={oak === !!i}
                    onClick={() => finish(!!i)}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <button
                className="select-piece"
                onClick={() => {
                  quantity(count + 1);
                  open(true);
                }}
              >
                Selecionar peça
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
const routes = [
  [
    "Norte",
    "Terminal",
    "Pátio 03",
    "M25 290 Q135 290 170 150 T435 42",
    435,
    42,
  ],
  [
    "Centro",
    "Mercado",
    "Estação",
    "M25 290 L130 215 208 215 245 115 308 115",
    308,
    115,
  ],
  ["Sul", "Armazém", "Doca 07", "M25 290 L140 305 253 249 409 268", 409, 268],
] as const;
function Atlas() {
  const [index, select] = useState(0),
    [done, setDone] = useState<number[]>([]);
  const [name, via, end, , x, y] = routes[index],
    complete = done.includes(index);
  return (
    <section className="kw-prototype at">
      <div className="brandline">
        <strong>◢ ATLAS</strong>Despacho · {done.length}/3 concluídas
      </div>
      <div className="at-chart">
        <svg
          viewBox="0 0 480 340"
          role="img"
          aria-label={"Esquema da rota " + name + " via " + via + " até " + end}
        >
          {routes.map(([key, , , d], i) => (
            <path
              key={key}
              d={d}
              fill="none"
              stroke={i === index ? "#ffce76" : "#c9e8df85"}
              strokeWidth={i === index ? 6 : 2}
              strokeDasharray={i === index ? "none" : "6 6"}
            />
          ))}
          <circle cx="25" cy="290" r="8" fill="white" />
          <circle
            cx={x}
            cy={y}
            r="11"
            fill="#ffce76"
            stroke="#15251e"
            strokeWidth="4"
          />
        </svg>
        <div>
          <div className="switch">
            {routes.map(([key], i) => (
              <button
                key={key}
                aria-pressed={i === index}
                onClick={() => select(i)}
              >
                {key}
              </button>
            ))}
          </div>
          <h2>{end}</h2>
          <p>
            Base → {via} → {end}
          </p>
          <p role="status">{complete ? "Entrega concluída" : "Em trânsito"}</p>
          <button
            onClick={() =>
              setDone(
                complete ? done.filter((i) => i !== index) : [...done, index],
              )
            }
          >
            {complete ? "Reabrir rota" : "Confirmar chegada"}
          </button>
        </div>
      </div>
    </section>
  );
}
export function ProjectDemo({ project }: { project: number }) {
  const Demo = [Nexo, Forma, Atlas][project];
  return (
    <>
      <Demo />
      <p>Estudo conceitual · Dados ilustrativos. Nenhuma operação real.</p>
    </>
  );
}
