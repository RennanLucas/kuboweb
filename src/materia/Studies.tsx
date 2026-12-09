import { useState } from "react";
export function Study({ n }: { n: number }) {
  const [open, toggle] = useState(false);
  return (
    <section
      className={
        "prototype " +
        (n === 1 ? "architecture" : "botanical") +
        (open ? " expanded" : "")
      }
    >
      <img
        alt={
          n === 1
            ? "Residência entre palmeiras"
            : "Frasco de vidro âmbar sobre areia"
        }
        src={"/materia/s" + (n - 1) + ".webp"}
      />
      <div className="imprint">
        {n === 1 ? "VEREDA　／　ARQUITETURA" : "Sálvia"}
      </div>
      <div key={String(open)} className="copy">
        <span>
          {n === 1
            ? open
              ? "01　 /　 MEMORIAL"
              : "01　 /　 RESIDÊNCIAS"
            : open
              ? "COMPOSIÇÃO　 /　 01"
              : "COLEÇÃO SOLAR　 /　 01"}
        </span>
        <strong>
          {n === 1
            ? open
              ? "Luz e sombra."
              : "Casa Pátio"
            : open
              ? "A fórmula"
              : "Óleo de verão"}
        </strong>
        {open && (
          <p>
            {n === 1
              ? "O jardim ocupa o centro da casa. Sob o beiral de madeira, a varanda liga os quartos à piscina."
              : "Óleo de semente de uva, extrato de sálvia e uma nota cítrica de bergamota."}
          </p>
        )}
        <button aria-expanded={open} onClick={() => toggle(!open)}>
          {open
            ? "← Voltar"
            : n === 1
              ? "Ler memorial　＋"
              : "Ver composição　↗"}
        </button>
      </div>
    </section>
  );
}
