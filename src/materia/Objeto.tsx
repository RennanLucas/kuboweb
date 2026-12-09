import { useEffect, useRef } from "react";

// Cross sections shared with the three cuts of the mark, in design units.
const cuts = [
  [
    [0, 8],
    [15, 0],
    [15, 44],
    [0, 52],
  ],
  [
    [19, 18],
    [36, 1],
    [56, 1],
    [19, 38],
  ],
  [
    [24, 38],
    [34, 28],
    [57, 51],
    [37, 51],
  ],
];
export function Objeto() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      host = canvas.parentElement!,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const grain = document.createElement("canvas");
    grain.width = grain.height = 180;
    const gc = grain.getContext("2d")!;
    let seed = 79;
    for (let i = 0; i < 1800; i++) {
      seed = (seed * 16807) % 2147483647;
      gc.fillStyle = i % 2 ? "#ffffff22" : "#080a091c";
      gc.fillRect(seed % 180, seed % 179, seed % 110, 0.6);
    }
    const surface = ctx.createPattern(grain, "repeat");
    let frame = 0,
      x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      scroll = 0,
      begin = performance.now();
    function draw(now: number) {
      frame = 0;
      const c = ctx!;
      const p = reduced.matches ? 1 : Math.min(1, (now - begin) / 1550),
        intro = (1 - p) ** 4;
      x += (tx - x) * 0.105;
      y += (ty - y) * 0.105;
      const lift = Math.sin(scroll * Math.PI),
        a = -0.48 + x * 0.44 + scroll * 1.58 - intro * 0.7,
        b = 0.25 + y * 0.34 + scroll * 0.38,
        r = -0.16 + scroll * 0.53 - intro * 0.3;
      const co = Math.cos,
        si = Math.sin;
      const size = canvas.width;
      c.resetTransform();
      c.clearRect(0, 0, size, size);
      c.translate(size / 2, size / 2);
      c.scale(size / 90, size / 90);
      c.rotate(r);
      const faces: {
        pts: number[][];
        depth: number;
        face: number;
        i: number;
        plate: number;
      }[] = [];
      cuts.forEach((cut, i) => {
        for (let plate = 0; plate < 9; plate++) {
          const spread = lift * 11 + intro * 32;
          const section = (z: number) =>
            cut.map(([u, v]) => {
              const X = u - 26 + (i === 0 ? -1 : 1) * spread,
                Y = v - 26 + (i - 1.1) * spread,
                Z = z + (plate - 4) * (2.75 + lift * 2 + intro * 4);
              const dx = X * co(a) + Z * si(a),
                dz = Z * co(a) - X * si(a),
                dy = Y * co(b) - dz * si(b),
                depth = Y * si(b) + dz * co(b),
                k = 190 / (190 - depth);
              return [dx * k, dy * k, depth];
            });
          const top = section(1.27),
            base = section(-1.27);
          const add = (pts: number[][], face: number) => {
            const [A, B, C] = pts;
            if (
              (B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1]) <=
              0
            )
              return;
            faces.push({
              pts,
              face,
              plate,
              i,
              depth: pts.reduce((s, v) => s + v[2], 0) / 4,
            });
          };
          add(top, 4);
          add([...base].reverse(), 5);
          for (let k = 0; k < 4; k++) {
            const j = (k + 1) % 4;
            add([base[k], base[j], top[j], top[k]], k);
          }
        }
      });
      for (const { pts, face, i, plate } of faces.sort(
        (l, r) => l.plate - r.plate || l.face - r.face || l.depth - r.depth,
      )) {
        c.beginPath();
        pts.forEach(([u, v]) => c.lineTo(u, v));
        c.closePath();
        const front = face >= 4,
          shift = x * 15 + scroll * 32 + i * 4 + (front ? 0 : plate * 0.8),
          green = plate === 4;
        const g = c.createLinearGradient(
          -26 + shift,
          -34,
          front ? -2 + shift : 20 + shift,
          33,
        );
        const colors = green
          ? ["#485422", "#c3de63", "#ecff9e", "#54642c", "#a9cb48"]
          : front
            ? [
                "#484b46",
                "#b1b3aa",
                "#fefdf6",
                "#8e9187",
                "#eceee7",
                "#666963",
                "#292c27",
              ]
            : [
                "#141815",
                "#5d625a",
                "#e6e7dc",
                "#464940",
                "#141711",
                "#858b7a",
                "#1c1e1a",
              ];
        colors.forEach((v, j) => g.addColorStop(j / (colors.length - 1), v));
        c.fillStyle = g;
        c.fill();
        c.strokeStyle = front ? "#fffff1ad" : "#171914";
        c.lineWidth = front ? 0.13 : 0.16;
        c.stroke();
        if (front && surface) {
          c.save();
          c.clip();
          c.scale(0.07, 0.07);
          c.fillStyle = surface;
          c.fillRect(-900, -900, 1800, 1800);
          c.restore();
        }
      }
      canvas.dataset.ready = "true";
      if (
        !reduced.matches &&
        (p < 1 || Math.abs(x - tx) + Math.abs(y - ty) > 0.003)
      )
        queue();
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function resize() {
      canvas.width = canvas.height = Math.min(
        1450,
        Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)),
      );
      queue();
    }
    function move(e: PointerEvent) {
      if (reduced.matches || e.pointerType != "mouse") return;
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
      queue();
    }
    function reset() {
      tx = ty = 0;
      queue();
    }
    function update() {
      const next = reduced.matches
        ? 0
        : Math.min(1, Math.max(0, scrollY / host.offsetHeight));
      if (scroll !== next) {
        scroll = next;
        queue();
      }
    }
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", reset);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", update);
    reduced.addEventListener("change", reset);
    resize();
    update();
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", reset);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", update);
      reduced.removeEventListener("change", reset);
    };
  }, []);
  return <canvas className="object" aria-hidden="true" ref={ref} />;
}
