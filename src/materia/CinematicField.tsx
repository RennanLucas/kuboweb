import {useEffect,useRef} from "react";

/* A real-time, implicit-surface scene. Decorative only; the layout never depends on WebGL. */
const vertex = `attribute vec2 p; void main(){gl_Position=vec4(p,0.,1.);}`;
const fragment = `
precision highp float;
uniform vec2 res;
uniform float t;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float torus(vec3 p,vec2 r){return length(vec2(length(p.xz)-r.x,p.y))-r.y;}
float shape(vec3 p){
 p.xy=rot(.36)*p.xy; p.yz=rot(-.62)*p.yz;
 p.xz=rot(.18)*p.xz;
 float a=torus(p,vec2(1.08,.24));
 vec3 q=p;q.xy=rot(1.04)*q.xy;q.yz=rot(.88)*q.yz;
 float b=torus(q-vec3(.10,.03,.0),vec2(.89,.15));
 return min(a,b);
}
vec3 normal(vec3 p){vec2 e=vec2(.001,0.);return normalize(vec3(shape(p+e.xyy)-shape(p-e.xyy),shape(p+e.yxy)-shape(p-e.yxy),shape(p+e.yyx)-shape(p-e.yyx)));}
vec3 env(vec3 d){
 float band=pow(max(0.,1.-abs(d.y-.45)),12.);
 float strip=pow(max(0.,1.-abs(d.x+.35)),20.)*.75;
 return vec3(.035,.07,.06)+band*vec3(.51,.73,.58)+strip*vec3(.52,.57,.49)+max(d.z,0.)*.12;
}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*res)/res.y;
 vec3 ro=vec3(0.,.05,4.6),rd=normalize(vec3(uv*2.1,-1.8));
 float travel=0.;vec3 p=ro;bool hit=false;
 for(int i=0;i<65;i++){p=ro+rd*travel;float d=shape(p);if(d<.0015){hit=true;break;}travel+=d*.82;if(travel>9.)break;}
 float glow=exp(-2.6*dot(uv-vec2(.06,.06),uv-vec2(.06,.06)));
 vec3 col=vec3(.025,.045,.035)+glow*vec3(.07,.13,.085);
 if(hit){
 vec3 n=normal(p);vec3 l=normalize(vec3(-.5,1.,1.2));vec3 v=-rd;
 float diff=max(dot(n,l),0.);float fres=pow(1.-max(dot(n,v),0.),3.);
 vec3 reflectColor=env(reflect(rd,n));
 float spec=pow(max(dot(n,normalize(l+v)),0.),70.);
 float edge=pow(max(0.,dot(n,normalize(vec3(.9,-.2,-.6)))),3.);
 col=vec3(.055,.13,.095)*(.35+diff)+reflectColor*(.55+.55*fres)+spec*vec3(.98,.96,.86)+edge*vec3(.22,.43,.25);
 }
 float vig=1.-.28*smoothstep(.15,.9,length(uv));col*=vig;
 float noise=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
 col=pow(max(col,vec3(0.)),vec3(.83))+(noise-.5)*.012;
 gl_FragColor=vec4(col,1.);
}`;
export function CinematicField(){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas)return;
  const gl=canvas.getContext("webgl",{alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:"low-power"});
  if(!gl)return;
  const compile=(type:number,source:string)=>{const s=gl.createShader(type);if(!s)return null;gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);return null;}return s;};
  const vs=compile(gl.VERTEX_SHADER,vertex),fs=compile(gl.FRAGMENT_SHADER,fragment);
  if(!vs||!fs){if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);return;}
  const prog=gl.createProgram();if(!prog){gl.deleteShader(vs);gl.deleteShader(fs);return;}
  gl.attachShader(prog,vs);gl.attachShader(prog,fs);gl.linkProgram(prog);
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){gl.deleteProgram(prog);gl.deleteShader(vs);gl.deleteShader(fs);return;}
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  gl.useProgram(prog);const loc=gl.getAttribLocation(prog,"p");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  const size=gl.getUniformLocation(prog,"res");
  let raf=0;
  const draw=()=>{const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;const scale=Math.min(1,820/rect.width,540/rect.height);canvas.width=Math.max(1,Math.round(rect.width*scale));canvas.height=Math.max(1,Math.round(rect.height*scale));gl.viewport(0,0,canvas.width,canvas.height);gl.uniform2f(size,canvas.width,canvas.height);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);canvas.dataset.ready="true";};
  const schedule=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)};
  const lost=(e:Event)=>{e.preventDefault();delete canvas.dataset.ready;};
  const observer=new ResizeObserver(schedule);observer.observe(canvas);canvas.addEventListener("webglcontextlost",lost);schedule();
  return()=>{cancelAnimationFrame(raf);observer.disconnect();canvas.removeEventListener("webglcontextlost",lost);gl.deleteBuffer(buffer);gl.deleteProgram(prog);gl.deleteShader(vs);gl.deleteShader(fs);};
 },[]);
 return <div className="cinema-field" aria-hidden="true"><div className="cinema-field-fallback"/><canvas ref={ref}/></div>;
}
