"use client";
import { useEffect, useRef } from "react";
import { TorusKnotGeometry, TorusGeometry, SphereGeometry, BoxGeometry, Vector3, Euler } from "three";

export default function Sculpture({index,paused}:{index:number,paused:boolean}){
 const ref=useRef<HTMLCanvasElement>(null);
 const rotation=useRef(new Euler(.32,-.36,-.32));
 useEffect(()=>{
 const canvas=ref.current!, ctx=canvas.getContext("2d")!;
 const geometry=[
 ()=>new TorusKnotGeometry(1,.34,440,84,2,3),
 ()=>new BoxGeometry(2,2,2,65,65,65),
 ()=>new SphereGeometry(1,210,136),
 ()=>new TorusKnotGeometry(1,.23,540,64,3,5),
 ()=>new TorusGeometry(1,.42,110,310)
 ][index]();
 geometry.center();geometry.computeBoundingSphere();
 const size=geometry.boundingSphere!.radius;
 const {position,normal}=geometry.attributes;
 const v=new Vector3(),n=new Vector3(),light=new Vector3(-.4,.8,.45).normalize();
 const palette=Array.from({length:64},(_,i)=>'rgb('+Math.min(255,35+i*6)+','+Math.round(12+i**1.32*.85)+','+Math.round(5+i**1.65*.18)+')');
 const angle=rotation.current;
 function draw(){
 ctx.clearRect(0,0,1200,1200);
 for(let i=0;i<position.count;i++){
 n.fromBufferAttribute(normal,i).applyEuler(angle);
 if(n.z<-.08)continue;
 v.fromBufferAttribute(position,i).applyEuler(angle).divideScalar(size);
 const scale=536/(1-v.z*.18);
 const shine=Math.max(0,n.dot(light));
 const level=Math.min(63,Math.floor(19+15*v.z+26*shine+10*(1-n.z)**4));
 ctx.fillStyle=palette[Math.max(0,level)];
 const d=2.4+level*.054;
 ctx.fillRect(600+v.x*scale,600-v.y*scale,d,d);
 }
 }
 let frame=0,last=0,drag=false;
 function animate(t:number){
 if(!drag && t-last>40){angle.y+=Math.min(60,t-last)*.00018;last=t;draw()}
 frame=requestAnimationFrame(animate);
 }
 canvas.onpointerdown=e=>{drag=true;canvas.setPointerCapture(e.pointerId)};
 canvas.onlostpointercapture=()=>{drag=false};
 canvas.onpointermove=e=>{if(drag){angle.y+=e.movementX*.009;angle.x+=e.movementY*.009;draw()}};
 draw();if(!paused)frame=requestAnimationFrame(animate);
 return ()=>{cancelAnimationFrame(frame);geometry.dispose()};
 },[index,paused]);
 return <canvas ref={ref} width="1200" height="1200" aria-label={["Trefoil knot","Cube","Sphere","Cinquefoil knot","Torus"][index]+" in copper points"}/>;
}
