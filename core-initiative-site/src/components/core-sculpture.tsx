"use client";
import {useEffect,useRef} from "react";
import {CoreMark,SeedGeometry} from "@/components/marks";
import {createSculpture} from "@/graphics/sculpture-renderer";
export function CoreSculpture(){
 const ref=useRef<HTMLDivElement>(null),canvas=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const root=ref.current,element=canvas.current;if(!root||!element)return;
  const experience=root.closest(".core-experience");let renderer:ReturnType<typeof createSculpture>=null;
  let current={progress:0,x:0,y:0,enabled:true,visible:true};
  function paint(){if(renderer&&!document.hidden&&current.visible)renderer.draw(current.progress,current.x,current.y);}
  function initialize(){renderer?.dispose();renderer=createSculpture(element!);root!.classList.toggle("sculpture-ready",!!renderer);paint();}
  function frame(event:Event){current=(event as CustomEvent<typeof current>).detail;paint();}
  function lost(event:Event){event.preventDefault();root!.classList.remove("sculpture-ready");renderer?.dispose();renderer=null;}
  function visibility(){if(!document.hidden)paint();}
  experience?.addEventListener("core:frame",frame);element.addEventListener("webglcontextlost",lost);element.addEventListener("webglcontextrestored",initialize);document.addEventListener("visibilitychange",visibility);
  const resize=new ResizeObserver(paint);resize.observe(root);initialize();
  return()=>{resize.disconnect();renderer?.dispose();experience?.removeEventListener("core:frame",frame);element.removeEventListener("webglcontextlost",lost);element.removeEventListener("webglcontextrestored",initialize);document.removeEventListener("visibilitychange",visibility);};
 },[]);
 return <div ref={ref} className="core-sculpture" aria-hidden="true"><div className="sculpture-ground"/><SeedGeometry className="sculpture-scaffold"/><CoreMark className="sculpture-fallback"/><canvas ref={canvas}/><div className="sculpture-glow"/></div>;
}
