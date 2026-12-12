import {useEffect,useRef,useState} from "react";
import "./frame-motion.css";

const frames = [
  ".opening-cut", ".kubo-screening", ".capability-console", ".new-portfolio-item",
  ".case-campaign-plate", ".service-chapter", ".edition-cover", ".commercial-spread",
  ".pavilion", ".world-index__entry", ".world-case__open", ".world-case__editorial", ".world-case__still",
  ".taste-lead", ".taste-frame", ".taste-feature", ".taste-method", ".taste-questions", ".taste-outro",
  ".taste-mast__body", ".taste-mast__frame", ".taste-project-row", ".taste-contact-layout",
  ".service-context", ".service-next", ".city-film__intro", ".city-film__chapter", ".city-film__close", ".taste-extra", ".taste-faq-interior",
  ".care-timeline", ".quiz", ".closing-cut", ".spread", ".capability-head", ".portfolio-catalogue", ".director-contact", ".city-film__opening", ".city-film__shot", ".kubo-orbit",
].join(",");

export function FrameMotion({route}:{route:string}) {
  const marker=useRef<HTMLDivElement>(null);
  const [paused,setPaused]=useState(()=>{try{return typeof window!=="undefined" && window.localStorage.getItem("kubo-motion")==="paused";}catch{return false;}});
  function toggle(){const next=!paused;setPaused(next);window.dispatchEvent(new CustomEvent("kubo-motion-change",{detail:next}));try{window.localStorage.setItem("kubo-motion",next?"paused":"playing");}catch{/* Preference remains local for this page. */}}
  useEffect(()=>{
    const rail=marker.current;
    const root=rail?.closest<HTMLElement>(".kw");
    if(!rail || !root)return;
    const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
    let detach=()=>{};
    function mount(){
      detach();
      if(!root||!rail)return;
      delete root.dataset.cinePlaying;
      delete root.dataset.cinePaused;
      if(preference.matches)return;
      if(paused){root.dataset.cinePaused="true";return;}
      root.dataset.cinePlaying="true";
      if(!("IntersectionObserver" in window))return;
      const scenes=[...root.querySelectorAll<HTMLElement>(frames)];
      const active=new Set<HTMLElement>();
      const within=(value:number,min:number,max:number)=>Math.min(max,Math.max(min,value));
      let handle=0;
      const update=()=>{
        handle=0;
        const h=window.innerHeight||1;
        const depth=window.innerWidth<800?27:44;
        const end=document.documentElement.scrollHeight-h;
        const progress=end>0?within(window.scrollY/end,0,1):0;
        const positions=[...active].map(scene=>{
          const bounds=scene.getBoundingClientRect();
          const lens=within((h*.53-bounds.top-bounds.height*.5)/(h*.65),-1,1);
          const exposure=within((h*.92-bounds.top)/Math.min(h*.67,bounds.height+130),0,1);
          return {scene,lens,exposure};
        });
        rail.style.setProperty("--kw-progress",progress.toFixed(3));
        for(const {scene,lens,exposure} of positions){
          scene.style.setProperty("--kw-depth",(lens*depth).toFixed(1)+"px");
          scene.style.setProperty("--kw-exposure",exposure.toFixed(3));
          scene.style.setProperty("--kw-beam",(exposure*210-105).toFixed(1)+"%");
        }
      };
      const queue=()=>{if(!handle)handle=requestAnimationFrame(update);};
      const visible=new IntersectionObserver(entries=>{
        for(const entry of entries){
          const scene=entry.target as HTMLElement;
          scene.dataset.frameVisible=String(entry.isIntersecting);
          if(entry.isIntersecting){active.add(scene);scene.dataset.frameExposed="true";}
          else active.delete(scene);
        }
        queue();
      },{rootMargin:"0px"});
      root.dataset.frameMotion="on";
      for(const scene of scenes){scene.dataset.frame="true";visible.observe(scene);}
      window.addEventListener("scroll",queue,{passive:true});
      window.addEventListener("resize",queue,{passive:true});
      queue();
      detach=()=>{
        visible.disconnect();
        window.removeEventListener("scroll",queue);
        window.removeEventListener("resize",queue);
        cancelAnimationFrame(handle);
        delete root.dataset.frameMotion;
        rail.style.removeProperty("--kw-progress");
        for(const scene of scenes){
          delete scene.dataset.frame;
          delete scene.dataset.frameExposed;
          delete scene.dataset.frameVisible;
          for(const prop of ["--kw-depth","--kw-exposure","--kw-beam"])scene.style.removeProperty(prop);
        }
      };
    }
    mount();
    preference.addEventListener("change",mount);
    return ()=>{preference.removeEventListener("change",mount);detach();delete root.dataset.cinePlaying;delete root.dataset.cinePaused;};
  },[route,paused]);
  return <><div className="kw-film-rail" ref={marker} aria-hidden="true"><span/></div><button className="cine-pause" type="button" onClick={toggle} aria-label={paused?"Retomar movimento":"Pausar movimento"} title={paused?"Retomar movimento":"Pausar movimento"}><svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">{paused?<path d="M6 3l12 7-12 7z"/>:<path d="M5 3h3v14H5zm7 0h3v14h-3z"/>}</svg><span>{paused?"Retomar":"Pausar"} movimento</span></button></>;
}
