"use client";

import { useId, useState } from "react";
import type { AgentCopy } from "@/lib/content";
import { AgentMark } from "./marks";

export function WorkflowStudy({ copy }: { copy: AgentCopy["flow"] }) {
  const [selected, setSelected] = useState(0);
  const panelId = useId();
  const mode = copy.modes[selected];
  return <div className="workflow-study">
    <div className="workflow-controls" role="group" aria-label={copy.choose}>
      {copy.modes.map((item, index) => <button key={item.name} type="button" aria-pressed={selected === index} aria-controls={panelId} onClick={() => setSelected(index)}>{item.name}</button>)}
    </div>
    <div className="workflow-canvas" id={panelId}>
      <div className="workflow-grid" aria-hidden="true" />
      <div className="workflow-input"><span className="label">{copy.input}</span><p>{mode.prompt}</p><AgentMark /></div>
      <div className="context-stack"><span className="label">{copy.context}</span>{mode.sources.map((source, i) => <span className={`context-strip context-${i}`} key={i}>{source}</span>)}</div>
      <div className="workflow-junction" aria-hidden="true"><span /><span /><span /></div>
      <svg className="workflow-routes" viewBox="0 0 1000 300" preserveAspectRatio="none" fill="none" aria-hidden="true"><path className="route-track" d="M500 0V30Q500 65 450 65H205Q150 65 150 100V225Q150 260 205 260H450Q500 260 500 300M500 0V300M500 0V30Q500 65 550 65H795Q850 65 850 100V225Q850 260 795 260H550Q500 260 500 300" /><path className="route-signal" d="M500 0V30Q500 65 450 65H205Q150 65 150 100V225Q150 260 205 260H450Q500 260 500 300M500 0V300M500 0V30Q500 65 550 65H795Q850 65 850 100V225Q850 260 795 260H550Q500 260 500 300" /></svg>
      <ol className="agent-roles">{mode.roles.map((role, i) => <li className={`agent-role role-${i}`} key={i}><div className="role-symbol" aria-hidden="true"><i /><i /><i /></div><h3>{role}</h3><span className="role-thread" aria-hidden="true" /></li>)}</ol>
      <div className="workflow-output" aria-live="polite" aria-atomic="true"><span className="label">{copy.output}</span><h3>{mode.result}</h3><p>{mode.detail}</p><span className="review-gate"><i aria-hidden="true" />{copy.gate}</span></div>
    </div>
    <div className="workflow-foot"><ol className="phase-key">{copy.phase.map((phase,i) => <li className={`phase-${i}`} key={phase}><span aria-hidden="true" />{phase}</li>)}</ol><p className="study-note">{copy.simulation}</p></div>
  </div>;
}
