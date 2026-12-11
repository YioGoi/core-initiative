import type { SVGProps } from "react";

export function SpoonMark(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 42 46" fill="none" aria-hidden="true" focusable="false" data-spoon-mark {...props}><g data-spoon-bowl><path d="M21 1C14.5 1 11 6.2 11 12c0 6 3.5 11 10 11s10-5 10-11C31 6.2 27.5 1 21 1Zm0 4c3.7 0 6 3.1 6 7s-2.3 7-6 7-6-3.1-6-7 2.3-7 6-7Z" fill="currentColor" fillRule="evenodd"/></g><path data-spoon-handle d="M21 42C21 35 21 28 21 22" stroke="currentColor" strokeWidth="6" strokeLinecap="round"/></svg>;
}
export { CoreMark as CoreMark } from "@core-initiative/common/component/core-mark";
export function Spark({className=""}:{className?:string}) {
  return <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true" focusable="false"><path d="M40 1c2 25 13 36 39 39-26 3-37 14-39 39C37 54 26 43 1 40 26 37 37 26 40 1Z" fill="currentColor"/></svg>;
}
