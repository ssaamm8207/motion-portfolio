/**
 * ProjectTheatre — Scroll-driven cinematic project showcase
 * Design: Luminous Naturalism × Cinematic Theatre
 *
 * Architecture:
 * - Outer wrapper: tall scroll container (N_PROJECTS * 300vh)
 * - Inner stage: sticky, full-viewport
 * - Each project occupies a 300vh scroll "act"
 * - Within each act: 0–30% = enter transition, 30–70% = hold/explore, 70–100% = exit transition
 * - Canvas overlay renders per-project transition effects
 * - Project info panel slides in from the side
 *
 * Transitions:
 * 01 Maison Paris    — Iris Storm (particle swarm → spinning iris open/close)
 * 02 Luminary Forest — Bubble Burst (elastic inflate → pop shatter)
 * 03 Synaptiq        — Liquid Pour (ink flood top-down → drain)
 * 04 Chromatic       — Glass Shatter (crack + shard fall → reassemble)
 * 05 Horizon         — Film Burn (projector burn hole → edge burn)
 */

import { useEffect, useRef, useState, useCallback } from 'react';

// ─── Project Data ───────────────────────────────────────────────────────────

const PROJECTS = [
  {
    id: '01',
    title: 'Maison Paris',
    subtitle: 'Title Sequence',
    category: 'Brand Film',
    year: '2024',
    tags: ['Motion Graphics', 'Brand Identity', 'VFX'],
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663383282658/Azvuu6wBe6C358spTzjZRc/project1-M5DCvRGySMmNEWCWnK2RyY.webp',
    accent: '#c9a84c',
    bg: '#0a0a14',
    transition: 'iris',
    description: 'A luxury fashion brand identity film featuring abstract silk ribbons and gold particle typography.',
  },
  {
    id: '02',
    title: 'Luminary Forest',
    subtitle: 'Visual Effects',
    category: 'Documentary',
    year: '2024',
    tags: ['VFX', 'CGI', 'Compositing'],
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663383282658/Azvuu6wBe6C358spTzjZRc/project2-2wmS7RHtVzskUfB9evVTNx.webp',
    accent: '#4ecdc4',
    bg: '#040c10',
    transition: 'bubble',
    description: 'Award-winning VFX for a nature documentary. Bioluminescent environments crafted entirely in CG.',
  },
  {
    id: '03',
    title: 'Synaptiq',
    subtitle: 'Brand Identity',
    category: 'Tech Startup',
    year: '2023',
    tags: ['Logo Animation', 'Motion Identity', '3D'],
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663383282658/Azvuu6wBe6C358spTzjZRc/project3-MtqJyjZp5fxrXyJTjqVkWr.webp',
    accent: '#7b8cde',
    bg: '#06080f',
    transition: 'liquid',
    description: 'A complete motion identity system for a deep-tech startup. Precision meets innovation.',
  },
  {
    id: '04',
    title: 'Chromatic Collision',
    subtitle: 'Art Installation',
    category: 'Experimental',
    year: '2023',
    tags: ['Experimental', 'Installation', 'Photography'],
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663383282658/Azvuu6wBe6C358spTzjZRc/project4-VdnrmWbZAtwfoarp7ZpP5k.webp',
    accent: '#ff6b6b',
    bg: '#080004',
    transition: 'shatter',
    description: 'An immersive gallery installation exploring collision between opposing forces at macro scale.',
  },
  {
    id: '05',
    title: 'Horizon',
    subtitle: 'Main Title Design',
    category: 'Feature Film',
    year: '2023',
    tags: ['Title Design', 'Cinematics', 'Color Grading'],
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663383282658/Azvuu6wBe6C358spTzjZRc/project5-foAD274ZhmZtwiwb7phMQZ.webp',
    accent: '#f4a261',
    bg: '#0c0800',
    transition: 'filmburn',
    description: 'Opening title sequence for an epic feature film. Mythic scale and timeless desert drama.',
  },
];

const ACT_HEIGHT = 300; // vh per project
const N = PROJECTS.length;

// ─── Transition Canvas Renderers ─────────────────────────────────────────────

interface TransitionCtx {
  ctx: CanvasRenderingContext2D;
  W: number;
  H: number;
  img: HTMLImageElement | null;
  t: number;       // 0→1 enter progress
  phase: 'enter' | 'hold' | 'exit';
  exitT: number;   // 0→1 exit progress
  accent: string;
  seed: number;
}

// ── 01: Iris Storm ──────────────────────────────────────────────────────────
interface IrisParticle { x: number; y: number; vx: number; vy: number; life: number; size: number; }
const irisParticles: IrisParticle[] = [];
let irisParticlesInit = false;

function renderIris(c: TransitionCtx) {
  const { ctx, W, H, img, t, phase, exitT, accent } = c;
  const cx = W * 0.5, cy = H * 0.5;

  // Background
  ctx.fillStyle = '#0a0a14';
  ctx.fillRect(0, 0, W, H);

  if (phase === 'enter') {
    // Phase 1 (0→0.4): particles swarm from left
    // Phase 2 (0.4→1): iris opens
    const swarmT = Math.min(1, t / 0.4);
    const irisT = Math.max(0, (t - 0.4) / 0.6);

    // Init particles once
    if (!irisParticlesInit || irisParticles.length === 0) {
      irisParticles.length = 0;
      for (let i = 0; i < 120; i++) {
        irisParticles.push({
          x: -W * 0.1 + Math.random() * W * 0.3,
          y: Math.random() * H,
          vx: 2 + Math.random() * 4,
          vy: (Math.random() - 0.5) * 2,
          life: Math.random(),
          size: 1.5 + Math.random() * 3,
        });
      }
      irisParticlesInit = true;
    }

    // Draw particles
    if (swarmT < 1) {
      for (const p of irisParticles) {
        p.x += p.vx * swarmT * 3;
        p.y += p.vy;
        const px = p.x + (cx - p.x) * swarmT * 0.8;
        const py = p.y + (cy - p.y) * swarmT * 0.5;
        ctx.beginPath();
        ctx.arc(px, py, p.size * (1 - swarmT * 0.5), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 168, 76, ${0.8 * (1 - swarmT * 0.6)})`;
        ctx.fill();
      }
    }

    // Iris open: spinning circle that expands
    if (irisT > 0) {
      const maxR = Math.sqrt(W * W + H * H) * 0.55;
      const r = maxR * easeOutExpo(irisT);
      const rotation = irisT * Math.PI * 2;

      // Draw image clipped to iris
      if (img) {
        ctx.save();
        ctx.beginPath();
        // Iris = 8-petal aperture shape
        drawIrisShape(ctx, cx, cy, r, rotation, 8);
        ctx.clip();
        drawImage(ctx, img, W, H);
        ctx.restore();
      }

      // Iris ring
      ctx.save();
      ctx.beginPath();
      drawIrisShape(ctx, cx, cy, r, rotation, 8);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      // Glow at iris edge
      const grd = ctx.createRadialGradient(cx, cy, r * 0.85, cx, cy, r * 1.1);
      grd.addColorStop(0, 'rgba(201,168,76,0)');
      grd.addColorStop(0.5, `rgba(201,168,76,${0.3 * irisT})`);
      grd.addColorStop(1, 'rgba(201,168,76,0)');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, H);
    }

  } else if (phase === 'hold') {
    if (img) drawImage(ctx, img, W, H);

  } else {
    // Exit: iris contracts from right, collapses into sparks
    const maxR = Math.sqrt(W * W + H * H) * 0.55;
    const r = maxR * (1 - easeInExpo(exitT));
    const rotation = exitT * Math.PI * 3;
    const exitCx = W * 0.75;

    if (img) {
      ctx.save();
      ctx.beginPath();
      drawIrisShape(ctx, exitCx, cy, r, rotation, 8);
      ctx.clip();
      drawImage(ctx, img, W, H);
      ctx.restore();
    }

    // Sparks flying out
    if (exitT > 0.5) {
      const sparkT = (exitT - 0.5) / 0.5;
      for (let i = 0; i < 30; i++) {
        const angle = (i / 30) * Math.PI * 2;
        const dist = sparkT * 200 * (0.5 + Math.random() * 0.5);
        const sx = exitCx + Math.cos(angle) * dist;
        const sy = cy + Math.sin(angle) * dist;
        ctx.beginPath();
        ctx.arc(sx, sy, 2 * (1 - sparkT), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,168,76,${(1 - sparkT) * 0.9})`;
        ctx.fill();
      }
    }

    if (r < 5) {
      ctx.fillStyle = '#0a0a14';
      ctx.fillRect(0, 0, W, H);
    }
  }
}

// ── 02: Bubble Burst ────────────────────────────────────────────────────────
function renderBubble(c: TransitionCtx) {
  const { ctx, W, H, img, t, phase, exitT } = c;
  const cx = W * 0.5, cy = H * 0.5;
  const maxR = Math.sqrt(W * W + H * H) * 0.6;

  ctx.fillStyle = '#040c10';
  ctx.fillRect(0, 0, W, H);

  if (phase === 'enter') {
    // Elastic bubble inflate
    const r = maxR * elasticOut(t);
    const wobble = Math.sin(t * Math.PI * 6) * (1 - t) * 0.08;
    const rx = r * (1 + wobble);
    const ry = r * (1 - wobble);

    if (img && r > 10) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.clip();
      drawImage(ctx, img, W, H);
      ctx.restore();
    }

    // Bubble rim — iridescent
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    const rimGrd = ctx.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
    rimGrd.addColorStop(0, 'rgba(100,220,255,0.6)');
    rimGrd.addColorStop(0.4, 'rgba(200,100,255,0.4)');
    rimGrd.addColorStop(0.7, 'rgba(100,255,200,0.5)');
    rimGrd.addColorStop(1, 'rgba(255,200,100,0.6)');
    ctx.strokeStyle = rimGrd;
    ctx.lineWidth = 4 + (1 - t) * 8;
    ctx.stroke();
    ctx.restore();

    // Highlight glint
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx - rx * 0.3, cy - ry * 0.3, rx * 0.12, ry * 0.08, -Math.PI / 4, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${0.6 * t})`;
    ctx.fill();
    ctx.restore();

  } else if (phase === 'hold') {
    if (img) drawImage(ctx, img, W, H);

  } else {
    // Exit: over-inflate then pop into droplets
    if (exitT < 0.15) {
      // Over-inflate
      const overT = exitT / 0.15;
      const r = maxR * (1 + overT * 0.08);
      if (img) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.clip();
        drawImage(ctx, img, W, H);
        ctx.restore();
      }
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(100,220,255,${0.8 - overT * 0.5})`;
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.restore();
    } else {
      // Pop — droplets scatter
      const popT = (exitT - 0.15) / 0.85;
      const dropCount = 40;
      for (let i = 0; i < dropCount; i++) {
        const angle = (i / dropCount) * Math.PI * 2;
        const speed = 80 + (i % 5) * 40;
        const dx = Math.cos(angle) * speed * popT;
        const dy = Math.sin(angle) * speed * popT + 200 * popT * popT; // gravity
        const size = (3 + (i % 4) * 2) * (1 - popT * 0.8);
        if (size < 0.5) continue;
        ctx.beginPath();
        ctx.ellipse(cx + dx, cy + dy, size, size * 1.4, angle, 0, Math.PI * 2);
        const colors = ['rgba(100,220,255,', 'rgba(200,100,255,', 'rgba(100,255,200,'];
        ctx.fillStyle = colors[i % 3] + `${(1 - popT) * 0.9})`;
        ctx.fill();
      }
    }
  }
}

// ── 03: Liquid Pour ─────────────────────────────────────────────────────────
function renderLiquid(c: TransitionCtx) {
  const { ctx, W, H, img, t, phase, exitT, accent } = c;

  ctx.fillStyle = '#06080f';
  ctx.fillRect(0, 0, W, H);

  if (phase === 'enter') {
    // Ink pours from top, spreading with wavy edge
    const fillH = H * easeInOutCubic(t);

    if (img && fillH > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(W, 0);
      ctx.lineTo(W, fillH);
      // Wavy bottom edge
      const waveAmp = 30 * Math.sin(t * Math.PI) * (1 - t * 0.5);
      for (let x = W; x >= 0; x -= 8) {
        const wave = Math.sin(x * 0.02 + t * 10) * waveAmp;
        ctx.lineTo(x, fillH + wave);
      }
      ctx.lineTo(0, fillH);
      ctx.closePath();
      ctx.clip();
      drawImage(ctx, img, W, H);
      ctx.restore();

      // Ink drip edge glow
      ctx.save();
      ctx.beginPath();
      for (let x = 0; x <= W; x += 8) {
        const wave = Math.sin(x * 0.02 + t * 10) * waveAmp;
        if (x === 0) ctx.moveTo(x, fillH + wave);
        else ctx.lineTo(x, fillH + wave);
      }
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 15;
      ctx.stroke();
      ctx.restore();
    }

    // Drip drops
    for (let i = 0; i < 8; i++) {
      const dropX = (W / 8) * i + W / 16;
      const dropProgress = Math.max(0, t - i * 0.08);
      if (dropProgress <= 0) continue;
      const dropY = fillH + dropProgress * 60;
      const dropSize = 6 * (1 - dropProgress * 0.8);
      if (dropSize < 0.5) continue;
      ctx.beginPath();
      ctx.ellipse(dropX, dropY, dropSize * 0.6, dropSize, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(123,140,222,0.8)`;
      ctx.fill();
    }

  } else if (phase === 'hold') {
    if (img) drawImage(ctx, img, W, H);

  } else {
    // Exit: liquid drains from bottom
    const drainH = H * easeInOutCubic(exitT);
    if (img) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, H - drainH);
      ctx.clip();
      drawImage(ctx, img, W, H);
      ctx.restore();
    }
    // Drain wave
    ctx.save();
    ctx.beginPath();
    const waveY = H - drainH;
    for (let x = 0; x <= W; x += 8) {
      const wave = Math.sin(x * 0.02 - exitT * 12) * 20 * (1 - exitT);
      if (x === 0) ctx.moveTo(x, waveY + wave);
      else ctx.lineTo(x, waveY + wave);
    }
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 10;
    ctx.stroke();
    ctx.restore();
  }
}

// ── 04: Glass Shatter ───────────────────────────────────────────────────────
interface Shard { points: [number, number][]; cx: number; cy: number; angle: number; dist: number; rotSpeed: number; }
let shards: Shard[] = [];
let shardsInit = false;

function generateShards(W: number, H: number): Shard[] {
  const result: Shard[] = [];
  const cx = W * 0.5, cy = H * 0.5;
  const count = 18;
  // Voronoi-ish: random points, build triangles from center
  const pts: [number, number][] = [];
  for (let i = 0; i < count; i++) {
    pts.push([Math.random() * W, Math.random() * H]);
  }
  // Simple triangle fan from center
  for (let i = 0; i < count; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % count];
    const scx = (a[0] + b[0] + cx) / 3;
    const scy = (a[1] + b[1] + cy) / 3;
    const dist = Math.sqrt((scx - cx) ** 2 + (scy - cy) ** 2);
    result.push({
      points: [a, b, [cx, cy]],
      cx: scx, cy: scy,
      angle: 0,
      dist,
      rotSpeed: (Math.random() - 0.5) * 4,
    });
  }
  return result;
}

function renderShatter(c: TransitionCtx) {
  const { ctx, W, H, img, t, phase, exitT, accent } = c;
  const cx = W * 0.5, cy = H * 0.5;

  ctx.fillStyle = '#080004';
  ctx.fillRect(0, 0, W, H);

  if (!shardsInit) {
    shards = generateShards(W, H);
    shardsInit = true;
  }

  if (phase === 'enter') {
    // Shards fall away to reveal image
    const fallT = easeInOutCubic(t);

    if (img) {
      // Draw full image underneath
      ctx.save();
      ctx.globalAlpha = t;
      drawImage(ctx, img, W, H);
      ctx.restore();
    }

    // Shards fly outward
    for (const shard of shards) {
      const dir = Math.atan2(shard.cy - cy, shard.cx - cx);
      const flyDist = shard.dist * fallT * 2.5;
      const tx2 = shard.cx + Math.cos(dir) * flyDist;
      const ty2 = shard.cy + Math.sin(dir) * flyDist;
      const rot = shard.rotSpeed * fallT * 2;

      ctx.save();
      ctx.translate(tx2, ty2);
      ctx.rotate(rot);
      ctx.translate(-shard.cx, -shard.cy);

      ctx.beginPath();
      ctx.moveTo(shard.points[0][0], shard.points[0][1]);
      for (let i = 1; i < shard.points.length; i++) {
        ctx.lineTo(shard.points[i][0], shard.points[i][1]);
      }
      ctx.closePath();

      if (img) {
        ctx.save();
        ctx.clip();
        ctx.globalAlpha = 1 - fallT;
        drawImage(ctx, img, W, H);
        ctx.restore();
      }

      ctx.strokeStyle = `rgba(200,180,255,${(1 - fallT) * 0.8})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    // Impact flash at center
    if (t < 0.15) {
      const flashT = t / 0.15;
      const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, 200 * flashT);
      grd.addColorStop(0, `rgba(255,255,255,${(1 - flashT) * 0.9})`);
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, H);
    }

  } else if (phase === 'hold') {
    if (img) drawImage(ctx, img, W, H);

  } else {
    // Exit: shards fly back together, then shatter outward
    if (img) drawImage(ctx, img, W, H);

    if (exitT > 0.5) {
      const shatterT = (exitT - 0.5) / 0.5;
      for (const shard of shards) {
        const dir = Math.atan2(shard.cy - cy, shard.cx - cx);
        const flyDist = shard.dist * easeInExpo(shatterT) * 3;
        const tx2 = shard.cx + Math.cos(dir) * flyDist;
        const ty2 = shard.cy + Math.sin(dir) * flyDist;
        const rot = shard.rotSpeed * shatterT * 3;

        ctx.save();
        ctx.translate(tx2, ty2);
        ctx.rotate(rot);
        ctx.translate(-shard.cx, -shard.cy);
        ctx.beginPath();
        ctx.moveTo(shard.points[0][0], shard.points[0][1]);
        for (let i = 1; i < shard.points.length; i++) {
          ctx.lineTo(shard.points[i][0], shard.points[i][1]);
        }
        ctx.closePath();
        ctx.save();
        ctx.clip();
        ctx.globalAlpha = 1 - shatterT;
        if (img) drawImage(ctx, img, W, H);
        ctx.restore();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }
    }
  }
}

// ── 05: Film Burn ───────────────────────────────────────────────────────────
function renderFilmBurn(c: TransitionCtx) {
  const { ctx, W, H, img, t, phase, exitT, accent } = c;
  const cx = W * 0.5, cy = H * 0.5;

  ctx.fillStyle = '#0c0800';
  ctx.fillRect(0, 0, W, H);

  if (phase === 'enter') {
    // Burn hole grows from center
    const maxR = Math.sqrt(W * W + H * H) * 0.6;
    const r = maxR * easeOutExpo(t);

    if (img && r > 5) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      drawImage(ctx, img, W, H);
      ctx.restore();
    }

    // Burn edge glow — orange/amber scorching
    if (r > 5) {
      const burnGrd = ctx.createRadialGradient(cx, cy, r * 0.85, cx, cy, r * 1.15);
      burnGrd.addColorStop(0, 'rgba(255,200,50,0)');
      burnGrd.addColorStop(0.4, `rgba(255,120,20,${0.7 * (1 - t * 0.5)})`);
      burnGrd.addColorStop(0.7, `rgba(200,60,0,${0.5 * (1 - t * 0.5)})`);
      burnGrd.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = burnGrd;
      ctx.fillRect(0, 0, W, H);

      // Char edge — dark irregular ring
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.02, 0, Math.PI * 2);
      ctx.arc(cx, cy, r * 0.98, 0, Math.PI * 2, true);
      ctx.fillStyle = `rgba(20,10,0,${0.8 * (1 - t)})`;
      ctx.fill();
      ctx.restore();
    }

    // Film grain overlay
    drawFilmGrain(ctx, W, H, 0.15 * (1 - t));

  } else if (phase === 'hold') {
    if (img) drawImage(ctx, img, W, H);
    drawFilmGrain(ctx, W, H, 0.06);

  } else {
    // Exit: burn from edges inward
    if (img) drawImage(ctx, img, W, H);

    const burnEdge = exitT * Math.max(W, H) * 0.7;
    // Vignette burn
    const burnGrd = ctx.createRadialGradient(cx, cy, Math.max(0, Math.sqrt(W * W + H * H) * 0.5 - burnEdge), cx, cy, Math.sqrt(W * W + H * H) * 0.55);
    burnGrd.addColorStop(0, 'rgba(0,0,0,0)');
    burnGrd.addColorStop(0.6, `rgba(180,80,10,${exitT * 0.6})`);
    burnGrd.addColorStop(0.85, `rgba(255,140,20,${exitT * 0.8})`);
    burnGrd.addColorStop(1, `rgba(10,5,0,${exitT})`);
    ctx.fillStyle = burnGrd;
    ctx.fillRect(0, 0, W, H);

    drawFilmGrain(ctx, W, H, 0.08 + exitT * 0.15);
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function drawImage(ctx: CanvasRenderingContext2D, img: HTMLImageElement, W: number, H: number) {
  const scale = Math.max(W / img.naturalWidth, H / img.naturalHeight);
  const sw = img.naturalWidth * scale;
  const sh = img.naturalHeight * scale;
  ctx.drawImage(img, (W - sw) / 2, (H - sh) / 2, sw, sh);
}

function drawIrisShape(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, rot: number, petals: number) {
  ctx.beginPath();
  for (let i = 0; i < petals; i++) {
    const angle = (i / petals) * Math.PI * 2 + rot;
    const nextAngle = ((i + 1) / petals) * Math.PI * 2 + rot;
    const midAngle = (angle + nextAngle) / 2;
    const innerR = r * 0.35;
    ctx.moveTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
    ctx.quadraticCurveTo(
      cx + Math.cos(midAngle) * innerR,
      cy + Math.sin(midAngle) * innerR,
      cx + Math.cos(nextAngle) * r,
      cy + Math.sin(nextAngle) * r
    );
  }
  ctx.closePath();
}

function drawFilmGrain(ctx: CanvasRenderingContext2D, W: number, H: number, intensity: number) {
  if (intensity < 0.01) return;
  const imageData = ctx.getImageData(0, 0, W, H);
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 255 * intensity;
    data[i] = Math.min(255, Math.max(0, data[i] + noise));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
  }
  ctx.putImageData(imageData, 0, 0);
}

// Easing functions
function easeOutExpo(t: number) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }
function easeInExpo(t: number) { return t === 0 ? 0 : Math.pow(2, 10 * t - 10); }
function easeInOutCubic(t: number) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function elasticOut(t: number) {
  const c4 = (2 * Math.PI) / 3;
  return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
}

// ─── Main Component ───────────────────────────────────────────────────────────

interface ProjectTheatreProps {
  onEnter?: () => void;
  onLeave?: () => void;
}

export default function ProjectTheatre({ onEnter, onLeave }: ProjectTheatreProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(PROJECTS.map(() => null));
  const rafRef = useRef<number>(0);
  const timeRef = useRef(0);
  const lastTimeRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(-1);
  const [infoVisible, setInfoVisible] = useState(false);
  const [currentProject, setCurrentProject] = useState(PROJECTS[0]);
  const scrollStateRef = useRef({ idx: -1, t: 0, phase: 'enter' as 'enter' | 'hold' | 'exit', exitT: 0 });

  // Preload images
  useEffect(() => {
    PROJECTS.forEach((p, i) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = p.image;
      img.onload = () => { imagesRef.current[i] = img; };
    });
  }, []);

  // Scroll handler
  const handleScroll = useCallback(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const rect = wrapper.getBoundingClientRect();
    const totalH = wrapper.offsetHeight - window.innerHeight;
    const scrolled = -rect.top;

    if (scrolled < 0) {
      if (scrollStateRef.current.idx !== -1) {
        scrollStateRef.current = { idx: -1, t: 0, phase: 'enter', exitT: 0 };
        setActiveIdx(-1);
        onLeave?.();
      }
      return;
    }
    // Past the end — keep last project visible in exit state
    if (scrolled > totalH) {
      scrollStateRef.current = { idx: N - 1, t: 1, phase: 'exit', exitT: 1 };
      return;
    }

    const actH = (ACT_HEIGHT / 100) * window.innerHeight;
    const rawIdx = Math.floor(scrolled / actH);
    const clampedIdx = Math.min(Math.max(0, rawIdx), N - 1);
    const actProgress = Math.min(1, (scrolled - clampedIdx * actH) / actH);

    // Determine phase
    let phase: 'enter' | 'hold' | 'exit' = 'hold';
    let t = 0, exitT = 0;

    if (actProgress < 0.3) {
      phase = 'enter';
      t = actProgress / 0.3;
    } else if (actProgress < 0.72) {
      phase = 'hold';
      t = 1;
    } else {
      phase = 'exit';
      t = 1;
      exitT = (actProgress - 0.72) / 0.28;
    }

    scrollStateRef.current = { idx: clampedIdx, t, phase, exitT };

    if (clampedIdx !== activeIdx) {
      setActiveIdx(clampedIdx);
      setCurrentProject(PROJECTS[clampedIdx]);
      setInfoVisible(false);
      setTimeout(() => setInfoVisible(true), 400);
      if (clampedIdx === 0) onEnter?.();
    }
  }, [activeIdx, onEnter, onLeave]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      shardsInit = false; // re-generate shards on resize
      irisParticlesInit = false;
    };
    resize();
    window.addEventListener('resize', resize);

    const render = (ts: number) => {
      const dt = Math.min(ts - lastTimeRef.current, 33);
      lastTimeRef.current = ts;
      timeRef.current += dt * 0.001;

      const { idx, t, phase, exitT } = scrollStateRef.current;
      const W = canvas.width, H = canvas.height;

      if (idx < 0 || idx >= N) {
        ctx.clearRect(0, 0, W, H);
        rafRef.current = requestAnimationFrame(render);
        return;
      }

      const project = PROJECTS[idx];
      if (!project) {
        ctx.clearRect(0, 0, W, H);
        rafRef.current = requestAnimationFrame(render);
        return;
      }
      const img = imagesRef.current[idx];

      const tc: TransitionCtx = {
        ctx, W, H, img: img ?? null,
        t: Math.min(1, Math.max(0, t)),
        phase,
        exitT: Math.min(1, Math.max(0, exitT)),
        accent: project.accent,
        seed: idx,
      };

      switch (project.transition) {
        case 'iris':     renderIris(tc); break;
        case 'bubble':   renderBubble(tc); break;
        case 'liquid':   renderLiquid(tc); break;
        case 'shatter':  renderShatter(tc); break;
        case 'filmburn': renderFilmBurn(tc); break;
      }

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const proj = currentProject;

  return (
    <div
      ref={wrapperRef}
      id="projects"
      style={{ height: `${ACT_HEIGHT * N}vh`, position: 'relative' }}
    >
      {/* Sticky stage */}
      <div
        ref={stageRef}
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden',
          background: activeIdx >= 0 ? PROJECTS[activeIdx]?.bg ?? '#000' : 'transparent',
          transition: 'background 0.6s',
          zIndex: 30,
        }}
      >
        {/* Transition canvas */}
        <canvas
          ref={canvasRef}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            display: activeIdx >= 0 ? 'block' : 'none',
          }}
        />

        {/* Project info overlay */}
        {activeIdx >= 0 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 10,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: '3rem 4rem',
              background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 40%, transparent 70%)',
              pointerEvents: 'none',
            }}
          >
            {/* Progress dots */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                right: '2.5rem',
                transform: 'translateY(-50%)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
                pointerEvents: 'auto',
              }}
            >
              {PROJECTS.map((p, i) => (
                <div
                  key={p.id}
                  style={{
                    width: i === activeIdx ? 8 : 5,
                    height: i === activeIdx ? 8 : 5,
                    borderRadius: '50%',
                    background: i === activeIdx ? proj.accent : 'rgba(255,255,255,0.3)',
                    transition: 'all 0.4s',
                    boxShadow: i === activeIdx ? `0 0 8px ${proj.accent}` : 'none',
                  }}
                />
              ))}
            </div>

            {/* Bottom info */}
            <div
              style={{
                opacity: infoVisible ? 1 : 0,
                transform: infoVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              {/* Label row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '0.75rem' }}>
                <span
                  className="label-text"
                  style={{
                    color: proj.accent,
                    background: `rgba(0,0,0,0.4)`,
                    padding: '0.25rem 0.7rem',
                    borderRadius: '2px',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  {proj.category}
                </span>
                <span className="label-text" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {proj.year}
                </span>
                <span className="label-text" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {proj.id} / 0{N}
                </span>
              </div>

              {/* Title */}
              <h2
                className="display-text"
                style={{
                  fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
                  color: '#ffffff',
                  lineHeight: 1.0,
                  textShadow: '0 2px 30px rgba(0,0,0,0.5)',
                  marginBottom: '0.75rem',
                }}
              >
                {proj.title}
                <br />
                <span style={{ fontStyle: 'italic', fontWeight: 300, fontSize: '0.75em', color: 'rgba(255,255,255,0.7)' }}>
                  {proj.subtitle}
                </span>
              </h2>

              {/* Description */}
              <p
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 300,
                  fontSize: '0.95rem',
                  color: 'rgba(255,255,255,0.7)',
                  maxWidth: '50ch',
                  lineHeight: 1.65,
                  marginBottom: '1.25rem',
                }}
              >
                {proj.description}
              </p>

              {/* Tags */}
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {proj.tags.map(tag => (
                  <span
                    key={tag}
                    className="label-text"
                    style={{
                      padding: '0.25rem 0.65rem',
                      border: `1px solid ${proj.accent}55`,
                      borderRadius: '2px',
                      color: proj.accent,
                      background: `${proj.accent}15`,
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Scroll hint */}
        {activeIdx >= 0 && (
          <div
            style={{
              position: 'absolute',
              bottom: '2rem',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.4rem',
              opacity: 0.5,
              pointerEvents: 'none',
            }}
          >
            <span className="label-text" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.6rem' }}>
              Scroll to explore
            </span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3v10M4 9l4 4 4-4" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
