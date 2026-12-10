import { useEffect, useRef, useState } from "react";
import { Mark } from "./Mark";
import { Alloy } from "./Alloy";
import { MetalFilm } from "./MetalFilm";

export function Aperture() {
  const [paused, pause] = useState(false);
  const scene = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = scene.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    const position = () => {
      frame = 0;
      const depth = motion.matches && !paused
        ? Math.min(1, Math.max(0, -stage.getBoundingClientRect().top / (stage.offsetHeight * .34)))
        : 0;
      stage.style.setProperty("--depth", String(depth));
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(position);
    };
    const pointer = (event: PointerEvent) => {
      if (motion.matches && !paused && event.pointerType === "mouse") {
        stage.style.setProperty("--look", (event.clientX / innerWidth - .5) * 22 + "px");
      }
    };
    const reset = () => stage.style.setProperty("--look", "0px");
    position();
    reset();
    stage.addEventListener("pointermove", pointer);
    stage.addEventListener("pointerleave", reset);
    window.addEventListener("scroll", scroll, {passive:true});
    motion.addEventListener("change", scroll);
    return () => {
      cancelAnimationFrame(frame);
      stage.removeEventListener("pointermove", pointer);
      stage.removeEventListener("pointerleave", reset);
      window.removeEventListener("scroll", scroll);
      motion.removeEventListener("change", scroll);
    };
  }, [paused]);

  return (
    <section ref={scene} id="inicio" className="aperture forge atelier" aria-labelledby="aperture-title">
      <div className="forge-frame">
        <div className="atelier-light" aria-hidden="true"/>
        <div className="ap-optics" aria-hidden="true">
          <picture><img src="/atelier/contour.webp" fetchPriority="high" alt="" onError={(event) => {
            const image = event.currentTarget;
            if (!image.src.endsWith("/apertura/wide.webp")) image.src = "/apertura/wide.webp";
          }}/></picture>
          <MetalFilm paused={paused}/>
        </div>
        <div className="atelier-folio">
          <div className="atelier-mark" aria-hidden="true">
            <Mark />
            <Alloy eager/>
          </div>
          <div className="atelier-title">
            <p>Estúdio de design e tecnologia</p>
            <h1 id="aperture-title"><span>Além do</span><em>digital comum.</em></h1>
            <p>Websites premium, landing pages, gestão de Ads e aplicativos.</p>
            <a href="#projetos">Explorar projetos <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <button className="film-control atelier-pause" type="button" aria-pressed={paused} onClick={() => pause(!paused)}>
          {paused ? "Retomar cena" : "Pausar cena"}
        </button>
      </div>
    </section>
  );
}
