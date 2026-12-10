import type { SVGProps } from "react";

export function SeedGeometry(props:SVGProps<SVGSVGElement>){
  return <svg viewBox="-150 -150 300 300" fill="none" aria-hidden="true" focusable="false" {...props}>
    <circle r="69"/>{Array.from({length:6},(_,i)=><circle key={i} cx={Math.cos(i*Math.PI/3-Math.PI/2)*69} cy={Math.sin(i*Math.PI/3-Math.PI/2)*69} r="69"/>)}
  </svg>;
}

/** A six-surface kernel growing out of the Seed of Life scaffold. */
export function CoreMark(props:SVGProps<SVGSVGElement>){
  return <svg viewBox="-40 -40 80 80" fill="none" aria-hidden="true" focusable="false" {...props}>
    <g stroke="currentColor" strokeWidth=".65" opacity=".28"><circle r="18"/>{Array.from({length:6},(_,i)=><circle key={i} cx={Math.cos(i*Math.PI/3-Math.PI/2)*18} cy={Math.sin(i*Math.PI/3-Math.PI/2)*18} r="18"/>)}</g>
    {Array.from({length:6},(_,i)=><g key={i} transform={`rotate(${i*60})`}><path d="M0-29C13-20 15-9 0 0-5-13-6-21 0-29Z" fill="currentColor" opacity={.45+i*.08}/><path d="M0-29 0 0 6-16Z" fill="currentColor" opacity=".45"/></g>)}
    <path d="m0-9 8 4v10l-8 4-8-4V-5Z" fill="currentColor"/><path d="m0-9 0 18M-8-5l16 10M8-5-8 5" stroke="#090c10" strokeWidth=".8"/>
  </svg>;
}

export function BrandGlyph({kind,...props}:{kind:number}&SVGProps<SVGSVGElement>){
  return <svg viewBox="-30 -30 60 60" fill="none" aria-hidden="true" focusable="false" {...props}>
    {kind===0?<><rect x="-17" y="-17" width="34" height="34" stroke="currentColor"/><path d="m-17-17 34 34m-34 0 34-34" stroke="currentColor" opacity=".45"/></>:kind===1?Array.from({length:6},(_,i)=><ellipse key={i} cx="0" cy="-10" rx="8" ry="14" transform={`rotate(${i*60})`} fill="currentColor" opacity=".7"/>):kind===2?<><ellipse rx="22" ry="9" stroke="currentColor"/><ellipse rx="22" ry="9" transform="rotate(60)" stroke="currentColor"/><ellipse rx="22" ry="9" transform="rotate(120)" stroke="currentColor"/></>:kind===3?<><path d="m-20-10 15-9v38l-15 9Zm25 0 15-9v38l-15 9Z" fill="currentColor"/><path d="M0-20v40" stroke="currentColor"/></>:kind===4?<><path d="M-23 0h46M-18 7h36M-11 13h22" stroke="currentColor"/><path d="M-16-5 0-21 16-5Z" fill="currentColor"/></>:<><path d="M0 25V-4" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/><ellipse cy="-12" rx="8" ry="11" stroke="currentColor" strokeWidth="3"/></>}
  </svg>;
}
