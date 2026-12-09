import { useEffect, useRef } from "react";

// Frames rendered from the same Blender scene. Decode only on interaction.
export function Objeto() {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const image = ref.current!,
      hero = image.closest("section")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const save = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData;
    const cache = new Map<number, HTMLImageElement>([[0, image]]);
    let target = 0,
      position = 0,
      frame = 0,
      applied = 0,
      alive = true,
      mouse = 0;
    function fetchFrame(i: number) {
      if (cache.has(i) || save || i < 1 || i > 36) return;
      const im = new Image();
      cache.set(i, im);
      im.decoding = "async";
      im.onload = () => {
        if (alive) request();
      };
      im.src = "/signature/" + i + ".webp";
    }
    function request() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function draw() {
      frame = 0;
      position += (target - position) * 0.19;
      const index = Math.round(position);
      fetchFrame(index);
      fetchFrame(Math.round(target));
      if (index > 0) {
        fetchFrame(index + 1);
        fetchFrame(index - 1);
      }
      const best = [...cache.keys()]
        .filter((i) => !i || cache.get(i)!.naturalWidth)
        .sort((a, b) => Math.abs(index - a) - Math.abs(index - b))[0];
      if (applied !== best) {
        image.src = "/signature/" + best + ".webp";
        applied = best;
      }
      if (Math.abs(target - position) > 0.08) request();
    }
    function update() {
      const progress = Math.min(
        1,
        Math.max(0, -hero.getBoundingClientRect().top / hero.offsetHeight),
      );
      target =
        reduced.matches || save ? 0 : Math.min(36, progress * 43 + mouse);
      hero.style.setProperty(
        "--travel",
        String(reduced.matches ? 0 : progress),
      );
      request();
    }
    function move(e: PointerEvent) {
      if (e.pointerType === "mouse" && !reduced.matches) {
        mouse = Math.max(0, Math.min(9, 9 * (1 - e.clientX / innerWidth)));
        update();
      }
    }
    function reset() {
      mouse = 0;
      update();
    }
    const ctrl = new AbortController(),
      options = { passive: true, signal: ctrl.signal };
    hero.addEventListener("pointermove", move, options);
    hero.addEventListener("pointerleave", reset, options);
    window.addEventListener("scroll", update, options);
    window.addEventListener("resize", update, options);
    reduced.addEventListener("change", reset, options);
    update();
    return () => {
      alive = false;
      ctrl.abort();
      cancelAnimationFrame(frame);
      cache.clear();
    };
  }, []);
  return (
    <div className="metal" aria-hidden="true">
      <img
        ref={ref}
        src="/signature/0.webp"
        width="900"
        height="900"
        fetchPriority="high"
        alt=""
      />
    </div>
  );
}
