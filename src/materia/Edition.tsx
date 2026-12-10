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
      <div className="edition-art signature-art" aria-hidden="true">
        {kind === "studio" ? <img src="/atelier/contour.webp" alt=""/> : <img src={"/signature/ed-"+kind+".svg"} alt="" decoding="async"/>}
      </div>
      <div className="edition-copy"><small className="edition-label">{labels[kind]}</small>
        <h1><span>{leading}</span> <em>{focus}</em></h1>
        {children}
      </div>
    </div>
  );
}
