"use client";
import {useEffect,useRef} from "react";

export function SunsetFooter(){
  const ref=useRef<HTMLDivElement>(null),depthRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const root=ref.current,depth=depthRef.current;if(!root||!depth)return;
    const footer=root.closest("footer")!,page=document.documentElement,reduce=matchMedia("(prefers-reduced-motion: reduce)");
    let enabled=false,seen=false,frame=0,last=0,elapsed=0,active=false,visible=false;
    function stop(){cancelAnimationFrame(frame);frame=0;last=0;}
    function reset(){stop();seen=false;active=false;elapsed=0;root!.style.removeProperty("--sunset");root!.style.removeProperty("--sunset-height");root!.dataset.phase="idle";}
    function schedule(){if(enabled&&active&&visible&&!document.hidden&&!frame)frame=requestAnimationFrame(draw);}
    function sync(){const rect=footer.getBoundingClientRect();visible=rect.top<innerHeight&&rect.bottom>0;if(rect.top>=innerHeight&&seen)reset();if(!enabled)return;
      if(!seen&&visible&&page.scrollHeight-innerHeight-scrollY<=3&&!document.hidden){seen=true;active=true;elapsed=0;root!.dataset.phase="setting";}
      if(visible)schedule();else stop();
    }
    function draw(time:number){frame=0;if(!enabled||!visible||document.hidden){last=0;return;}const dt=last?Math.min(time-last,40):16;last=time;elapsed+=dt;
      const p=Math.min(1,elapsed/1500),close=Math.max(0,Math.min(1,(elapsed-1200)/1000)),ease=close*close*(3-2*close);
      root!.style.setProperty("--sunset",p.toFixed(5));root!.style.setProperty("--sunset-height",`${depth!.offsetHeight*(1-ease)}px`);
      if(close===1){active=false;root!.dataset.phase="closed";stop();}else schedule();
    }
    function configure(){const heading=getComputedStyle(document.querySelector("h1")??page),body=getComputedStyle(document.body);enabled=!reduce.matches&&innerHeight>=600&&parseFloat(getComputedStyle(page).fontSize)<=20&&!(parseFloat(heading.letterSpacing)>=parseFloat(heading.fontSize)*.1)&&!(parseFloat(body.wordSpacing)>=parseFloat(body.fontSize)*.15);if(!enabled)reset();sync();}
    function visibility(){if(document.hidden)stop();else configure();}
    const observer=new IntersectionObserver(sync);observer.observe(footer);const resize=new ResizeObserver(configure);resize.observe(depth);configure();
    window.addEventListener("scroll",sync,{passive:true});window.addEventListener("resize",configure);document.addEventListener("visibilitychange",visibility);reduce.addEventListener("change",configure);
    return()=>{reset();observer.disconnect();resize.disconnect();window.removeEventListener("scroll",sync);window.removeEventListener("resize",configure);document.removeEventListener("visibilitychange",visibility);reduce.removeEventListener("change",configure);};
  },[]);
  return <div className="sunset-well" ref={ref} aria-hidden="true" data-phase="idle"><div className="sunset-depth" ref={depthRef}/><div className="sunset-sun"><i/><i/><i/><i/><i/><i/></div><div className="sunset-hill hill-one"/><div className="sunset-hill hill-two"/></div>;
}
