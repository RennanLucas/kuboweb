// Warp and relight the approved, transparent metal plate in texture space.
// One quad, one texture, one draw call. The original picture remains underneath.
import { useEffect, useRef } from "react";

const vertex = `attribute vec2 point;
varying vec2 uv;
void main(){ uv=vec2(point.x*.5+.5,.5-point.y*.5); gl_Position=vec4(point,0.,1.); }`;
const fragment = `precision mediump float;
varying vec2 uv;
uniform sampler2D plate;
uniform vec2 crop;
uniform vec2 gaze;
uniform float clock;
uniform float depth;
void main(){
  vec2 p=(uv-.5)*crop+.5;
  vec2 delta=p-.5;
  float angle=atan(delta.y,delta.x);
  float wave=sin(3.*angle+clock*.67)+.42*sin(6.*angle-clock*.48);
  float exitTurn=smoothstep(.05,.68,depth);
  float bend=.012*wave+exitTurn*(.16+.09*sin(2.*angle+.4));
  float c=cos(bend),s=sin(bend);
  p=.5+mat2(c,-s,s,c)*delta*(1.+.028*sin(angle*3.-clock*.48))+gaze*.008;
  p=mix(p, .5+(p-.5)*.88+vec2(.05,-.035),exitTurn);
  vec4 metal=texture2D(plate,p);
  float sheen=pow(.5+.5*cos(angle*2.-clock*.58-depth*2.+p.y*2.),7.);
  metal.rgb*=.89+.24*sheen;
  metal.rgb+=vec3(.085,.095,.058)*sheen*metal.a;
  gl_FragColor=vec4(metal.rgb*metal.a,metal.a);
}`;

export function MetalFilm({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const frozen = useRef(paused);
  useEffect(() => {
    frozen.current = paused;
    if (!paused) ref.current?.dispatchEvent(new Event("resume-film"));
  }, [paused]);
  useEffect(() => {
    const canvas = ref.current!;
    const image = canvas.parentElement!.querySelector('img')!;
    const stage = canvas.closest('section')!;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || (navigator as Navigator & {connection?:{saveData:boolean}}).connection?.saveData) return;
    const gl = canvas.getContext('webgl', {alpha:true, antialias:false, depth:false, powerPreference:'low-power'});
    if (!gl) return;
    const ctx = gl;
    const program = ctx.createProgram()!;
    const shaders = [[ctx.VERTEX_SHADER,vertex],[ctx.FRAGMENT_SHADER,fragment]].map(([type,source])=>{
      const shader=ctx.createShader(Number(type))!;
      ctx.shaderSource(shader,String(source));ctx.compileShader(shader);ctx.attachShader(program,shader);return shader;
    });
    ctx.linkProgram(program);
    if (!ctx.getProgramParameter(program,ctx.LINK_STATUS)) {
      shaders.forEach(shader=>ctx.deleteShader(shader));ctx.deleteProgram(program);return;
    }
    ctx.useProgram(program);
    const buffer=ctx.createBuffer(), texture=ctx.createTexture();
    ctx.bindBuffer(ctx.ARRAY_BUFFER,buffer);ctx.bufferData(ctx.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),ctx.STATIC_DRAW);
    const attrib=ctx.getAttribLocation(program,'point');ctx.enableVertexAttribArray(attrib);ctx.vertexAttribPointer(attrib,2,ctx.FLOAT,false,0,0);
    ctx.bindTexture(ctx.TEXTURE_2D,texture);
    for(const key of [ctx.TEXTURE_WRAP_S,ctx.TEXTURE_WRAP_T])ctx.texParameteri(ctx.TEXTURE_2D,key,ctx.CLAMP_TO_EDGE);
    for(const key of [ctx.TEXTURE_MIN_FILTER,ctx.TEXTURE_MAG_FILTER])ctx.texParameteri(ctx.TEXTURE_2D,key,ctx.LINEAR);
    const uniform=(name:string)=>ctx.getUniformLocation(program,name);
    const crop=uniform('crop'), gaze=uniform('gaze'), depth=uniform('depth'), clock=uniform('clock');
    let visible=false, ready=false, disposed=false, frame=0, last=0, phase=0, x=0, y=0, lookX=0, lookY=0;
    function schedule(){if(!frozen.current && !disposed && visible && ready && !frame && !document.hidden && !motion.matches)frame=requestAnimationFrame(draw)}
    function draw(now:number){
      frame=0;
      if (!ready || ctx.isContextLost()) return;
      if(now-last>=32){
        phase+=Math.min((now-last)/1000,.05);last=now;
        x+=(lookX-x)*.08;y+=(lookY-y)*.08;
        ctx.uniform2f(gaze,x,y);ctx.uniform1f(clock,phase);
        ctx.uniform1f(depth,Math.min(1,Math.max(0,-stage.getBoundingClientRect().top/stage.offsetHeight)));
        ctx.drawArrays(ctx.TRIANGLE_STRIP,0,4);canvas.classList.add('lit');
      }
      schedule();
    }
    function size(){
      const w=canvas.clientWidth,h=canvas.clientHeight;
      if(!w || !h || !image.naturalWidth)return;
      const scale=Math.min(1,1440/w,1100/h);const width=Math.round(w*scale),height=Math.round(h*scale);
      if(canvas.width!==width || canvas.height!==height){
        canvas.classList.remove('lit');
        canvas.width=width;canvas.height=height;
      }
      ctx.viewport(0,0,canvas.width,canvas.height);
      const ratio=(w/h)/(image.naturalWidth/image.naturalHeight);
      ctx.uniform2f(crop,Math.min(1,ratio),Math.min(1,1/ratio));
    }
    function load(){
      if(disposed || !image.naturalWidth)return;
      ctx.texImage2D(ctx.TEXTURE_2D,0,ctx.RGBA,ctx.RGBA,ctx.UNSIGNED_BYTE,image);
      size();ready=true;schedule();
    }
    function pointer(e:PointerEvent){if(e.pointerType==='mouse'){lookX=e.clientX/innerWidth-.5;lookY=e.clientY/innerHeight-.5}}
    function refresh(){if(motion.matches)canvas.classList.remove('lit');schedule()}
    function lost() {
      ready = false;
      cancelAnimationFrame(frame);
      frame = 0;
      canvas.classList.remove("lit");
    }
    const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()});observer.observe(stage);
    const resize=new ResizeObserver(size);resize.observe(canvas);
    image.addEventListener('load',load);if(image.complete)load();
    canvas.addEventListener('resume-film',schedule);
    stage.addEventListener('pointermove',pointer);document.addEventListener('visibilitychange',schedule);
    motion.addEventListener('change',refresh);canvas.addEventListener('webglcontextlost',lost);
    return ()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();resize.disconnect();image.removeEventListener('load',load);
      canvas.removeEventListener('resume-film',schedule);
      stage.removeEventListener('pointermove',pointer);document.removeEventListener('visibilitychange',schedule);
      motion.removeEventListener('change',refresh);canvas.removeEventListener('webglcontextlost',lost);canvas.classList.remove('lit');
      ctx.deleteBuffer(buffer);ctx.deleteTexture(texture);shaders.forEach(shader=>ctx.deleteShader(shader));ctx.deleteProgram(program)};
  },[]);
  return <canvas ref={ref} aria-hidden="true" className="metal-film"/>;
}
