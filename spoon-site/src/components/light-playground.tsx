"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { SpoonCopy } from "@/lib/content";

const worlds = [
  {paper:"#fff0d4",colours:["#fba876","#ee777f","#86b6e3","#ac91d3","#a6c59c"]},
  {paper:"#f2e7ee",colours:["#e78cae","#a4c88f","#eeb36c","#9b86c6","#688dca"]},
  {paper:"#e3ebf7",colours:["#83aee1","#8684cb","#df98b2","#e9bf73","#6ba69b"]},
];

export function LightPlayground({copy}:{copy:SpoonCopy["play"]}) {
  const [shape,setShape]=useState(0),[palette,setPalette]=useState(0),[light,setLight]=useState(54),[status,setStatus]=useState("");
  const drawing=useRef<SVGSVGElement>(null);
  const download=useRef<{url:string;timer:ReturnType<typeof setTimeout>}|null>(null);
  const id=`spoon-${useId().replace(/:/g,"")}`;
  const world=worlds[palette],turn=(light-50)*.5;
  useEffect(()=>()=>{if(download.current){clearTimeout(download.current.timer);URL.revokeObjectURL(download.current.url);}},[]);
  function save() {
    if(!drawing.current)return;
    if(download.current){clearTimeout(download.current.timer);URL.revokeObjectURL(download.current.url);}
    const source=new XMLSerializer().serializeToString(drawing.current);
    const url=URL.createObjectURL(new Blob([source],{type:"image/svg+xml;charset=utf-8"}));
    const link=document.createElement("a");link.href=url;link.download="spoon-light-study.svg";link.click();
    download.current={url,timer:setTimeout(()=>{URL.revokeObjectURL(url);download.current=null;},1000)};
    setStatus(copy.saved);
  }
  function reset(){setShape(0);setPalette(0);setLight(54);setStatus("");}
  return <div className="light-playground">
    <div className="play-art">
      <svg ref={drawing} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" role="img" aria-label={copy.imageLabel}>
        <defs>
          {world.colours.map((colour,i)=><linearGradient key={i} id={`${id}-colour-${i}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={colour}/><stop offset="1" stopColor={world.colours[(i+2)%5]}/></linearGradient>)}
          <radialGradient id={`${id}-sun`}><stop stopColor="#fffdf5" stopOpacity=".95"/><stop offset="1" stopColor={world.paper} stopOpacity="0"/></radialGradient>
          <filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="14" stdDeviation="8" floodColor="#3c4260" floodOpacity=".12"/></filter>
        </defs>
        <rect width="600" height="600" rx="25" fill={world.paper}/>
        <circle cx={120+light*3.5} cy="100" r="330" fill={`url(#${id}-sun)`}/>
        <g transform={`translate(300 305) rotate(${turn})`} filter={`url(#${id}-shadow)`}>
          {shape===0?Array.from({length:8},(_,i)=><ellipse key={i} cx="0" cy="-94" rx={44+light*.14} ry="112" transform={`rotate(${i*45})`} fill={`url(#${id}-colour-${i%5})`} opacity=".77"/>):shape===1?Array.from({length:6},(_,i)=><ellipse key={i} rx={135+i*10} ry={45+light*.6} transform={`rotate(${i*30})`} fill="none" stroke={`url(#${id}-colour-${i%5})`} strokeWidth="26" opacity=".78"/>):Array.from({length:7},(_,i)=><rect key={i} x="-83" y="-188" width="166" height="376" rx="48" transform={`rotate(${(i-3)*(8+light*.13)})`} fill={`url(#${id}-colour-${i%5})`} opacity=".73"/>)}
          {shape===0&&<circle r="36" fill={world.paper} opacity=".8"/>}
        </g>
      </svg>
      <span className="play-corner" aria-hidden="true">s.</span>
    </div>
    <div className="play-controls">
      <fieldset><legend>{copy.shapesLabel}</legend><div className="shape-options">{copy.shapes.map((name,i)=><button type="button" key={name} aria-pressed={shape===i} onClick={()=>{setShape(i);setStatus("");}}>{name}</button>)}</div></fieldset>
      <fieldset><legend>{copy.paletteLabel}</legend><div className="palette-options">{copy.palettes.map((name,i)=><button type="button" key={name} aria-label={name} aria-pressed={palette===i} onClick={()=>{setPalette(i);setStatus("");}}><span aria-hidden="true">{worlds[i].colours.slice(0,3).map(colour=><i key={colour} style={{background:colour}}/>)}</span><small>{name}</small></button>)}</div></fieldset>
      <div className="light-slider"><span><label htmlFor={`${id}-light`}>{copy.light}</label><output htmlFor={`${id}-light`} aria-live="off">{light}%</output></span><input id={`${id}-light`} type="range" min="0" max="100" value={light} aria-valuetext={`${light}%`} onChange={event=>{setLight(Number(event.target.value));setStatus("");}}/></div>
      <div className="play-actions"><button className="button" type="button" onClick={save}>{copy.save}</button><button className="plain-button" type="button" onClick={reset}>{copy.reset}</button></div>
      <p className="play-note">{copy.note}</p><p className="save-status" role="status">{status}</p>
    </div>
  </div>;
}
