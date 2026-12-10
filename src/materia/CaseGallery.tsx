import { useRef, useState } from "react";
import { cases } from "./content";

const screens = [
  ["Visão do litoral", "Praia do Félix", "Itamambuca"],
  ["Abertura da residência", "Fachada no celular", "Memorial da casa"],
  ["Apresentação do produto", "Coleção no celular", "Detalhe da composição"],
];

export function CaseGallery({ project }: { project: number }) {
  const name = cases[project][0];
  const [selected, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const paths = [project ? "show" + (project - 1) : "mare", "mvb"[project] + "0", "mvb"[project] + "1"];
  const labels = screens[project];
  const image = (index: number) => "/materia/" + paths[index] + ".webp";
  return <section className={"case-proof proof-" + project} aria-label={"Galeria de " + name}>
    <h3>Interface <em>em detalhe.</em></h3>
    <div className="proof-frames">{paths.map((path, index) => <button type="button" key={path} onClick={() => { select(index); dialog.current?.showModal(); }} aria-label={"Ampliar " + labels[index]}>
      <img loading="lazy" decoding="async" src={image(index)} alt=""/><span>{labels[index]} <b aria-hidden="true">⤢</b></span>
    </button>)}</div>
    <dialog className="image-reader" ref={dialog} aria-label={"Telas de " + name} onKeyDown={e=>{if(e.key==="ArrowLeft"){e.preventDefault();select(v=>(v+2)%3)}if(e.key==="ArrowRight"){e.preventDefault();select(v=>(v+1)%3)}}} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div className="reader-controls"><strong>{name}</strong><button type="button" onClick={() => dialog.current?.close()}>Fechar ×</button></div>
      <img src={image(selected)} alt={labels[selected] + " — " + name}/>
      <div className="reader-controls"><button type="button" aria-label="Tela anterior" onClick={() => select((selected + 2) % 3)}>←</button><span role="status">{labels[selected]}</span><button type="button" aria-label="Próxima tela" onClick={() => select((selected + 1) % 3)}>→</button></div>
    </dialog>
  </section>;
}
