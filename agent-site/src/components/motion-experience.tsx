"use client";

import { useEffect, useRef, type ReactNode } from "react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Enhance native scroll; semantic content and static compositions remain the baseline. */
export function MotionExperience({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = Array.from(root.querySelectorAll<HTMLElement>("[data-motion-scene]"));
    let enabled = false;
    let frame = 0;
    let lastTime = 0;
    let progress = scenes.map(() => 0);
    let targets = [...progress];

    function measure() {
      targets = scenes.map(scene => {
        const rect = scene.getBoundingClientRect();
        const stage = scene.querySelector<HTMLElement>("[data-motion-stage]");
        return clamp(-rect.top / Math.max(1, scene.offsetHeight - (stage?.offsetHeight ?? innerHeight)));
      });
    }
    function draw(time: number) {
      frame = 0;
      if (!enabled || document.hidden) { lastTime = 0; return; }
      const dt = lastTime ? Math.min(time - lastTime, 64) : 16;
      const ease = 1 - Math.exp(-dt / 85);
      let moving = false;
      scenes.forEach((scene, i) => {
        const delta = targets[i] - progress[i];
        progress[i] = Math.abs(delta) < .0003 ? targets[i] : progress[i] + delta * ease;
        scene.style.setProperty("--p", progress[i].toFixed(5));
        if (Math.abs(delta) > .0003) moving = true;
      });
      lastTime = moving ? time : 0;
      if (moving) frame = requestAnimationFrame(draw);
    }
    function schedule() {
      if (!enabled || document.hidden) return;
      measure();
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function configure() {
      const rootStyle = getComputedStyle(root!);
      const heading = root!.querySelector("h1");
      const headingStyle = getComputedStyle(heading ?? root!);
      const largeText = parseFloat(getComputedStyle(document.documentElement).fontSize) > 20;
      const expandedSpacing = parseFloat(headingStyle.letterSpacing) >= parseFloat(headingStyle.fontSize) * .1
        || parseFloat(rootStyle.wordSpacing) >= parseFloat(rootStyle.fontSize) * .15;
      const readableLayout = largeText || expandedSpacing;
      enabled = !reduce.matches && innerHeight >= 600 && !readableLayout;
      root!.classList.toggle("motion-enabled", enabled);
      root!.classList.toggle("large-text", largeText);
      root!.classList.toggle("readable-layout", readableLayout);
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      measure();
      progress = [...targets];
      scenes.forEach((scene, i) => scene.style.setProperty("--p", (enabled ? progress[i] : .5).toFixed(5)));
      schedule();
    }
    const resize = new ResizeObserver(configure);
    resize.observe(document.documentElement);
    configure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", configure);
    document.addEventListener("visibilitychange", schedule);
    reduce.addEventListener("change", configure);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", configure);
      document.removeEventListener("visibilitychange", schedule);
      reduce.removeEventListener("change", configure);
      root.classList.remove("motion-enabled", "large-text", "readable-layout");
    };
  }, []);
  return <div ref={rootRef} className="agent-experience">{children}</div>;
}
