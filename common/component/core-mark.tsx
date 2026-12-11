import type { SVGProps } from "react";

/** A six-surface kernel growing out of the Seed of Life scaffold. */
export function CoreMark(props:SVGProps<SVGSVGElement>){
  return <svg viewBox="-40 -40 80 80" fill="none" aria-hidden="true" focusable="false" {...props} data-core-mark="kernel-v1">
    <g stroke="currentColor" strokeWidth=".65" opacity=".28"><circle className="core-mark-center" r="18" pathLength="1"/>{Array.from({length:6},(_,i)=><circle key={i} cx={Math.cos(i*Math.PI/3-Math.PI/2)*18} cy={Math.sin(i*Math.PI/3-Math.PI/2)*18} r="18" pathLength="1"/>)}</g>
    {Array.from({length:6},(_,i)=><g key={i} transform={`rotate(${i*60})`}><path d="M0-29C13-20 15-9 0 0-5-13-6-21 0-29Z" fill="currentColor" stroke="none" opacity={.45+i*.08}/><path d="M0-29 0 0 6-16Z" fill="currentColor" stroke="none" opacity=".45"/></g>)}
    <path d="m0-9 8 4v10l-8 4-8-4V-5Z" fill="currentColor" stroke="none"/><path d="m0-9 0 18M-8-5l16 10M8-5-8 5" stroke="#090c10" strokeWidth=".8"/>
  </svg>;
}

