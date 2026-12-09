import { useEffect, useRef, useState } from "react";
import { Mark } from "./Mark";
import { Alloy } from "./Alloy";

import { MetalFilm } from "./MetalFilm";

export function Aperture() {
  const [paused, pause] = useState(false);
  const scene = useRef<HTMLElement>(null);
  useEffect(() => {
    const stage = scene.current!;
    const seed = document.getElementById("aperture-seed");
    const image = stage.querySelector("picture img") as HTMLImageElement;
    let live = true;
    const reveal = () => {
      if (!live) return;
      if ([...stage.querySelectorAll<HTMLImageElement>(".alloy img")].some(i=>!i.naturalWidth)) stage.classList.add("missing-alloy");
      seed?.remove();
      stage.classList.add("plate-ready");
    };
    Promise.allSettled([image,...stage.querySelectorAll<HTMLImageElement>(".alloy img")].map(img=>img.decode())).then(reveal);
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    const position = () => {
      frame = 0;
      if (!motion.matches) return;
      const depth = Math.min(1, Math.max(0, -stage.getBoundingClientRect().top / (stage.offsetHeight * .62)));
      stage.style.setProperty("--depth", String(depth));
    };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(position); };
    const pointer = (e: PointerEvent) => {
      if (motion.matches && e.pointerType === "mouse") {
        stage.style.setProperty("--look", (e.clientX / innerWidth - .5) * 18 + "px");
      }
    };
    stage.addEventListener("pointermove", pointer);
    window.addEventListener("scroll", scroll, {passive:true});
    return () => {
      live = false;
      cancelAnimationFrame(frame);
      stage.removeEventListener("pointermove", pointer);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  return <section ref={scene} id="inicio" className="aperture forge" aria-labelledby="aperture-title">
    <div className="forge-frame">
    <div className="ap-optics" aria-hidden="true">
      <picture>
        <source media="(max-width:680px) and (orientation:portrait)" srcSet="/apertura/tall.webp"/>
        <img src="/apertura/wide.webp" fetchPriority="high" alt="" />
      </picture>
      <MetalFilm paused={paused}/>
    </div>
    <div className="forge-billet"><Alloy eager/><span className="forge-backup"><Mark/></span></div>
    <div className="ap-type">
      <h1 id="aperture-title"><span>Forma</span> <em>digital.</em></h1>
      <p>Design e engenharia sob medida.</p>
    </div>
    <div className="ap-foot">
      <p>Websites, landing pages,<br/>aplicativos e gestão de Ads.</p>
      <button className="film-control" type="button" aria-pressed={paused} onClick={() => pause(!paused)}>{paused ? "Retomar cena" : "Pausar cena"}</button>
      <a href="#projetos">Explorar projetos <span aria-hidden="true">↓</span></a>
    </div>
    </div>
  </section>;
}
