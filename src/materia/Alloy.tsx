import type { CSSProperties } from "react";

// The three plates share one orthographic camera and align to the approved mark.
export function Alloy({ eager=false }: { eager?: boolean }) {
  return <div className="alloy" aria-hidden="true">
    {[0,1,2].map(i=><img key={i} style={{"--blade":i} as CSSProperties} loading={eager?"eager":"lazy"} decoding="async" src={`/forge/blade${i}.webp`} alt="" />)}
  </div>;
}
