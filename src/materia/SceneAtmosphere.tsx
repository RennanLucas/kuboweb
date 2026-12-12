type Tone="metal"|"green"|"warm"|"cool";
export function SceneAtmosphere({tone="green",still}:{tone?:Tone;still?:string}) {
  return <div className={"cine-atmosphere cine-atmosphere--"+tone} aria-hidden="true">{still&&<img className="cine-atmosphere__plate" src={`/materia/cinema/${still}.webp`} alt="" width="760" height="380" decoding="async"/>}<i className="cine-atmosphere__beam"/><i className="cine-atmosphere__bloom"/></div>;
}
