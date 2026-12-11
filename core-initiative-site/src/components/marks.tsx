import type { SVGProps } from "react";

export function SeedGeometry(props:SVGProps<SVGSVGElement>){
  return <svg viewBox="-150 -150 300 300" fill="none" aria-hidden="true" focusable="false" {...props}>
    <circle r="69"/>{Array.from({length:6},(_,i)=><circle key={i} cx={Math.cos(i*Math.PI/3-Math.PI/2)*69} cy={Math.sin(i*Math.PI/3-Math.PI/2)*69} r="69"/>)}
  </svg>;
}

export { CoreMark } from "@core-initiative/common/component/core-mark";

export function BrandGlyph({kind,...props}:{kind:number}&SVGProps<SVGSVGElement>){
  return <svg viewBox="-30 -30 60 60" fill="none" aria-hidden="true" focusable="false" {...props}>
    {kind===0?<><rect x="-17" y="-17" width="34" height="34" stroke="currentColor"/><path d="m-17-17 34 34m-34 0 34-34" stroke="currentColor" opacity=".45"/></>:kind===1?Array.from({length:6},(_,i)=><ellipse key={i} cx="0" cy="-10" rx="8" ry="14" transform={`rotate(${i*60})`} fill="currentColor" opacity=".7"/>):kind===2?<><ellipse rx="22" ry="9" stroke="currentColor"/><ellipse rx="22" ry="9" transform="rotate(60)" stroke="currentColor"/><ellipse rx="22" ry="9" transform="rotate(120)" stroke="currentColor"/></>:kind===3?<><path d="m-20-10 15-9v38l-15 9Zm25 0 15-9v38l-15 9Z" fill="currentColor"/><path d="M0-20v40" stroke="currentColor"/></>:kind===4?<><path d="M-23 0h46M-18 7h36M-11 13h22" stroke="currentColor"/><path d="M-16-5 0-21 16-5Z" fill="currentColor"/></>:<><path d="M0 25V-4" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/><ellipse cy="-12" rx="8" ry="11" stroke="currentColor" strokeWidth="3"/></>}
  </svg>;
}
