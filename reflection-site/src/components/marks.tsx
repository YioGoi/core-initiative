import type { SVGProps } from "react";

export function ReflectionMark(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 52 38" fill="none" aria-hidden="true" focusable="false" {...props}><path d="M5 18C12 18 12 3 26 3S40 18 47 18M5 23c7 0 7 12 21 12s14-12 21-12" stroke="currentColor" strokeWidth="1.7" /><path d="M0 20.5h52" stroke="currentColor" strokeWidth="1.1" /></svg>;
}
export function CoreMark(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" focusable="false" {...props}>{[[40,40],[40,24],[53.86,32],[53.86,48],[40,56],[26.14,48],[26.14,32]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="16" />)}</svg>;
}
