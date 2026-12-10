import { ReactNode } from "react";

export function Edition({kind, leading, focus, children}: {
  kind: "studio" | "local" | "directory" | "shop" | "care" | "guide" | "faq";
  leading: string;
  focus: string;
  children?: ReactNode;
}) {
  return (
    <div className={`edition-cover ed-${kind}`}>
      <div className="edition-art" aria-hidden="true">
        {kind === "shop" && <img src="/atelier/luma.webp" alt=""/>}
        {kind === "studio" && <img src="/atelier/anel-acetinado.webp" alt=""/>}
        <i/><i/><i/>
      </div>
      <div className="edition-copy">
        <h1><span>{leading}</span> <em>{focus}</em></h1>
        {children}
      </div>
    </div>
  );
}
