"use client";

import { useEffect, useRef } from "react";

type Phase = "idle" | "opening" | "connected" | "paused" | "closing" | "closed";
type Point = [number, number];
type Stack = { x: number; y: number; count: number; accent: boolean };
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => n * n * (3 - 2 * n);

/** A decorative circuit chamber, revealed once per native-bottom visit. */
export function CircuitFooter() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current, stage = stageRef.current, canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!root || !stage || !canvas || !ctx) return;
    const footer = root.closest("footer")!;
    const page = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let enabled = false, visible = false, bottomSeen = false, followBottom = false, releaseHasMoved = false;
    let frame = 0, previous = 0, elapsed = 0, sceneTime = 0;
    let width = 1, height = 1, opening = 0, closingFrom = 1, reveals = 0;
    let phase: Phase = "idle";
    const routes: Point[][] = [
      [[-7,-5],[-3,-5],[-3,-1],[0,-1],[0,0]],
      [[7,-4],[4,-4],[4,0],[0,0]],
      [[-6,7],[-6,3],[-1,3],[-1,0],[0,0]],
      [[6,7],[6,4],[2,4],[2,1],[0,1],[0,0]],
      [[-7,1],[-4,1],[-4,-3],[1,-3],[1,-1]],
      [[7,2],[5,2],[5,-2],[2,-2],[2,-5],[6,-5]],
      [[-2,-7],[-2,-4],[2,-4],[2,-1],[0,-1]],
      [[0,7],[0,5],[-3,5],[-3,2],[0,2],[0,0]],
    ];
    const stacks: Stack[] = [];
    for (let x = -6; x <= 6; x += 2) {
      for (let y = -6; y <= 6; y += 2) {
        if ((x * x + y * y) % 12 === 0 && x !== 0 && y !== 0) continue;
        stacks.push({ x: x + .25, y: y + .25, count: 1 + Math.abs(x * 3 + y * 7) % 5, accent: (x - y) % 8 === 0 });
      }
    }
    stacks.sort((a, b) => a.x + a.y - b.x - b.y);

    function setPhase(next: Phase) {
      if (phase === next) return;
      phase = next;
      elapsed = 0;
      root!.dataset.phase = next;
    }
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
    }
    function schedule() {
      if (!frame && enabled && visible && !document.hidden && phase !== "idle" && phase !== "paused" && phase !== "closed") {
        frame = requestAnimationFrame(draw);
      }
    }
    function paintHeight() {
      root!.style.setProperty("--circuit-open", `${(opening * height).toFixed(2)}px`);
      root!.style.setProperty("--circuit-depth", opening.toFixed(5));
      // Follow only a reveal that began at the native bottom. Upward input releases it.
      if (followBottom && enabled) {
        const bottom = Math.max(0, page.scrollHeight - innerHeight);
        if (Math.abs(scrollY - bottom) > .5) scrollTo({ top: bottom, behavior: "instant" });
      }
    }
    function releaseBottom() {
      if (!followBottom) return;
      followBottom = false;
      releaseHasMoved = false;
      setPhase("paused");
      stop();
    }
    function reset() {
      stop();
      followBottom = bottomSeen = releaseHasMoved = false;
      opening = sceneTime = 0;
      setPhase("idle");
      root!.style.removeProperty("--circuit-open");
      root!.style.removeProperty("--circuit-depth");
    }
    function syncScroll() {
      const rect = footer.getBoundingClientRect();
      visible = rect.top < innerHeight && rect.bottom > 0;
      const remaining = Math.max(0, page.scrollHeight - innerHeight - scrollY);
      if (rect.top >= innerHeight && bottomSeen) reset();
      if (!enabled || document.hidden) { stop(); return; }
      if (followBottom && remaining > 4) releaseBottom();
      if (phase === "paused" && remaining > 4) releaseHasMoved = true;
      if (visible && remaining <= 3 && bottomSeen && phase === "paused" && releaseHasMoved) {
        closingFrom = opening;
        followBottom = true;
        setPhase("closing");
      }
      if (visible && remaining <= 3 && !bottomSeen) {
        bottomSeen = true;
        followBottom = true;
        sceneTime = 0;
        root!.dataset.reveals = String(++reveals);
        setPhase("opening");
      }
      if (visible) schedule(); else stop();
    }
    function project(x: number, y: number, z = 0): Point {
      return [width * .5 + (x - y) * width / 29, height * .48 + (x + y) * height / 30 - z];
    }
    function polygon(points: Point[], fill: string, stroke = "#8abca44a") {
      ctx!.beginPath();
      points.forEach(([x, y], i) => { if (i) ctx!.lineTo(x, y); else ctx!.moveTo(x, y); });
      ctx!.closePath();
      ctx!.fillStyle = fill;
      ctx!.fill();
      ctx!.strokeStyle = stroke;
      ctx!.lineWidth = .65;
      ctx!.stroke();
    }
    function paintNetwork() {
      ctx!.fillStyle = "#082b2e";
      ctx!.fillRect(0, 0, width, height);
      const halo = ctx!.createRadialGradient(width * .5, height * .45, 0, width * .5, height * .45, width * .6);
      halo.addColorStop(0, "#21534a"); halo.addColorStop(1, "#082b2e");
      ctx!.fillStyle = halo;
      ctx!.fillRect(0, 0, width, height);
      ctx!.save();
      const camera = .9 + smooth(opening) * .1;
      ctx!.translate(width * .5, height * .5);
      ctx!.scale(camera, camera);
      ctx!.translate(-width * .5, -height * .5 + (1 - opening) * 18);
      ctx!.strokeStyle = "#82b49d20";
      ctx!.lineWidth = .6;
      for (let n = -7; n <= 7; n++) {
        for (const [a, b] of [[project(n,-7), project(n,7)], [project(-7,n), project(7,n)]]) {
          ctx!.beginPath(); ctx!.moveTo(...a); ctx!.lineTo(...b); ctx!.stroke();
        }
      }
      routes.forEach((route, i) => {
        const points = route.map(([x, y]) => project(x, y, 1));
        ctx!.beginPath();
        points.forEach(([x, y], j) => { if (j) ctx!.lineTo(x, y); else ctx!.moveTo(x, y); });
        ctx!.strokeStyle = i % 3 === 0 ? "#ed915b80" : "#8fc5ad70";
        ctx!.lineWidth = i % 3 === 0 ? 1.15 : .8;
        ctx!.stroke();
        const lengths = points.slice(1).map((point, j) => Math.hypot(point[0] - points[j][0], point[1] - points[j][1]));
        const total = lengths.reduce((sum, length) => sum + length, 0);
        let distance = ((sceneTime * .28 + i * .137) % 1) * total;
        for (let j = 0; j < lengths.length; j++) {
          if (distance > lengths[j]) { distance -= lengths[j]; continue; }
          const p = distance / Math.max(1, lengths[j]);
          const x = points[j][0] + (points[j + 1][0] - points[j][0]) * p;
          const y = points[j][1] + (points[j + 1][1] - points[j][1]) * p;
          ctx!.fillStyle = i % 3 === 0 ? "#ffb17a" : "#c2e8cc";
          ctx!.shadowColor = ctx!.fillStyle; ctx!.shadowBlur = 9;
          ctx!.fillRect(x - 2, y - 1.5, 4, 3);
          ctx!.shadowBlur = 0;
          break;
        }
      });
      const unit = Math.max(.65, Math.min(1, width / 1000));
      stacks.forEach((stack, index) => {
        const spread = .3;
        for (let layer = 0; layer < stack.count; layer++) {
          const z = layer * 10 * unit * (.35 + opening * .65);
          const top = z + 6 * unit;
          const a = project(stack.x-spread,stack.y-spread,top), b = project(stack.x+spread,stack.y-spread,top);
          const c = project(stack.x+spread,stack.y+spread,top), d = project(stack.x-spread,stack.y+spread,top);
          const lowB = project(stack.x+spread,stack.y-spread,z), lowC = project(stack.x+spread,stack.y+spread,z), lowD = project(stack.x-spread,stack.y+spread,z);
          const accent = stack.accent && layer === stack.count - 1;
          polygon([d,c,lowC,lowD], accent ? "#895638" : "#173e39");
          polygon([b,c,lowC,lowB], accent ? "#5c412f" : "#0c3330");
          polygon([a,b,c,d], accent ? "#ba794b" : layer % 2 ? "#376354" : "#2a5449");
          if (layer === stack.count - 1) {
            const centre = project(stack.x,stack.y,top + 1);
            ctx!.fillStyle = accent ? "#ffd0a1" : "#c4dec2";
            ctx!.globalAlpha = .45 + Math.sin(sceneTime * 1.2 + index) * .12;
            ctx!.fillRect(centre[0] - 2 * unit, centre[1] - unit, 4 * unit, 2 * unit);
            ctx!.globalAlpha = 1;
          }
        }
      });
      // Abstract paired-state orbits suggest qubits; this is artwork, not a computing claim.
      [[0,0],[4,-3],[-3,4]].forEach(([x, y], i) => {
        const centre = project(x, y, (38 + i * 5) * unit);
        const radius = (i ? 12 : 22) * unit;
        ctx!.save(); ctx!.translate(...centre);
        ctx!.strokeStyle = i ? "#c1dfbb99" : "#f3a56d";
        ctx!.lineWidth = .85;
        for (const angle of [-.65,.65]) {
          ctx!.beginPath(); ctx!.ellipse(0,0,radius,radius*.35,angle + sceneTime*.14,0,Math.PI*2); ctx!.stroke();
        }
        ctx!.fillStyle = "#f6b77e";
        ctx!.beginPath(); ctx!.arc(Math.cos(sceneTime*1.6+i)*radius,Math.sin(sceneTime*1.6+i)*radius*.35,2*unit,0,Math.PI*2); ctx!.fill();
        ctx!.restore();
      });
      ctx!.restore();
      const fog = ctx!.createLinearGradient(0,0,0,height);
      fog.addColorStop(0, "#082b2eb3"); fog.addColorStop(.3, "#082b2e00"); fog.addColorStop(.8, "#082b2e00"); fog.addColorStop(1, "#082b2e");
      ctx!.fillStyle = fog; ctx!.fillRect(0,0,width,height);
    }
    function draw(time: number) {
      frame = 0;
      if (!enabled || !visible || document.hidden) { previous = 0; return; }
      if (followBottom && page.scrollHeight - innerHeight - scrollY > 4) releaseBottom();
      if (phase === "paused") return;
      const dt = previous ? Math.min(time - previous, 40) : 16;
      previous = time; elapsed += dt; sceneTime += dt / 1000;
      if (phase === "opening") {
        opening = smooth(clamp(elapsed / 780));
        if (elapsed >= 780) { opening = 1; setPhase("connected"); }
      } else if (phase === "connected") {
        if (elapsed >= 1850) { closingFrom = opening; setPhase("closing"); }
      } else if (phase === "closing") {
        opening = closingFrom * (1 - smooth(clamp(elapsed / 950)));
        if (elapsed >= 950) { opening = 0; setPhase("closed"); }
      }
      paintNetwork();
      paintHeight();
      if (phase === "closed") { followBottom = false; stop(); } else schedule();
    }
    function configure() {
      const heading = document.querySelector("h1");
      const textStyle = getComputedStyle(heading ?? page);
      const bodyStyle = getComputedStyle(document.body);
      const readable = parseFloat(getComputedStyle(page).fontSize) > 20
        || parseFloat(textStyle.letterSpacing) >= parseFloat(textStyle.fontSize) * .1
        || parseFloat(bodyStyle.wordSpacing) >= parseFloat(bodyStyle.fontSize) * .15;
      const shouldEnable = !reduce.matches && innerHeight >= 600 && !readable;
      const nextWidth = Math.max(1, stage!.clientWidth), nextHeight = Math.max(1, stage!.clientHeight);
      if (nextWidth !== width || nextHeight !== height) {
        width = nextWidth; height = nextHeight;
        const ratio = Math.min(devicePixelRatio || 1, 1.5);
        canvas!.width = Math.round(width * ratio); canvas!.height = Math.round(height * ratio);
        ctx!.setTransform(ratio,0,0,ratio,0,0);
      }
      enabled = shouldEnable;
      root!.dataset.enabled = String(enabled);
      if (!enabled) reset();
      else paintHeight();
      syncScroll();
    }
    function visibility() { if (document.hidden) stop(); else configure(); }
    function upwardWheel(event: WheelEvent) { if (event.deltaY < 0) releaseBottom(); }
    const intersection = new IntersectionObserver(syncScroll);
    intersection.observe(footer);
    const resize = new ResizeObserver(configure);
    resize.observe(stage);
    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("resize", configure, { passive: true });
    window.addEventListener("wheel", upwardWheel, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    reduce.addEventListener("change", configure);
    configure();
    return () => {
      stop(); intersection.disconnect(); resize.disconnect();
      window.removeEventListener("scroll", syncScroll);
      window.removeEventListener("resize", configure);
      window.removeEventListener("wheel", upwardWheel);
      document.removeEventListener("visibilitychange", visibility);
      reduce.removeEventListener("change", configure);
      reset();
    };
  }, []);

  return <div className="circuit-well" ref={rootRef} aria-hidden="true" data-phase="idle" data-enabled="false" data-reveals="0">
    <div className="circuit-stage" ref={stageRef}><canvas ref={canvasRef}/><div className="circuit-edge"/><div className="circuit-aperture"/></div>
  </div>;
}
