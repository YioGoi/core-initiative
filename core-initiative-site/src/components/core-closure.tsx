"use client";
import {useEffect,useRef} from "react";
import {useCoreMotion} from "./experience";
import {CoreMark} from "./marks";
export function CoreClosure(){
 const ref=useRef<HTMLDivElement>(null),depth=useRef<HTMLDivElement>(null),{paused}=useCoreMotion();
 useEffect(()=>{
  const root=ref.current,measure=depth.current;if(!root||!measure)return;
  const footer=root.closest("footer")!,reduce=matchMedia("(prefers-reduced-motion: reduce)");
  let enabled=false,seen=false,frame=0,last=0,elapsed=0,active=false,visible=false;
  function stop(){cancelAnimationFrame(frame);frame=0;last=0;}
  function reset(){stop();seen=false;active=false;elapsed=0;root!.style.removeProperty("--closure");root!.style.removeProperty("--well-height");root!.dataset.phase="idle";}
  function schedule(){if(enabled&&active&&visible&&!document.hidden&&!frame)frame=requestAnimationFrame(draw);}
  function sync(){const rect=footer.getBoundingClientRect();visible=rect.top<innerHeight&&rect.bottom>0;if(rect.top>=innerHeight&&seen)reset();if(!enabled)return;if(!seen&&visible&&document.documentElement.scrollHeight-innerHeight-scrollY<=3&&!document.hidden){seen=true;active=true;root!.dataset.phase="closing";}if(visible)schedule();else stop();}
  function draw(time:number){frame=0;const dt=last?Math.min(time-last,40):16;last=time;elapsed+=dt;const p=Math.min(1,elapsed/2400),shrink=Math.max(0,(p-.45)/.55),ease=shrink*shrink*(3-2*shrink);root!.style.setProperty("--closure",p.toFixed(5));root!.style.setProperty("--well-height",`${measure!.offsetHeight*(1-ease)}px`);if(p===1){active=false;root!.dataset.phase="closed";stop();}else schedule();}
  function configure(){const page=document.documentElement,heading=getComputedStyle(document.querySelector("h1")??page),body=getComputedStyle(document.body);enabled=!paused&&!reduce.matches&&innerHeight>=600&&parseFloat(getComputedStyle(page).fontSize)<=20&&!(parseFloat(heading.letterSpacing)>=parseFloat(heading.fontSize)*.1)&&!(parseFloat(body.wordSpacing)>=parseFloat(body.fontSize)*.15);if(!enabled)reset();sync();}
  function visibility(){if(document.hidden)stop();else configure();}
  const observer=new IntersectionObserver(sync);observer.observe(footer);const resize=new ResizeObserver(configure);resize.observe(measure);configure();window.addEventListener("scroll",sync,{passive:true});window.addEventListener("resize",configure);reduce.addEventListener("change",configure);document.addEventListener("visibilitychange",visibility);
  return()=>{reset();observer.disconnect();resize.disconnect();window.removeEventListener("scroll",sync);window.removeEventListener("resize",configure);reduce.removeEventListener("change",configure);document.removeEventListener("visibilitychange",visibility);};
 },[paused]);
 return <div className="core-well" ref={ref} data-phase="idle" aria-hidden="true"><div className="core-well-depth" ref={depth}/><div className="iris-light"/><CoreMark/>{Array.from({length:6},(_,i)=><i key={i} style={{rotate:`${i*60}deg`}}/>)}</div>;
}
