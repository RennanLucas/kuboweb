import {SceneAtmosphere} from "./SceneAtmosphere";
import { useState } from "react";
import { ConceptInterface, conceptMeta } from "./ConceptInterface";
import "./opening-cut.css";

const matte = "/signature/materia-";

export function Aperture() {
  const [active, setActive] = useState(0);
  const scene = conceptMeta[active];

  return (
    <>
      <section className="opening-cut" id="inicio" aria-labelledby="aperture-title">
        <img className="opening-cut__matte"
          src={matte + "1200.webp"}
          srcSet={matte + "720.webp 720w, " + matte + "1200.webp 1200w, " + matte + "1672.webp 1672w"}
          sizes="100vw" width={1672} height={942} alt="" fetchPriority="high" />
        <div className="opening-cut__light" aria-hidden="true" />
        <SceneAtmosphere tone="metal"/>
        <div className="opening-cut__frame">
          <div className="opening-cut__slate"><span>01 / ESTÚDIO INDEPENDENTE</span><span>PRAIA GRANDE · BRASIL</span></div>
          <div className="opening-cut__copy">
            <p className="opening-cut__eyebrow">Direção de arte & engenharia digital</p>
            <h1 id="aperture-title">O digital<br/><em>em outra escala.</em></h1>
            <p className="opening-cut__description">Sites, landing pages, aplicativos e gestão de anúncios. Criamos a presença digital da sua marca, da primeira impressão ao primeiro contato.</p>
            <div className="opening-cut__actions">
              <a href="#contato">Iniciar um projeto <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 13 13 3M4 3h9v9"/></svg></a>
              <a href="#estudo-em-cartaz">Explorar trabalhos <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="opening-cut__colophon"><span>SÉRIE MATERIAL / 001</span><span>TITÂNIO · VIDRO · LUZ</span></div>
        </div>
      </section>

      <section className="kubo-screening pad" id="estudo-em-cartaz" aria-labelledby="screen-title">
        <div className="kubo-screening__index">
          <p className="opening-cut__eyebrow">02 / Em cartaz</p>
          <h2 id="screen-title">O design <em>em uso.</em></h2>
          <p>Estudos autorais do estúdio. Escolha um projeto e veja a interface em contexto.</p>
          <div className="kubo-screening__controls" role="group" aria-label="Selecionar projeto em destaque">
            {conceptMeta.map((item, index) => (
              <button key={item.slug} type="button" aria-label={`0${index + 1} ${item.name}`}
                aria-controls="kubo-screening-project" aria-pressed={index === active} onClick={() => setActive(index)}>
                <span aria-hidden="true">0{index + 1}</span>{item.name}
              </button>
            ))}
          </div>
        </div>
        <div className="kubo-screening__project" id="kubo-screening-project">
          <div key={scene.slug} className="kubo-screening__take">
            <div className="kubo-screening__notation"><span>ESTUDO AUTORAL / 0{active + 1}</span><span>{scene.kind}</span></div>
            <ConceptInterface project={active}/>
            <div className="kubo-screening__caption">
              <p aria-live="polite"><strong>{scene.name}</strong><span>{scene.caption}</span></p>
              <a href={"/portfolio/" + scene.slug} aria-label={"Abrir case " + scene.name}>Explorar <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
