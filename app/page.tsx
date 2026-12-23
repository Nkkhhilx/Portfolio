"use client";
import {useState,useEffect} from "react";
import {ArrowUpRight,ArrowRight,ArrowLeft,Pause,Play,MoveHorizontal} from "lucide-react";
import {resumeProfile as cv,socials} from "@/data/portfolio";
import Sculpture from "./sculpture";
import "./cv.css";

const sections=["Profile","Projects","Skills","Education","Contact"];
export default function Home(){
 const [i,set]=useState(0),[paused,pause]=useState(true);
 useEffect(()=>{
 const key=(e:KeyboardEvent)=>{
 if(e.key==="ArrowRight"||e.key==="ArrowLeft")set(x=>(x+(e.key==="ArrowRight"?1:4))%5)
 };
 const start=requestAnimationFrame(()=>pause(matchMedia("(prefers-reduced-motion: reduce)").matches));
 window.addEventListener("keydown",key);
 return ()=>{cancelAnimationFrame(start);window.removeEventListener("keydown",key)};
 },[]);
 return <main className="cv">
 <header><button className="logo" onClick={()=>set(0)} aria-label="Profile">ND<span>.</span></button>
 <nav>{sections.slice(0,4).map((s,j)=><button key={s} aria-pressed={i===j} onClick={()=>set(j)}>{s}</button>)}</nav>
 <button className="pill" onClick={()=>set(4)}>Contact <ArrowUpRight size={17}/></button></header>
 <section>
 <figure><Sculpture index={i} paused={paused}/><figcaption><MoveHorizontal size={18}/> Drag to rotate <button aria-label={paused?"Play rotation":"Pause rotation"} onClick={()=>pause(!paused)}>{paused?<Play size={14}/>:<Pause size={14}/>}</button></figcaption></figure>
 <article key={i} aria-live="polite">
 {[
 <div key="profile"><small>Full-stack developer</small><h1>Nikhil <br/>Dhiman<span>.</span></h1><p>I study engineering at Chandigarh University. I build React interfaces and the Node.js and Express APIs behind them.</p><button className="cta" onClick={()=>set(1)}>View projects <ArrowRight size={19}/></button></div>,
 <div key="projects"><small>Selected work / 2026</small><h2>Portfolio</h2><p>Two ways to explore my CV. I built this site with Next.js and React. Explore my résumé in 3D or ask the chat about my skills and studies.</p><a className="cta" href="/chat/">Try the chat <ArrowUpRight/></a><a className="row" href={socials[0].href+"/Portfolio"}>Source on GitHub<ArrowUpRight size={18} style={{display:"inline"}}/></a></div>,
 <div key="skills"><small>Technical skills</small><h2>Toolkit</h2><p>Tap a layer to follow a web request.</p>{[["Frontend","React, JavaScript, HTML, CSS"],["Backend","Node.js, Express, REST APIs, JSON"],["Languages","Python, Java"],["Tools","Git, GitHub, VS Code, Kali Linux"]].map(([a,b])=><div className="row" key={a}>{a}<p>{b}</p></div>)}</div>,
 <div key="school"><small>Education</small><h2>Studies</h2>{cv.education.map(e=><div key={e.period} className="row">{e.degree}<p>{e.school} · {e.period}</p></div>)}<details><summary>Certifications</summary>{cv.certifications.map(s=><p key={s}>{s}</p>)}</details></div>,
 <div key="contact"><small>Contact</small><h2>Get in touch<span>.</span></h2><p>I’m open to remote full-stack roles.</p>{socials.map(s=><a className="row" key={s.label} href={s.href}>{s.label==="Email"?s.href.slice(7):s.label}<ArrowUpRight size={18} style={{display:"inline"}}/></a>)}</div>
 ][i]}</article>
 </section>
 <footer><b>0{i+1} <em>/ 05</em></b><div className="track">{sections.map((s,j)=><button key={s} aria-label={"Show "+s} aria-pressed={j===i} onClick={()=>set(j)}/>)}</div>{sections[i]}
 <button className="circle" aria-label="Previous" onClick={()=>set((i+4)%5)}><ArrowLeft/></button><button className="circle" aria-label="Next" onClick={()=>set((i+1)%5)}><ArrowRight/></button></footer>
 </main>
}
