import { useEffect, useRef } from "react";
import { Mark } from "./Mark";

export function Aperture() {
  const scene = useRef<HTMLElement>(null);
  useEffect(() => {
    const stage = scene.current!;
    // The same mark takes over on the first React paint. Input is never gated.
    document.getElementById("aperture-seed")?.remove();
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    const position = () => {
      frame = 0;
      if (!motion.matches) return;
      const depth = Math.min(1, Math.max(0, -stage.getBoundingClientRect().top / stage.offsetHeight));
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
      cancelAnimationFrame(frame);
      stage.removeEventListener("pointermove", pointer);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  return <section ref={scene} id="inicio" className="aperture" aria-labelledby="aperture-title">
    <div className="ap-optics" aria-hidden="true">
      <picture>
        <source media="(max-width:680px) and (orientation:portrait)" srcSet="/apertura/tall.webp"/>
        <img src="/apertura/wide.webp" fetchPriority="high" alt="" />
      </picture>
    </div>
    <div className="ap-axis" aria-hidden="true"><Mark /></div>
    <div className="ap-type">
      <h1 id="aperture-title"><span>Estúdio</span> <em>digital.</em></h1>
      <p>Design e engenharia para a web.</p>
    </div>
    <div className="ap-foot">
      <p>Websites, landing pages,<br/>aplicativos e gestão de Ads.</p>
      <a href="#projetos">Explorar projetos <span aria-hidden="true">↓</span></a>
    </div>
  </section>;
}
