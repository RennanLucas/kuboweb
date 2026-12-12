import { useId, type ReactNode } from "react";

export function TasteMast({label,title,copy,actions,tone="green",children,id}:{
 label:string;title:string;copy:string;actions?:ReactNode;children?:ReactNode;
 tone?:"green"|"warm"|"blue"|"ink";id?:string;
}){
 const uid=useId();
 const titleId=id||uid;
 return <section className={"taste-mast taste-mast--"+tone+(children?" taste-mast--framed":"")} aria-labelledby={titleId}>
  <div className="taste-mast__body"><p className="taste-mast__label">{label}</p><h1 id={titleId}>{title}</h1><p className="taste-mast__desc">{copy}</p>
   {actions&&<div className="taste-mast__actions">{actions}</div>}
  </div>
  {children&&<div className="taste-mast__frame">{children}</div>}
 </section>;
}
