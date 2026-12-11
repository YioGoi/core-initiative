export function SquareMark({ className = "" }: { className?: string }) {
  return <span className={`square-mark ${className}`} aria-hidden="true"><span /></span>;
}

export { CoreMark as Seed } from "@core-initiative/common/component/core-mark";
