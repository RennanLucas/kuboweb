import { ReactNode } from "react";
import {EditorialPlate} from "./EditorialPlate";

export function Edition({kind, leading, focus, locality, children}: {
  kind: "studio" | "local" | "directory" | "shop" | "care" | "guide" | "faq";
  leading: string;
  focus: string;
  locality?: { slug: string; uf: string; regiao: string };
  children?: ReactNode;
}) {
  const labels = {studio:"ESTÚDIO / IDENTIDADE",local:"ATENDIMENTO / REGIÃO",directory:"ATENDIMENTO / ÍNDICE",shop:"SERVIÇO / COMÉRCIO DIGITAL",care:"SERVIÇO / CONTINUIDADE",guide:"GUIA / INVESTIMENTO",faq:"INFORMAÇÕES / PERGUNTAS"};
  return (
    <div className={`edition-cover ed-${kind}`}>
      <div className="edition-art signature-art" aria-hidden="true">
        <EditorialPlate kind={kind} locality={locality}/>
      </div>
      <div className="edition-copy"><small className="edition-label">{labels[kind]}</small>
        <h1><span>{leading}</span> <em>{focus}</em></h1>
        {children}
      </div>
    </div>
  );
}
