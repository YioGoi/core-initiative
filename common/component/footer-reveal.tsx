"use client";

import { useEffect, useRef } from "react";

export type FooterFrame = {
  context: CanvasRenderingContext2D;
  width: number;
  height: number;
  opening: number;
  time: number;
};
export type FooterPainter = (frame: FooterFrame) => void;
type Phase = "idle" | "opening" | "connected" | "paused" | "closing" | "closed";
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => n * n * (3 - 2 * n);

/** Unstyled lifecycle for bounded, decorative scenes at the native page bottom. */
export function useFooterReveal(paint: FooterPainter, holdDuration = 3400) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current, stage = stageRef.current, canvas = canvasRef.current;
    if (!root || !stage || !canvas) return;
    let context: CanvasRenderingContext2D | null;
    try { context = canvas.getContext("2d", { alpha: false }); } catch { return; }
    const footer = root.closest("footer");
    if (!context || !footer) return;
    const page = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let enabled = false, visible = false, bottomSeen = false, following = false, movedAway = false;
    let frame = 0, previous = 0, elapsed = 0, sceneTime = 0;
    let width = 1, height = 1, ratio = 1, opening = 0, closingFrom = 1, reveals = 0;
    let touchY = 0;
    let phase: Phase = "idle";

    function setPhase(next: Phase) {
      if (phase === next) return;
      phase = next;
      elapsed = 0;
      root!.dataset.phase = next;
    }
    function stop() {
      cancelAnimationFrame(frame);
      frame = previous = 0;
    }
    function schedule() {
      if (!frame && enabled && visible && !document.hidden && !["idle", "paused", "closed"].includes(phase)) {
        frame = requestAnimationFrame(draw);
      }
    }
    function paintHeight() {
      root!.style.setProperty("--reveal-height", `${(opening * height).toFixed(2)}px`);
      root!.style.setProperty("--reveal-progress", opening.toFixed(5));
      // Only a reveal begun at the bottom follows its expanding document edge.
      if (following && enabled) {
        const bottom = Math.max(0, page.scrollHeight - innerHeight);
        if (Math.abs(scrollY - bottom) > .5) scrollTo({ top: bottom, behavior: "instant" });
      }
    }
    function releaseBottom() {
      if (!following) return;
      following = movedAway = false;
      setPhase("paused");
      stop();
    }
    function reset() {
      stop();
      following = bottomSeen = movedAway = false;
      opening = sceneTime = 0;
      setPhase("idle");
      root!.style.removeProperty("--reveal-height");
      root!.style.removeProperty("--reveal-progress");
    }
    function syncScroll() {
      const rect = footer!.getBoundingClientRect();
      visible = rect.top < innerHeight && rect.bottom > 0;
      const remaining = Math.max(0, page.scrollHeight - innerHeight - scrollY);
      if (rect.top >= innerHeight && bottomSeen) reset();
      if (!enabled || document.hidden) { stop(); return; }
      if (following && remaining > 4) releaseBottom();
      if (phase === "paused" && remaining > 4) movedAway = true;
      if (visible && remaining <= 3 && bottomSeen && phase === "paused" && movedAway) {
        closingFrom = opening;
        following = true;
        setPhase("closing");
      }
      if (visible && remaining <= 3 && !bottomSeen) {
        bottomSeen = following = true;
        sceneTime = 0;
        root!.dataset.reveals = String(++reveals);
        setPhase("opening");
      }
      if (visible) schedule(); else stop();
    }
    function draw(time: number) {
      frame = 0;
      if (!enabled || !visible || document.hidden) { previous = 0; return; }
      if (following && page.scrollHeight - innerHeight - scrollY > 4) releaseBottom();
      if (phase === "paused") return;
      const dt = previous ? Math.min(time - previous, 40) : 16;
      previous = time; elapsed += dt; sceneTime += dt / 1000;
      if (phase === "opening") {
        opening = smooth(clamp(elapsed / 1050));
        if (elapsed >= 1050) { opening = 1; setPhase("connected"); }
      } else if (phase === "connected") {
        if (elapsed >= holdDuration) { closingFrom = opening; setPhase("closing"); }
      } else if (phase === "closing") {
        opening = closingFrom * (1 - smooth(clamp(elapsed / 1250)));
        if (elapsed >= 1250) { opening = 0; setPhase("closed"); }
      }
      paint({ context: context!, width, height, opening, time: sceneTime });
      paintHeight();
      if (phase === "closed") { following = false; stop(); } else schedule();
    }
    function configure() {
      const heading = document.querySelector("h1");
      const textStyle = getComputedStyle(heading ?? page);
      const bodyStyle = getComputedStyle(document.body);
      const readable = parseFloat(getComputedStyle(page).fontSize) > 20
        || parseFloat(textStyle.letterSpacing) >= parseFloat(textStyle.fontSize) * .1
        || parseFloat(bodyStyle.wordSpacing) >= parseFloat(bodyStyle.fontSize) * .15;
      enabled = !reduce.matches && innerHeight >= 600 && !readable;
      const nextWidth = Math.max(1, stage!.clientWidth), nextHeight = Math.max(1, stage!.clientHeight);
      const nextRatio = Math.min(devicePixelRatio || 1, 1.5);
      if (nextWidth !== width || nextHeight !== height || nextRatio !== ratio) {
        width = nextWidth; height = nextHeight; ratio = nextRatio;
        canvas!.width = Math.round(width * ratio); canvas!.height = Math.round(height * ratio);
        context!.setTransform(ratio, 0, 0, ratio, 0, 0);
        if (opening > 0) paint({ context: context!, width, height, opening, time: sceneTime });
      }
      root!.dataset.enabled = String(enabled);
      if (!enabled) reset(); else paintHeight();
      syncScroll();
    }
    function visibility() { if (document.hidden) stop(); else configure(); }
    function wheel(event: WheelEvent) { if (event.deltaY < 0) releaseBottom(); }
    function key(event: KeyboardEvent) {
      if (["ArrowUp", "PageUp", "Home"].includes(event.key) || (event.code === "Space" && event.shiftKey)) releaseBottom();
    }
    function touchStart(event: TouchEvent) { touchY = event.touches[0]?.clientY ?? 0; }
    function touchMove(event: TouchEvent) {
      const y = event.touches[0]?.clientY ?? touchY;
      if (y > touchY + 2) releaseBottom();
      touchY = y;
    }
    const intersection = new IntersectionObserver(syncScroll);
    intersection.observe(footer);
    const resize = new ResizeObserver(configure);
    resize.observe(stage);
    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("resize", configure, { passive: true });
    window.addEventListener("wheel", wheel, { passive: true });
    window.addEventListener("keydown", key);
    window.addEventListener("touchstart", touchStart, { passive: true });
    window.addEventListener("touchmove", touchMove, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    reduce.addEventListener("change", configure);
    configure();
    return () => {
      stop(); intersection.disconnect(); resize.disconnect();
      window.removeEventListener("scroll", syncScroll);
      window.removeEventListener("resize", configure);
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", key);
      window.removeEventListener("touchstart", touchStart);
      window.removeEventListener("touchmove", touchMove);
      document.removeEventListener("visibilitychange", visibility);
      reduce.removeEventListener("change", configure);
      reset();
    };
  }, [paint, holdDuration]);

  return { rootRef, stageRef, canvasRef };
}
