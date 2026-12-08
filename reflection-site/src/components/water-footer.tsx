"use client";

import { useEffect, useId, useRef } from "react";

type Phase = "still" | "reflecting" | "settling" | "closing" | "closed";
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => n * n * (3 - 2 * n);

export function WaterFooter() {
  const rootRef = useRef<HTMLDivElement>(null);
  const depthRef = useRef<HTMLDivElement>(null);
  const displacementRef = useRef<SVGFEDisplacementMapElement>(null);
  const offsetRef = useRef<SVGFEOffsetElement>(null);
  const contoursRef = useRef<SVGSVGElement>(null);
  const filterId = `reflection-water-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    const root = rootRef.current, depth = depthRef.current;
    const displacement = displacementRef.current, offset = offsetRef.current;
    const contours = contoursRef.current;
    if (!root || !depth || !displacement || !offset || !contours) return;
    const paths = Array.from(contours.querySelectorAll("path"));
    const page = document.documentElement;
    const footer = root.closest("footer")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let enabled = false, visible = false, bottomSeen = false;
    let frame = 0, previous = 0, introTime = 0, cycleTime = 0, waterTime = 0;
    let waterHeight = 0, cycles = 0;
    let phase: Phase = "still";

    function setPhase(next: Phase) {
      phase = next;
      root!.dataset.waterPhase = next;
    }
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
    }
    function schedule() {
      if (!frame && enabled && visible && !document.hidden && phase !== "closed") {
        frame = requestAnimationFrame(draw);
      }
    }
    function reset() {
      stop();
      bottomSeen = false;
      introTime = cycleTime = waterTime = 0;
      setPhase("still");
      root!.style.removeProperty("--water-height");
      root!.style.removeProperty("--water-drain");
      root!.style.removeProperty("--water-energy");
      displacement!.setAttribute("scale", "0");
      offset!.setAttribute("dx", "0");
      offset!.setAttribute("dy", "0");
    }
    function syncScroll() {
      const rect = footer.getBoundingClientRect();
      visible = rect.top < innerHeight && rect.bottom > 0;
      const remaining = Math.max(0, page.scrollHeight - innerHeight - scrollY);
      // Rearm only after leaving the footer. Its own shrinking height cannot retrigger it.
      if (rect.top >= innerHeight && bottomSeen) reset();
      if (!enabled || document.hidden) { stop(); return; }
      if (remaining > 28 && bottomSeen && phase !== "closed" && phase !== "still") {
        // A native upward scroll cancels closure without moving the visitor back down.
        setPhase("still");
        introTime = 2600;
        root!.style.removeProperty("--water-height");
        root!.style.removeProperty("--water-drain");
      }
      if (visible && remaining <= 3 && !bottomSeen) {
        bottomSeen = true;
        cycleTime = 0;
        root!.dataset.waterCycles = String(++cycles);
        setPhase("reflecting");
      }
      if (visible) schedule(); else stop();
    }
    function draw(time: number) {
      frame = 0;
      if (!enabled || !visible || document.hidden) { previous = 0; return; }
      const dt = previous ? Math.min(time - previous, 40) : 16;
      previous = time;
      waterTime += dt / 1000;
      introTime += dt;
      let drain = 0;
      let energy = .3 * (1 - smooth(clamp(introTime / 2600)));
      if (phase !== "still") {
        cycleTime += dt;
        if (cycleTime < 1150) {
          setPhase("reflecting");
          energy = .3 + Math.sin(clamp(cycleTime / 1150) * Math.PI) * .7;
        } else if (cycleTime < 2050) {
          setPhase("settling");
          energy = .3 * (1 - smooth((cycleTime - 1150) / 900));
        } else {
          setPhase("closing");
          energy = 0;
          drain = smooth(clamp((cycleTime - 2050) / 1050));
          root!.style.setProperty("--water-height", `${(waterHeight * (1 - drain)).toFixed(2)}px`);
          if (drain === 1) setPhase("closed");
        }
      }
      root!.style.setProperty("--water-drain", drain.toFixed(4));
      root!.style.setProperty("--water-energy", energy.toFixed(4));
      displacement!.setAttribute("scale", (energy * 19).toFixed(2));
      offset!.setAttribute("dx", (Math.sin(waterTime * .7) * energy * 14).toFixed(2));
      offset!.setAttribute("dy", (waterTime * 9 * energy).toFixed(2));
      paths.forEach((path, i) => {
        const y = 16 + i * i * 7;
        const amplitude = energy * (2 + i * 1.15);
        const points = Array.from({ length: 25 }, (_, j) => {
          const x = j * 1000 / 24;
          const wave = Math.sin(j * .85 + waterTime * (1.3 + i * .12) + i * .8);
          return `${j ? "L" : "M"}${x.toFixed(1)} ${(y + wave * amplitude).toFixed(2)}`;
        });
        path.setAttribute("d", points.join(" "));
      });
      if (phase !== "closed" && (phase !== "still" || introTime < 2600)) schedule();
      else previous = 0;
    }
    function configure() {
      const heading = document.querySelector("h1");
      const headingStyle = getComputedStyle(heading ?? page);
      const bodyStyle = getComputedStyle(document.body);
      const readable = parseFloat(getComputedStyle(page).fontSize) > 20
        || parseFloat(headingStyle.letterSpacing) >= parseFloat(headingStyle.fontSize) * .1
        || parseFloat(bodyStyle.wordSpacing) >= parseFloat(bodyStyle.fontSize) * .15;
      const shouldEnable = !reduced.matches && innerHeight >= 600 && !readable;
      waterHeight = depth!.getBoundingClientRect().height;
      if (!shouldEnable) {
        enabled = false;
        reset();
      } else {
        enabled = true;
        if (phase === "closed") root!.style.setProperty("--water-height", "0px");
      }
      root!.dataset.waterEnabled = String(enabled);
      syncScroll();
    }
    function visibility() {
      if (document.hidden) stop(); else configure();
    }
    const intersection = new IntersectionObserver(() => syncScroll());
    intersection.observe(footer);
    const resize = new ResizeObserver(configure);
    // The independent depth probe avoids a resize/animation feedback loop.
    resize.observe(depth);
    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("resize", configure, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    reduced.addEventListener("change", configure);
    configure();
    return () => {
      stop();
      intersection.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", syncScroll);
      window.removeEventListener("resize", configure);
      document.removeEventListener("visibilitychange", visibility);
      reduced.removeEventListener("change", configure);
      reset();
    };
  }, []);

  return <div className="footer-horizon" ref={rootRef} aria-hidden="true" data-water-phase="still" data-water-enabled="false" data-water-cycles="0">
    <svg className="water-filter" width="0" height="0" focusable="false">
      <defs><filter id={filterId} x="-8%" y="-15%" width="116%" height="140%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".008 .065" numOctaves="1" seed="7" result="water-noise"/>
        <feOffset in="water-noise" dx="0" dy="0" result="moving-water" ref={offsetRef}/>
        <feDisplacementMap in="SourceGraphic" in2="moving-water" scale="0" xChannelSelector="R" yChannelSelector="G" ref={displacementRef}/>
      </filter></defs>
    </svg>
    <span className="footer-word">reflection</span>
    <i className="water-horizon-line"/>
    <div className="footer-water">
      <div className="water-depth" ref={depthRef}/>
      <div className="water-light"/>
      <span className="footer-mirror" style={{ filter: `url(#${filterId})` }}>reflection</span>
      <svg className="water-contours" ref={contoursRef} viewBox="0 0 1000 260" preserveAspectRatio="none" focusable="false">
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M0 ${16 + i * i * 7} H1000`}/>)}
      </svg>
    </div>
  </div>;
}
