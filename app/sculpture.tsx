"use client";
import {useRef,useState,type ReactNode} from "react";
import {resumeProfile,socials} from "@/data/portfolio";
import {GraduationCap, Mail, Send, CodeXml, Server, Braces} from "lucide-react";

function Block({x,y,z,w,h,d,color,children}:{x:number,y:number,z:number,w:number,h:number,d:number,color:string,children?:ReactNode}){
 return <div className="block" style={{width:w,height:h,transform:`translate3d(${x}px,${y}px,${z}px)`,color}}>
 <div className="face">{children}</div>
 <div style={{width:d,height:h,transform:"rotateY(90deg)",filter:"brightness(.6)"}}/>
 <div style={{width:d,height:h,left:w,transform:"rotateY(90deg)",filter:"brightness(.65)"}}/>
 <div style={{width:w,height:d,transform:"rotateX(-90deg)",filter:"brightness(1.15)"}}/>
 <div style={{width:w,height:d,top:h,transform:"rotateX(-90deg)",filter:"brightness(.45)"}}/>
 </div>
}

const ivory="#e8dac0",orange="#ff7335",dark="#847e73";
const layers=[
 ["React","Clicking a button starts a request."],
 ["Node.js + Express","A route handles the request."],
 ["JSON","The browser reads the response and updates the page."]
];
export default function Sculpture({index,paused}:{index:number,paused:boolean}){
 
 const [step,select]=useState(0);
 const [angle,turn]=useState(0);
 const [zoom,resize]=useState(1);
 const observer=useRef<ResizeObserver|null>(null);
 return <div className="scene" ref={node=>{
 observer.current?.disconnect();
 if(node){observer.current=new ResizeObserver(([entry])=>resize(entry.contentRect.width/600));observer.current.observe(node)}
 }} onPointerDown={e=>{if(!(e.target as Element).closest("button,a")) e.currentTarget.setPointerCapture(e.pointerId)}}
 onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId)) turn(a=>Math.max(-32,Math.min(51,a+e.movementX*.45)))}}>
 <div className="rig" style={{transform:`scale(${zoom}) rotateX(-15deg) rotateY(${angle-16}deg)`}}>
 <div className="float" style={{animationPlayState:paused?"paused":"running"}} key={index}>
 {index<2&&<>
 <Block x={122} y={60} z={42} w={350} h={290} d={130} color={ivory}>
 <div className="bezel"><div className="crt">
 {index===0?<><b>&lt;ND/&gt;</b><span>nikhil@cu $ npm run dev ▋</span></>:<a href="/chat/">$ ask nikhil<br/><br/>› Show me your skills<br/><br/>React · Java · Python<br/><br/>Open chat ↗</a>}
 </div></div>
 <div className="hardware">ND / 01 <i/> <strong>●</strong></div>
 </Block>
 <Block x={151} y={350} z={22} w={290} h={28} d={105} color="#b1a690"/>
 <Block x={114} y={365} z={203} w={370} h={19} d={125} color={ivory}/>
 {Array.from({length:4},(_,r)=>Array.from({length:13},(_,k)=>r===3&&k>2&&k<10?null:<Block key={k} x={124+k*27} y={353} z={111+r*27} w={r===3&&k===2?238:23} h={12} d={22} color={k===12||(!r&&!k)?orange:r===3?dark:"#c4b8a4"}/>))}
 {Array.from({length:3},(_,j)=><Block key={j} x={480} y={345-j*32} z={32} w={93} h={31} d={122} color={[dark,orange,ivory][j]}><div className="book">{["NODE","REACT","JAVA"][j]}</div></Block>)}
 </>}
 {index===2&&layers.map(([title],j)=>{
 const Icon=[CodeXml,Server,Braces][j];
 return <Block key={title} x={112} y={56+139*j} z={step===j?70:0} w={380} h={88} d={87} color={step===j?orange:ivory}><button className="layer" onClick={()=>select(j)} aria-pressed={step===j}><Icon size={38}/>{title}</button></Block>
 })}
 {index===3&&resumeProfile.education.map((e,j)=><Block key={e.period} x={75+30*j} y={65+j*112} z={40+j*22} w={393} h={99} d={102} color={[orange,ivory,"#b5a58d"][j]}><div className="layer"><GraduationCap size={36}/><div>{e.degree}<br/>{e.period}</div></div></Block>)}
 {index===4&&<>
 <Block x={102} y={100} z={0} w={400} h={263} d={25} color={ivory}><a href={socials[2].href} className="letter"><Mail size={55}/>To Nikhil Dhiman<br/>Full-stack developer<Send size={46}/></a></Block>
 <Block x={100} y={289} z={42} w={406} h={109} d={45} color={orange}><a className="layer" href={socials[2].href}>Write an email ↗</a></Block>
 </>}
 </div></div>
 {index===2&&<button className="explain" onClick={()=>select((step+1)%3)}>{step+1}/3 · {layers[step][1]} →</button>}
 </div>
}
