import { ReactNode } from "react";

export function Edition({kind, leading, focus, children}: {
  kind: "studio" | "local" | "directory" | "shop" | "care" | "guide" | "faq";
  leading: string;
  focus: string;
  children?: ReactNode;
}) {
  const labels = {studio:"ESTÚDIO / IDENTIDADE",local:"ATENDIMENTO / REGIÃO",directory:"ATENDIMENTO / ÍNDICE",shop:"SERVIÇO / COMÉRCIO DIGITAL",care:"SERVIÇO / CONTINUIDADE",guide:"GUIA / INVESTIMENTO",faq:"INFORMAÇÕES / PERGUNTAS"};
  return (
    <div className={`edition-cover ed-${kind}`}>
      <div className="edition-art" aria-hidden="true">
        {kind === "shop" && <img src="/atelier/luma.webp" alt=""/>}
        {kind === "studio" && <img src="/atelier/contour.webp" alt=""/>}
        {kind === "guide" && <div className="edition-art-letter">R$<span>ESCOPO / PROPOSTA</span></div>}
        {kind === "faq" && <div className="edition-art-letter">?<span>PERGUNTAS / RESPOSTAS</span></div>}
        {kind === "care" && <div className="edition-art-letter">↻<span>REVISÃO / EVOLUÇÃO</span></div>}
        <i/><i/><i/>
      </div>
      <div className="edition-copy"><small className="edition-label">{labels[kind]}</small>
        <h1><span>{leading}</span> <em>{focus}</em></h1>
        {children}
      </div>
    </div>
  );
}
