"use client";
import {createContext,useContext,useEffect,useRef,useState,type ReactNode} from "react";
import type {CoreCopy} from "@/lib/content";
const MotionContext=createContext({paused:false,toggle:()=>{}});
export const useCoreMotion=()=>useContext(MotionContext);
const clamp=(n:number)=>Math.max(0,Math.min(1,n));
export function Experience({children}:{children:ReactNode}){
 const ref=useRef<HTMLDivElement>(null),[paused,setPaused]=useState(false);
 useEffect(()=>{
  const root=ref.current;if(!root)return;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)"),scenes=Array.from(root.querySelectorAll<HTMLElement>("[data-core-scene]"));
  let enabled=false,frame=0,last=0,positions=scenes.map(()=>0),targets=[...positions],pointer=[0,0],targetPointer=[0,0];
  function emit(){const hero=scenes[0]?.getBoundingClientRect();root!.dispatchEvent(new CustomEvent("core:frame",{detail:{progress:positions[0]??0,x:pointer[0],y:pointer[1],enabled,visible:!!hero&&hero.bottom>0&&hero.top<innerHeight}}));}
  function measure(){targets=scenes.map(scene=>clamp(-scene.getBoundingClientRect().top/Math.max(1,scene.offsetHeight-(scene.querySelector<HTMLElement>("[data-core-stage]")?.offsetHeight??innerHeight))));}
  function draw(time:number){
   frame=0;if(!enabled||document.hidden){last=0;return;}
   const dt=last?Math.min(time-last,64):16,ease=1-Math.exp(-dt/115);let moving=false;
   scenes.forEach((scene,i)=>{const delta=targets[i]-positions[i];positions[i]=Math.abs(delta)<.0002?targets[i]:positions[i]+delta*ease;scene.style.setProperty("--p",positions[i].toFixed(5));if(Math.abs(delta)>=.0002)moving=true;});
   pointer=pointer.map((n,i)=>{const delta=targetPointer[i]-n;if(Math.abs(delta)>.001)moving=true;return Math.abs(delta)<.001?targetPointer[i]:n+delta*ease;});
   emit();last=moving?time:0;if(moving)frame=requestAnimationFrame(draw);
  }
  function schedule(){if(!enabled||document.hidden)return;measure();if(!frame)frame=requestAnimationFrame(draw);}
  function configure(){
   const heading=getComputedStyle(root!.querySelector("h1")??root!),body=getComputedStyle(root!);
   const readable=parseFloat(getComputedStyle(document.documentElement).fontSize)>20||parseFloat(heading.letterSpacing)>=parseFloat(heading.fontSize)*.1||parseFloat(body.wordSpacing)>=parseFloat(body.fontSize)*.15;
   enabled=!paused&&!reduce.matches&&innerHeight>=600&&!readable;root!.classList.toggle("motion-enabled",enabled);root!.classList.toggle("readable-layout",readable);
   cancelAnimationFrame(frame);frame=0;last=0;measure();positions=enabled?[...targets]:scenes.map(()=>0);pointer=[0,0];targetPointer=[0,0];
   scenes.forEach((scene,i)=>scene.style.setProperty("--p",positions[i].toFixed(5)));emit();schedule();
  }
  function move(event:PointerEvent){if(event.pointerType!=="mouse"||!enabled)return;const rect=scenes[0]?.getBoundingClientRect();if(!rect||rect.bottom<0)return;targetPointer=[(event.clientX/innerWidth-.5)*2,(event.clientY/innerHeight-.5)*2];schedule();}
  function visibility(){if(document.hidden){cancelAnimationFrame(frame);frame=0;last=0;}else configure();}
  const resize=new ResizeObserver(configure);resize.observe(document.documentElement);configure();
  if(location.hash){try{document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({behavior:"instant"});}catch{/* Ignore malformed fragments. */}schedule();}
  window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",configure);root.addEventListener("pointermove",move,{passive:true});document.addEventListener("visibilitychange",visibility);reduce.addEventListener("change",configure);
  return()=>{cancelAnimationFrame(frame);resize.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",configure);root.removeEventListener("pointermove",move);document.removeEventListener("visibilitychange",visibility);reduce.removeEventListener("change",configure);root.classList.remove("motion-enabled","readable-layout");};
 },[paused]);
 return <MotionContext.Provider value={{paused,toggle:()=>setPaused(value=>!value)}}><div ref={ref} className="core-experience">{children}</div></MotionContext.Provider>;
}
export function MotionControl({copy}:{copy:CoreCopy["motion"]}){
 const {paused,toggle}=useCoreMotion();
 return <button type="button" className="motion-control" onClick={toggle} aria-pressed={paused} aria-label={paused?copy.resume:copy.pause} title={paused?copy.resume:copy.pause}>
  <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">{paused?<path d="m7 4 9 6-9 6Z" fill="currentColor"/>:<><path d="M7 5v10M13 5v10" stroke="currentColor" strokeWidth="1.5"/></>}</svg>
 </button>;
}
