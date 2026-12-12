import { useEffect, useRef } from "react";
import {
 ACESFilmicToneMapping, AmbientLight, DirectionalLight, Group, PerspectiveCamera, PMREMGenerator, Scene,
 WebGLRenderer, type BufferGeometry, type Material, type Mesh, type Object3D,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

type Props={station:number;angle:number;layers:number;onState:(state:"loading"|"ready"|"unavailable")=>void;};
type Bench={scene:Scene;camera:PerspectiveCamera;renderer:WebGLRenderer;model:Group|null;};
const url=(stage:number)=>stage===2?"/concepts/aurea-movement.glb":"/concepts/aurea-meridian.glb";

function dispose(object:Object3D){
 const geometries=new Set<BufferGeometry>();
 const materials=new Set<Material>();
 object.traverse((node)=>{
  const mesh=node as Mesh;
  if(!mesh.isMesh)return;
  geometries.add(mesh.geometry);
  const list=Array.isArray(mesh.material)?mesh.material:[mesh.material];
  list.forEach(m=>materials.add(m));
 });
 geometries.forEach(x=>x.dispose()); materials.forEach(x=>x.dispose());
}

function frame(bench:Bench,station:number,angle:number,layers:number){
 const {camera,model,scene,renderer}=bench;
 const yaw=angle*Math.PI/180;
 const distance=station===0?8.6:station===1?6.1:6.2;
 camera.position.set(distance*.66*Math.sin(yaw),station===1?1.7:station===2?-2.9:.72,distance*Math.cos(yaw));
 camera.lookAt(station===1?.12:0,station===0?.42:0,.4);
 if(model){
  const dial=model.getObjectByName("Dial"), train=model.getObjectByName("MovementTrain");
  if(dial)dial.position.z=layers*.009;
  if(train)train.position.z=layers*.012;
 }
 renderer.render(scene,camera);
}

export default function AureaStage({station,angle,layers,onState}:Props){
 const surface=useRef<HTMLCanvasElement>(null);
 const live=useRef<Bench|null>(null);
 const latest=useRef({station,angle,layers});
 useEffect(()=>{latest.current={station,angle,layers};if(live.current)frame(live.current,station,angle,layers);},[station,angle,layers]);
 useEffect(()=>{
  const canvas=surface.current;
  if(!canvas)return;
  let renderer:WebGLRenderer;
  try{renderer=new WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:"low-power"});}catch{onState("unavailable");return;}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
  renderer.toneMapping=ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
  const scene=new Scene();
  const camera=new PerspectiveCamera(34,1,.1,40);
  const pmrem=new PMREMGenerator(renderer);
  const studio=new RoomEnvironment();
  const env=pmrem.fromScene(studio,.09,.1,30);
  studio.dispose();pmrem.dispose();scene.environment=env.texture;scene.environmentIntensity=.86;
  scene.add(new AmbientLight(0xbec9a7,.75));
  const rim=new DirectionalLight(0xffd3a1,2.25);rim.position.set(2,-3,4);scene.add(rim);
  const silver=new DirectionalLight(0xd1e2ff,1.45);silver.position.set(-4,3,6);scene.add(silver);
  const bench:Bench={scene,camera,renderer,model:null};live.current=bench;
  const render=()=>{
   const {width,height}=canvas.getBoundingClientRect();
   if(width<1||height<1)return;
   renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();
   const {station,angle,layers}=latest.current;frame(bench,station,angle,layers);
  };
  const observer=new ResizeObserver(render);observer.observe(canvas);render();
  const loss=(event:Event)=>{event.preventDefault();onState("unavailable");};
  canvas.addEventListener("webglcontextlost",loss);
  return ()=>{observer.disconnect();canvas.removeEventListener("webglcontextlost",loss);if(bench.model)dispose(bench.model);env.dispose();renderer.dispose();live.current=null;};
 },[onState]);
 const asset=url(station);
 useEffect(()=>{
  const bench=live.current;
  if(!bench)return;
  let active=true;
  onState("loading");
  new GLTFLoader().load(asset,(gltf)=>{
   if(!active){dispose(gltf.scene);return;}
   if(bench.model){bench.scene.remove(bench.model);dispose(bench.model);}
   bench.model=gltf.scene;bench.scene.add(gltf.scene);
   const {station,angle,layers}=latest.current;frame(bench,station,angle,layers);onState("ready");
  },undefined,()=>{if(active)onState("unavailable");});
  return ()=>{active=false;};
 },[asset,onState]);
 return <canvas ref={surface} className="ar3-canvas" aria-hidden="true"/>;
}
