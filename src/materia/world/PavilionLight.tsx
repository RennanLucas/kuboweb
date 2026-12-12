import {useEffect,useRef} from "react";
const vertex="attribute vec2 position; varying vec2 uv; void main(){uv=position*.5+.5;gl_Position=vec4(position,0.,1.);}";
const fragment=`
precision mediump float;
varying vec2 uv;
uniform float source;
uniform vec3 lens;
void main(){
 vec2 mirrored=vec2(uv.x,1.-uv.y);
 vec2 p=mirrored+(lens.xy-mirrored)*(1.-1./lens.z);
 float d=abs(p.x-source+(p.y-.48)*.32);
 float rim=exp(-d*13.)*.28;
 float spill=exp(-d*5.)*.09;
 float shape=smoothstep(.04,.26,p.y)*(1.-smoothstep(.81,1.,p.y));
 gl_FragColor=vec4(.59,.83,.65,(rim+spill)*shape);
}`;
type Controls={light:number;lens:{x:number;y:number;scale:number}};
function setup(canvas:HTMLCanvasElement){
 const gl=canvas.getContext("webgl",{alpha:true,antialias:false,depth:false,powerPreference:"low-power"});
 if(!gl)return;
 function module(type:number,source:string){
  const shader=gl!.createShader(type);
  if(!shader)return null;
  gl!.shaderSource(shader,source);gl!.compileShader(shader);
  if(!gl!.getShaderParameter(shader,gl!.COMPILE_STATUS)){gl!.deleteShader(shader);return null;}
  return shader;
 }
 const vs=module(gl.VERTEX_SHADER,vertex),fs=module(gl.FRAGMENT_SHADER,fragment);
 const program=gl.createProgram(), buffer=gl.createBuffer();
 function dispose(){
  if(vs)gl!.deleteShader(vs);
  if(fs)gl!.deleteShader(fs);
  if(program)gl!.deleteProgram(program);
  if(buffer)gl!.deleteBuffer(buffer);
 }
 if(!vs||!fs||!program||!buffer){dispose();return;}
 gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS)){dispose();return;}
 gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const pos=gl.getAttribLocation(program,"position");
 gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
 const src=gl.getUniformLocation(program,"source"), view=gl.getUniformLocation(program,"lens");
 return {dispose,draw:(controls:Controls)=>{
  if(gl.isContextLost())return;
  const width=Math.min(960,canvas.clientWidth),height=Math.min(540,canvas.clientHeight);
  if(!width||!height)return;
  if(canvas.width!==width)canvas.width=width;if(canvas.height!==height)canvas.height=height;
  gl.viewport(0,0,width,height);
  gl.uniform1f(src,controls.light/100);
  gl.uniform3f(view,controls.lens.x/100,controls.lens.y/100,controls.lens.scale);
  gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 }};
}
export default function PavilionLight({light,lens}:Controls){
 const canvas=useRef<HTMLCanvasElement>(null);
 const renderer=useRef<ReturnType<typeof setup>>();
 const latest=useRef<Controls>({light,lens});
 useEffect(()=>{
  const el=canvas.current;if(!el)return;
  const init=()=>{renderer.current=setup(el);el.hidden=!renderer.current;renderer.current?.draw(latest.current);};
  const lost=(e:Event)=>{e.preventDefault();el.hidden=true;};
  const resize=new ResizeObserver(()=>renderer.current?.draw(latest.current));
  init();
  resize.observe(el);
  el.addEventListener("webglcontextlost",lost);el.addEventListener("webglcontextrestored",init);
  return ()=>{resize.disconnect();el.removeEventListener("webglcontextlost",lost);el.removeEventListener("webglcontextrestored",init);renderer.current?.dispose();renderer.current=undefined;};
 },[]);
 useEffect(()=>{latest.current={light,lens};renderer.current?.draw(latest.current);},[light,lens]);
 return <canvas className="pavilion__shader" ref={canvas} aria-hidden="true"/>;
}
