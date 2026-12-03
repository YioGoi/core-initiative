import type { SVGProps } from "react";

export function AgentMark(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 40 44" fill="none" aria-hidden="true" focusable="false" {...props}><path d="M4 10 18 2v32L4 42V10Z" fill="currentColor" /><path d="m22 10 14-8v32l-14 8V10Z" fill="currentColor" /></svg>;
}

export function CoreMark(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" focusable="false" {...props}>{[[40,40],[40,24],[53.86,32],[53.86,48],[40,56],[26.14,48],[26.14,32]].map(([x,y],i) => <circle key={i} cx={x} cy={y} r="16" />)}</svg>;
}

export function Portal({ compact = false }: { compact?: boolean }) {
  return <div className={`portal${compact ? " portal-compact" : ""}`} aria-hidden="true">
    <div className="portal-halo" /><div className="portal-floor" />
    <div className="portal-volume"><div className="portal-rays"><i /><i /><i /><i /><i /></div>
      <div className="portal-leaf leaf-left"><span className="leaf-grain" /><i /></div>
      <div className="portal-leaf leaf-right"><span className="leaf-grain" /><i /></div>
      <div className="portal-shard shard-one" /><div className="portal-shard shard-two" /><div className="portal-shard shard-three" />
      <div className="portal-axis" />
    </div>
    <div className="portal-shadow" />
  </div>;
}
