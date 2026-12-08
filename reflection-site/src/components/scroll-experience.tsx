"use client";

import { useEffect, useRef, type ReactNode } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function ScrollExperience({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = Array.from(root.querySelectorAll<HTMLElement>("[data-scroll-scene]"));
    let enabled = false;
    let frame = 0;
    let previousTime = 0;
    let positions = scenes.map(() => .45);
    let targets = [...positions];

    function measure() {
      targets = scenes.map(scene => {
        const stage = scene.querySelector<HTMLElement>("[data-scroll-stage]");
        const rect = scene.getBoundingClientRect();
        return clamp(-rect.top / Math.max(1, scene.offsetHeight - (stage?.offsetHeight ?? innerHeight)));
      });
    }
    function draw(time: number) {
      frame = 0;
      if (!enabled || document.hidden) { previousTime = 0; return; }
      const dt = previousTime ? Math.min(time - previousTime, 64) : 16;
      const ease = 1 - Math.exp(-dt / 100);
      let moving = false;
      scenes.forEach((scene,i) => {
        const delta = targets[i] - positions[i];
        positions[i] = Math.abs(delta) < .0003 ? targets[i] : positions[i] + delta * ease;
        scene.style.setProperty("--p", positions[i].toFixed(5));
        if (Math.abs(delta) >= .0003) moving = true;
      });
      previousTime = moving ? time : 0;
      if (moving) frame = requestAnimationFrame(draw);
    }
    function schedule() {
      if (!enabled || document.hidden) return;
      measure();
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function configure() {
      const heading = root!.querySelector("h1");
      const headingStyle = getComputedStyle(heading ?? root!);
      const rootStyle = getComputedStyle(root!);
      const readable = parseFloat(getComputedStyle(document.documentElement).fontSize) > 20
        || parseFloat(headingStyle.letterSpacing) >= parseFloat(headingStyle.fontSize) * .1
        || parseFloat(rootStyle.wordSpacing) >= parseFloat(rootStyle.fontSize) * .15;
      enabled = !reduced.matches && innerHeight >= 600 && !readable;
      root!.classList.toggle("motion-enabled", enabled);
      root!.classList.toggle("readable-layout", readable);
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      measure();
      positions = enabled ? [...targets] : scenes.map(() => .45);
      scenes.forEach((scene,i) => scene.style.setProperty("--p", positions[i].toFixed(5)));
      schedule();
    }
    const resize = new ResizeObserver(configure);
    resize.observe(document.documentElement);
    configure();
    // Sticky enhancement changes document height; preserve an incoming fragment target.
    if (window.location.hash) {
      try {
        document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView({ behavior:"instant", block:"start" });
      } catch { /* A malformed fragment must not prevent page interaction. */ }
      schedule();
    }
    window.addEventListener("scroll", schedule, { passive:true });
    window.addEventListener("resize", configure);
    document.addEventListener("visibilitychange", schedule);
    reduced.addEventListener("change", configure);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", configure);
      document.removeEventListener("visibilitychange", schedule);
      reduced.removeEventListener("change", configure);
      root.classList.remove("motion-enabled", "readable-layout");
    };
  }, []);
  return <div ref={rootRef} className="reflection-experience">{children}</div>;
}
