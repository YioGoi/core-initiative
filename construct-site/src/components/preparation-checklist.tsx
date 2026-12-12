"use client";

import { useEffect, useState } from "react";
import type { PreparationGuideCopy } from "@/lib/preparation-guide-content";
import styles from "./preparation-checklist.module.css";

export function PreparationChecklist({ copy }: { copy: PreparationGuideCopy["checklist"] }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const progress = copy.progress.replace("{done}", String(selected.length)).replace("{total}", String(copy.items.length));

  return <section className={styles.checklist} id="checklist" aria-labelledby="checklist-title">
    <h2 id="checklist-title">{copy.title}</h2>
    <p className={styles.intro}>{copy.intro}</p>
    <fieldset>
      <legend className="sr-only">{copy.title}</legend>
      {copy.items.map(item => <label key={item.id}>
        <input type="checkbox" checked={selected.includes(item.id)} onChange={event => {
          const checked = event.currentTarget.checked;
          setSelected(values => checked ? [...values, item.id] : values.filter(id => id !== item.id));
        }} />
        <span><strong>{item.title}</strong><span>{item.text}</span></span>
      </label>)}
    </fieldset>
    <div className={styles.status}>
      {ready && <><output aria-live="polite" aria-atomic="true">{progress}</output><button type="button" className="text-button" onClick={() => setSelected([])} disabled={selected.length === 0}>{copy.reset}</button></>}
    </div>
  </section>;
}
