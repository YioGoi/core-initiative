"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { ReflectionCopy } from "@/lib/content";

export function VisibilityStudy({ copy }: { copy: ReflectionCopy["study"] }) {
  const [view,setView] = useState(0);
  const panelId = useId();
  const firstButton = useRef<HTMLButtonElement>(null);
  function showSource() { setView(0); firstButton.current?.focus(); }
  return <div className="visibility-study">
    <div className="view-controls" role="group" aria-label={copy.choose}>{copy.views.map((label,i)=><button key={label} ref={i===0?firstButton:undefined} type="button" aria-pressed={i===view} aria-controls={panelId} onClick={()=>setView(i)}>{label}</button>)}</div>
    <div className="view-window" id={panelId} role="region" aria-label={copy.views[view]} aria-live="polite" aria-atomic="true">
      <div className="view-toolbar" aria-hidden="true"><span className="window-dots"><i/><i/><i/></span><span>luma.example</span><span className="window-line" /></div>
      {view===0 ? <div className="example-website"><div className="example-nav"><span className="luma-word">Luma</span><span>{copy.badge}</span></div><div className="example-body"><div><h3>{copy.siteLabel}</h3><p>{copy.siteText}</p><a href="#in-the-light" className="example-action">{copy.siteAction}</a></div><div className="example-lamp"><Image src="/images/luma-arc.webp" alt="" fill sizes="(max-width: 600px) 50vw, 240px" /></div></div></div>
      : view===1 ? <div className="example-search"><p className="example-address">luma.example / collectie</p><h3>{copy.searchTitle}</h3><p>{copy.searchText}</p><div className="example-sitelinks"><span>Atelier</span><span>Arc</span><span>Contact</span></div></div>
      : <div className="example-answer"><p className="answer-question">{copy.question}</p><div className="answer-body"><span className="answer-mark" aria-hidden="true">r.</span><div><p>{copy.answer}</p><button className="citation" type="button" onClick={showSource} aria-label={`${copy.citation} — ${copy.sourceLabel}`}>{copy.citation}</button></div></div></div>}
    </div>
    <p className="study-note">{copy.note}</p>
  </div>;
}
