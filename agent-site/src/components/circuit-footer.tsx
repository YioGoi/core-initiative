"use client";

import { useFooterReveal, type FooterFrame } from "@core-initiative/common/component/footer-reveal";

type Point = [number, number];

/** Peer circuits span three connected planes rather than a single central device. */
function paintCollective({ context: ctx, width, height, opening, time }: FooterFrame) {
  ctx.fillStyle = "#071f25";
  ctx.fillRect(0, 0, width, height);
  const glow = ctx.createRadialGradient(width * .65, height * .48, 0, width * .5, height * .5, width * .8);
  glow.addColorStop(0, "#173f40"); glow.addColorStop(1, "#071f25");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);
  const cell = width < 600 ? 90 : 118;
  const columns = Math.ceil(width / cell) + 6, rows = Math.ceil(height / (cell * .68)) + 6;
  const drift = Math.sin(time * .16) * 22;
  function project(x: number, y: number, z: number): Point {
    const turn = -.19 + Math.sin(time * .12) * .018;
    const rx = x * Math.cos(turn) - y * Math.sin(turn);
    const ry = x * Math.sin(turn) + y * Math.cos(turn);
    const depth = 1100 / (1100 + ry * .38 + z);
    return [width * .5 + (rx + drift) * depth, height * .55 + (ry * .68 - z * .34 + (1 - opening) * 45) * depth];
  }
  function line(points: Point[], colour: string, weight = .7) {
    ctx.beginPath(); points.forEach(([x, y], i) => { if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
    ctx.strokeStyle = colour; ctx.lineWidth = weight; ctx.stroke();
  }
  function packet(points: Point[], offset: number, orange: boolean) {
    const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
    let distance = ((time * .17 + offset) % 1) * lengths.reduce((a, b) => a + b, 0);
    for (let i = 0; i < lengths.length; i++) {
      if (distance > lengths[i]) { distance -= lengths[i]; continue; }
      const t = distance / Math.max(1, lengths[i]);
      const x = points[i][0] + (points[i + 1][0] - points[i][0]) * t;
      const y = points[i][1] + (points[i + 1][1] - points[i][1]) * t;
      ctx.fillStyle = orange ? "#ffab79" : "#d2f3dc";
      ctx.beginPath(); ctx.arc(x, y, orange ? 1.8 : 1.3, 0, Math.PI * 2); ctx.fill();
      break;
    }
  }
  for (let layer = 2; layer >= 0; layer--) {
    const z = layer * (105 + opening * 85);
    ctx.globalAlpha = [1, .47, .24][layer];
    for (let row = -Math.ceil(rows / 2); row <= rows / 2; row++) {
      for (let col = -Math.ceil(columns / 2); col <= columns / 2; col++) {
        const x = col * cell + (row % 2) * cell * .28 + layer * 29;
        const y = row * cell * .91 + layer * 37;
        const seed = Math.abs(col * 17 + row * 31 + layer * 13);
        const a = project(x, y, z);
        if (a[0] < -cell * 2 || a[0] > width + cell * 2 || a[1] < -cell || a[1] > height + cell) continue;
        const chip = 8 + seed % 4;
        // Right-angled traces join peers; no single node is the centre of the field.
        const nextRowX = x + (((row + 1) % 2) - (row % 2)) * cell * .28;
        const nextChip = 8 + Math.abs((col + 1) * 17 + row * 31 + layer * 13) % 4;
        const horizontal = [project(x + chip, y, z), project(x + cell * .48, y, z), project(x + cell * .48, y + 13, z), project(x + cell * .72, y + 13, z), project(x + cell * .72, y, z), project(x + cell - nextChip, y, z)];
        const vertical = [project(x, y + chip, z), project(x, y + cell * .5, z), project(nextRowX, y + cell * .5, z), project(nextRowX, y + cell * .91 - 10, z)];
        line(horizontal, seed % 7 === 0 ? "#cf8d6178" : "#79b9aa50");
        line(vertical, "#79b9aa38");
        if (seed % 4 === 0) packet(horizontal, seed * .071, seed % 3 === 0);
        if (seed % 9 === 0) packet(vertical, seed * .043, false);
        if (layer < 2 && seed % 11 === 0) {
          const relay = [a, project(x, y, z + 190)];
          line(relay, "#b3daca45", .8); packet(relay, seed * .067, true);
        }
        const shape = [[-chip, -chip], [chip, -chip], [chip, chip], [-chip, chip]].map(([dx, dy]) => project(x + dx, y + dy, z - 4));
        ctx.beginPath(); shape.forEach(([px, py], i) => { if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }); ctx.closePath();
        ctx.fillStyle = layer ? "#16383a" : "#143a3c"; ctx.fill();
        ctx.lineWidth = .8; ctx.strokeStyle = seed % 13 === 0 ? "#e4a77d" : "#83bfae9c"; ctx.stroke();
        for (const n of [-1, 0, 1]) {
          const pin = chip + 4;
          line([project(x - chip, y + n * 4, z), project(x - pin, y + n * 4, z)], "#8abdaf99");
          line([project(x + chip, y + n * 4, z), project(x + pin, y + n * 4, z)], "#8abdaf99");
        }
        const core = project(x, y, z - 5);
        ctx.fillStyle = seed % 13 === 0 ? "#f6ac7d" : "#b3d8c6";
        ctx.globalAlpha *= .55 + .16 * Math.sin(time * 1.4 + seed);
        ctx.fillRect(core[0] - 1.5, core[1] - 1.5, 3, 3);
        ctx.globalAlpha = [1, .47, .24][layer];
      }
    }
  }
  ctx.globalAlpha = 1;
  const haze = ctx.createLinearGradient(0, 0, 0, height);
  haze.addColorStop(0, "#071f2599"); haze.addColorStop(.24, "#071f2500");
  haze.addColorStop(.78, "#071f2500"); haze.addColorStop(1, "#071f25b3");
  ctx.fillStyle = haze; ctx.fillRect(0, 0, width, height);
}

export function CircuitFooter() {
  const { rootRef, stageRef, canvasRef } = useFooterReveal(paintCollective, 3600);
  return <div className="circuit-well" ref={rootRef} aria-hidden="true" data-phase="idle" data-enabled="false" data-reveals="0">
    <div className="circuit-stage" ref={stageRef}><canvas ref={canvasRef} /><div className="circuit-edge" /></div>
  </div>;
}
