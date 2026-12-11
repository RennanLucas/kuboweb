import { ReactNode } from "react";
import {ConceptInterface} from "./ConceptInterface";
import {EditorialPlate} from "./EditorialPlate";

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
        {kind==="shop"||kind==="care"||kind==="studio"?<div className="edition-concept"><ConceptInterface project={kind==="shop"?1:kind==="care"?2:0}/></div>:<EditorialPlate kind={kind}/>}
      </div>
      <div className="edition-copy"><small className="edition-label">{labels[kind]}</small>
        <h1><span>{leading}</span> <em>{focus}</em></h1>
        {children}
      </div>
    </div>
  );
}
