import { ReactNode } from "react";
import {SceneAtmosphere} from "./SceneAtmosphere";
import {EditorialPlate} from "./EditorialPlate";

export function Edition({kind, leading, focus, locality, children}: {
  kind: "studio" | "local" | "directory" | "shop" | "care" | "guide" | "faq";
  leading: string;
  focus: string;
  locality?: { slug: string; uf: string; regiao: string };
  children?: ReactNode;
}) {
  const labels = {studio:"ESTÚDIO / IDENTIDADE",local:"ATENDIMENTO / REGIÃO",directory:"ATENDIMENTO / ÍNDICE",shop:"SERVIÇO / COMÉRCIO DIGITAL",care:"SERVIÇO / CONTINUIDADE",guide:"GUIA / INVESTIMENTO",faq:"INFORMAÇÕES / PERGUNTAS"};
  const regions:Record<string,string>={Sudeste:"serra",Sul:"costa","Centro-Oeste":"planalto",Nordeste:"dunas",Norte:"rios"};
  const art=kind==="local"?regions[locality?.regiao??""]??"serra":kind==="directory"?"rios":kind==="shop"?"forma":kind==="care"?"instrumento":kind==="guide"?"estudio":kind==="faq"?"costa":"estudio";
  const tone=kind==="shop"||art==="dunas"||art==="planalto"?"warm":art==="costa"?"cool":"metal";
  return (
    <div className={`edition-cover cine-edition ed-${kind}`} data-cine-art={art}>
      <div className="cine-cover-photo" aria-hidden="true"><img src={`/materia/cinema/${art}.webp`} alt="" width="760" height="510" fetchPriority="high" decoding="async"/></div>
      <SceneAtmosphere tone={tone}/>
      <span className="cine-cover-index" aria-hidden="true">{locality?.uf??"KW"} / {kind==="local"?"TERRITÓRIO":"ESTÚDIO"}</span>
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
