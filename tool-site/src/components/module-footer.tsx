"use client";

import { useFooterReveal, type FooterFrame } from "@core-initiative/common/component/footer-reveal";

type Module = { x: number; y: number; row: number; col: number; kind: number; level: number };
type Point = [number, number];

/** A software landscape: small, distinct modules make a connected whole. */
function paintModules({ context: ctx, width, height, opening, time }: FooterFrame) {
  ctx.fillStyle = "#18161e";
  ctx.fillRect(0, 0, width, height);
  const light = ctx.createRadialGradient(width * .46, height * .48, 0, width * .5, height * .5, width * .75);
  light.addColorStop(0, "#39313f"); light.addColorStop(1, "#18161e");
  ctx.fillStyle = light; ctx.fillRect(0, 0, width, height);
  const mobile = width < 600, cellX = mobile ? 118 : 176, cellY = mobile ? 85 : 107;
  const moduleWidth = mobile ? 82 : 123, moduleHeight = mobile ? 46 : 64;
  const cols = Math.ceil(width / cellX) + 4, rows = Math.ceil(height / cellY) + 4;
  const nodes: Module[] = [];
  const turn = -.115 + Math.sin(time * .12) * .009;
  function project(x: number, y: number, level = 0): Point {
    const scale = 1 - level * .08;
    return [width * .5 + (x * Math.cos(turn) - y * Math.sin(turn) + Math.sin(time * .18) * 13) * scale,
      height * .5 + (x * Math.sin(turn) + y * Math.cos(turn)) * .9 * scale - level * 14 * opening];
  }
  for (let row = -Math.ceil(rows / 2); row <= rows / 2; row++) {
    for (let col = -Math.ceil(cols / 2); col <= cols / 2; col++) {
      nodes.push({ x: col * cellX + (row % 2) * 24, y: row * cellY, row, col,
        kind: Math.abs(col * 3 + row * 7) % 4, level: Math.abs(row + col) % 3 });
    }
  }
  // Connect module ports before painting surfaces so the paths sit underneath.
  for (const node of nodes) {
    const { x, y, row, col, level } = node;
    for (const vertical of [false, true]) {
      if (vertical && Math.abs(row + col) % 3 !== 0) continue;
      const neighbour = vertical
        ? { x: x + (((row + 1) % 2) - (row % 2)) * 24, y: y + cellY, level: Math.abs(row + 1 + col) % 3 }
        : { x: x + cellX, y, level: Math.abs(row + col + 1) % 3 };
      const start = project(x + (vertical ? 0 : moduleWidth / 2), y + (vertical ? moduleHeight / 2 : 0), level);
      const end = project(neighbour.x - (vertical ? 0 : moduleWidth / 2), neighbour.y - (vertical ? moduleHeight / 2 : 0), neighbour.level);
      const points: Point[] = vertical
        ? [start, [start[0], (start[1] + end[1]) / 2], [end[0], (start[1] + end[1]) / 2], end]
        : [start, [(start[0] + end[0]) / 2, start[1]], [(start[0] + end[0]) / 2, end[1]], end];
      ctx.beginPath(); points.forEach(([px, py], i) => { if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); });
      ctx.lineWidth = 1; ctx.strokeStyle = vertical ? "#b0a1c136" : "#b7a4c76b";
      ctx.globalAlpha = Math.min(1, opening * 1.7); ctx.stroke();
      const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
      let distance = ((time * .2 + Math.abs(row * .137 + col * .173)) % 1) * lengths.reduce((a, b) => a + b, 0);
      for (let i = 0; i < lengths.length; i++) {
        if (distance > lengths[i]) { distance -= lengths[i]; continue; }
        const t = distance / Math.max(1, lengths[i]);
        ctx.fillStyle = (row + col) % 4 === 0 ? "#e4e6ac" : "#cfbadf";
        ctx.beginPath(); ctx.arc(points[i][0] + (points[i + 1][0] - points[i][0]) * t, points[i][1] + (points[i + 1][1] - points[i][1]) * t, 1.7, 0, Math.PI * 2); ctx.fill();
        break;
      }
    }
  }
  ctx.globalAlpha = 1;
  nodes.sort((a, b) => b.level - a.level);
  for (const node of nodes) {
    const [x, y] = project(node.x, node.y, node.level);
    if (x < -moduleWidth || x > width + moduleWidth || y < -moduleHeight || y > height + moduleHeight) continue;
    const seed = Math.abs(node.row * 17 + node.col * 31);
    const assembly = Math.max(.1, Math.min(1, opening * 1.5 - (seed % 5) * .07));
    ctx.save();
    ctx.translate(x, y + (1 - assembly) * (node.row % 2 ? -28 : 28));
    ctx.rotate(turn); ctx.scale(assembly * (1 - node.level * .08), assembly * (1 - node.level * .08));
    ctx.globalAlpha = .68 + (2 - node.level) * .12;
    const left = -moduleWidth / 2, top = -moduleHeight / 2;
    const accent = seed % 9 === 0;
    ctx.shadowColor = "#07050e80"; ctx.shadowBlur = 17; ctx.shadowOffsetY = 12;
    ctx.beginPath(); ctx.roundRect(left, top + 5, moduleWidth, moduleHeight, 12);
    ctx.fillStyle = "#1c1923"; ctx.fill(); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    const face = ctx.createLinearGradient(0, top, 0, top + moduleHeight);
    face.addColorStop(0, accent ? "#53543c" : "#4c4057"); face.addColorStop(1, accent ? "#34372d" : "#2d2736");
    ctx.beginPath(); ctx.roundRect(left, top, moduleWidth, moduleHeight, 12);
    ctx.fillStyle = face; ctx.fill(); ctx.strokeStyle = accent ? "#d8dd9580" : "#bc9ed66b"; ctx.lineWidth = 1; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(left + 12, top + 1); ctx.lineTo(-left - 12, top + 1);
    ctx.strokeStyle = accent ? "#eff1b7a0" : "#e3c9f39c"; ctx.stroke();
    ctx.fillStyle = accent ? "#d8dd95" : "#c2afcd";
    ctx.beginPath(); ctx.arc(left + 13, top + 13, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#d4c6de50";
    ctx.fillRect(left + 21, top + 11, moduleWidth * .25, 3);
    const inset = mobile ? 13 : 17, contentY = mobile ? -1 : -2;
    ctx.strokeStyle = accent ? "#d8dd958c" : "#cfbadf91"; ctx.lineWidth = 1;
    if (node.kind === 0) {
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.roundRect(left + inset, contentY + i * 7, moduleWidth * (.6 - i * .12), 3, 1.5); ctx.stroke(); }
    } else if (node.kind === 1) {
      for (let i = 0; i < 5; i++) { ctx.fillStyle = i === 3 ? "#d8dd9599" : "#b8a2c478"; ctx.fillRect(left + inset + i * (mobile ? 11 : 17), contentY + 15 - (i * 7 + seed) % 18, mobile ? 6 : 9, 5 + (i * 7 + seed) % 18); }
    } else if (node.kind === 2) {
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.roundRect(left + inset + i * (moduleWidth * .23), contentY, moduleWidth * .16, 16, 3); ctx.stroke(); }
    } else {
      ctx.beginPath(); ctx.roundRect(left + inset, contentY, moduleWidth * .68, 17, 4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(left + inset + 7, contentY + 8); ctx.lineTo(left + inset + 16, contentY + 8); ctx.stroke();
      ctx.fillStyle = "#d8dd957a"; ctx.beginPath(); ctx.arc(-left - inset - 7, contentY + 8, 2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  const fog = ctx.createLinearGradient(0, 0, 0, height);
  fog.addColorStop(0, "#18161e99"); fog.addColorStop(.28, "#18161e00"); fog.addColorStop(.75, "#18161e00"); fog.addColorStop(1, "#18161ea6");
  ctx.fillStyle = fog; ctx.fillRect(0, 0, width, height);
}

export function ModuleFooter() {
  const { rootRef, stageRef, canvasRef } = useFooterReveal(paintModules, 3200);
  return <div className="module-well" ref={rootRef} aria-hidden="true" data-phase="idle" data-enabled="false" data-reveals="0">
    <div className="module-field" ref={stageRef}><canvas ref={canvasRef} /><div className="module-seam" /></div>
  </div>;
}
