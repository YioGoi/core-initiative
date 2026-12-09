"use client";

import { useEffect, useRef, type ReactNode } from "react";
const clamp=(n:number)=>Math.max(0,Math.min(1,n));

export function MotionExperience({children}:{children:ReactNode}){
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const root=ref.current;if(!root)return;
    const reduce=matchMedia("(prefers-reduced-motion: reduce)");
    const scenes=Array.from(root.querySelectorAll<HTMLElement>("[data-motion-scene]"));
    const marks=Array.from(root.querySelectorAll<SVGSVGElement>("[data-spoon-mark]")).map(svg=>({
      svg,bowl:svg.querySelector<SVGGElement>("[data-spoon-bowl]"),handle:svg.querySelector<SVGPathElement>("[data-spoon-handle]"),header:!!svg.closest(".brand"),
    }));
    let enabled=false,frame=0,last=0,positions=scenes.map(()=>.35),targets=[...positions];
    let bends=marks.map(()=>0),bendTargets=[...bends];
    function paintMark(index:number,bend:number){
      const mark=marks[index],x=bend*6,y=bend*1.5;
      mark.bowl?.setAttribute("transform",`translate(${x.toFixed(3)} ${y.toFixed(3)}) rotate(${(-bend*24).toFixed(3)} 21 22)`);
      mark.handle?.setAttribute("d",`M21 42C21 35 ${(21+x*.18).toFixed(3)} 28 ${(21+x).toFixed(3)} ${(22+y).toFixed(3)}`);
      mark.svg.dataset.bend=bend.toFixed(4);
    }
    function measure(){
      targets=scenes.map(scene=>{const stage=scene.querySelector<HTMLElement>("[data-motion-stage]");return clamp(-scene.getBoundingClientRect().top/Math.max(1,scene.offsetHeight-(stage?.offsetHeight??innerHeight)));});
      // Bend the header mark while it is still visible; later marks follow their viewport entry.
      bendTargets=marks.map(mark=>{
        if(!enabled)return 0;
        const p=mark.header?clamp(scrollY/80):clamp((innerHeight-mark.svg.getBoundingClientRect().top)/(innerHeight*.65));
        return Math.sin(p*Math.PI);
      });
    }
    function draw(time:number){
      frame=0;if(!enabled||document.hidden){last=0;return;}
      const dt=last?Math.min(time-last,64):16,ease=1-Math.exp(-dt/105);let moving=false;
      scenes.forEach((scene,i)=>{const delta=targets[i]-positions[i];positions[i]=Math.abs(delta)<.0003?targets[i]:positions[i]+delta*ease;scene.style.setProperty("--p",positions[i].toFixed(5));if(Math.abs(delta)>=.0003)moving=true;});
      marks.forEach((_,i)=>{const delta=bendTargets[i]-bends[i];bends[i]=Math.abs(delta)<.0003?bendTargets[i]:bends[i]+delta*ease;paintMark(i,bends[i]);if(Math.abs(delta)>=.0003)moving=true;});
      last=moving?time:0;if(moving)frame=requestAnimationFrame(draw);
    }
    function schedule(){if(!enabled||document.hidden)return;measure();if(!frame)frame=requestAnimationFrame(draw);}
    function configure(){
      const heading=getComputedStyle(root!.querySelector("h1")??root!),body=getComputedStyle(root!);
      const readable=parseFloat(getComputedStyle(document.documentElement).fontSize)>20||parseFloat(heading.letterSpacing)>=parseFloat(heading.fontSize)*.1||parseFloat(body.wordSpacing)>=parseFloat(body.fontSize)*.15;
      enabled=!reduce.matches&&innerHeight>=600&&!readable;
      root!.classList.toggle("motion-enabled",enabled);root!.classList.toggle("readable-layout",readable);
      cancelAnimationFrame(frame);frame=0;last=0;measure();positions=enabled?[...targets]:scenes.map(()=>.35);
      bends=enabled?[...bendTargets]:marks.map(()=>0);
      scenes.forEach((scene,i)=>scene.style.setProperty("--p",positions[i].toFixed(5)));marks.forEach((_,i)=>paintMark(i,bends[i]));schedule();
    }
    function visibility(){if(document.hidden){cancelAnimationFrame(frame);frame=0;last=0;}else configure();}
    const resize=new ResizeObserver(configure);resize.observe(document.documentElement);configure();
    if(location.hash){try{document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({behavior:"instant"});}catch{/* Malformed fragments do not prevent interaction. */}schedule();}
    window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",configure);document.addEventListener("visibilitychange",visibility);reduce.addEventListener("change",configure);
    return()=>{cancelAnimationFrame(frame);resize.disconnect();window.removeEventListener("scroll",schedule);window.removeEventListener("resize",configure);document.removeEventListener("visibilitychange",visibility);reduce.removeEventListener("change",configure);root.classList.remove("motion-enabled","readable-layout");marks.forEach((_,i)=>paintMark(i,0));};
  },[]);
  return <div className="spoon-experience" ref={ref}>{children}</div>;
}
