/**
 * GrassCanvas — Child-drawing aesthetic grass field
 * Design: Luminous Naturalism × Storybook Illustration
 *
 * Visual language:
 * - Chunky, rounded grass blades — like a child drew them with a thick crayon
 * - Each blade has a dark outline stroke for that hand-drawn feel
 * - Bright, saturated, joyful color palette (lime, emerald, mint, chartreuse)
 * - Slight wobble/imperfection in blade shapes
 * - Cute little flower accents scattered in the field
 * - Fluffy cartoon clouds in a bright cerulean sky
 * - Mouse wind still works — blades lean away from cursor
 */

import { useEffect, useRef, useCallback } from 'react';

interface GrassBlade {
  x: number;
  baseY: number;
  height: number;
  width: number;
  angle: number;
  velocity: number;
  targetAngle: number;
  fillColor: string;
  highlightColor: string;
  layer: number;
  phase: number;
  swayAmp: number;
  shapeVariant: number; // 0=round tip, 1=pointy round, 2=wide leaf, 3=clover-ish
  wobble: number; // slight asymmetry
}

interface Flower {
  x: number;
  y: number;
  size: number;
  petalColor: string;
  centerColor: string;
  stemHeight: number;
  phase: number;
  layer: number;
}

// Beautiful, vibrant child-drawing palette
const BLADE_PALETTES = [
  // Back layer — slightly muted but still bright
  { fill: '#5bbf4a', highlight: '#7dd96a' },
  { fill: '#4aab3e', highlight: '#6dcc5f' },
  { fill: '#52c445', highlight: '#78db68' },
  { fill: '#3da832', highlight: '#60cc52' },
  // Mid layer — vivid greens
  { fill: '#3ecf52', highlight: '#65e87a' },
  { fill: '#2ec44a', highlight: '#55e070' },
  { fill: '#48d45e', highlight: '#70ec82' },
  { fill: '#36c84e', highlight: '#5ce072' },
  // Front layer — brightest, warmest
  { fill: '#2ecc5a', highlight: '#58e87e' },
  { fill: '#22c450', highlight: '#50e078' },
  { fill: '#3ad460', highlight: '#64ec86' },
  { fill: '#28d455', highlight: '#54ec7e' },
  // Accent — yellow-green for variety
  { fill: '#7acc2a', highlight: '#9ae048' },
  { fill: '#6ec422', highlight: '#90dc40' },
];

const FLOWER_CONFIGS = [
  { petal: '#ff6b9d', center: '#ffdd57' }, // pink
  { petal: '#ff9f43', center: '#fff176' }, // orange
  { petal: '#a29bfe', center: '#fdcb6e' }, // lavender
  { petal: '#fd79a8', center: '#ffeaa7' }, // rose
  { petal: '#ffffff', center: '#fdcb6e' }, // white daisy
  { petal: '#74b9ff', center: '#fff176' }, // blue
];

function createBlade(
  canvasWidth: number,
  canvasHeight: number,
  layer: number,
  index: number,
  total: number
): GrassBlade {
  const groundY = canvasHeight * 0.64;
  const spread = canvasWidth / total;
  const x = index * spread + (Math.random() - 0.5) * spread * 1.5;

  // Height: chunky and varied — child drawings have uneven heights
  const hBases = [0.14, 0.22, 0.32];
  const hRanges = [0.10, 0.14, 0.18];
  const height = (canvasHeight - groundY) * (hBases[layer] + Math.random() * hRanges[layer]) * 1.4;

  // Width: MUCH wider than realistic — chunky crayon look
  const wBases = [8, 13, 18];
  const width = wBases[layer] + Math.random() * wBases[layer] * 0.7;

  // Pick palette
  const paletteRanges = [[0, 4], [4, 8], [8, 14]];
  const [pStart, pEnd] = paletteRanges[layer];
  const p = BLADE_PALETTES[pStart + Math.floor(Math.random() * (pEnd - pStart))];

  return {
    x,
    baseY: groundY + Math.random() * (canvasHeight - groundY) * 0.06,
    height,
    width,
    angle: (Math.random() - 0.5) * 0.12,
    velocity: 0,
    targetAngle: 0,
    fillColor: p.fill,
    highlightColor: p.highlight,
    layer,
    phase: Math.random() * Math.PI * 2,
    swayAmp: 0.04 + Math.random() * 0.05,
    shapeVariant: Math.floor(Math.random() * 4),
    wobble: (Math.random() - 0.5) * 0.15,
  };
}

function createFlower(
  canvasWidth: number,
  canvasHeight: number,
  layer: number
): Flower {
  const groundY = canvasHeight * 0.64;
  const cfg = FLOWER_CONFIGS[Math.floor(Math.random() * FLOWER_CONFIGS.length)];
  return {
    x: Math.random() * canvasWidth,
    y: groundY + Math.random() * (canvasHeight - groundY) * 0.04,
    size: 6 + Math.random() * 10,
    petalColor: cfg.petal,
    centerColor: cfg.center,
    stemHeight: 20 + Math.random() * 40,
    phase: Math.random() * Math.PI * 2,
    layer,
  };
}

/**
 * Draw a chunky, child-style grass blade
 * Rounded tip, thick body, dark outline stroke
 */
function drawBlade(
  ctx: CanvasRenderingContext2D,
  blade: GrassBlade,
  scrollProgress: number,
  t: number
) {
  const { x, baseY, height, width, angle, fillColor, highlightColor, shapeVariant, wobble } = blade;

  const scale = Math.max(0, 1 - scrollProgress * 4);
  const h = height * scale;
  if (h < 4) return;

  const lean = (angle + wobble * 0.3) * h * 0.65;
  const tipX = x + lean;
  const tipY = baseY - h;

  // Control points — exaggerated curve for chunky feel
  const cp1x = x + lean * 0.15 + Math.sin(t * 0.5 + blade.phase) * 2;
  const cp1y = baseY - h * 0.3;
  const cp2x = x + lean * 0.6;
  const cp2y = baseY - h * 0.72;

  const halfW = width / 2;
  const tipW = width * 0.18; // narrow at tip

  ctx.save();

  // ── Draw blade shape based on variant ──
  ctx.beginPath();

  if (shapeVariant === 0) {
    // Round-tipped blade — most child-like
    ctx.moveTo(x - halfW, baseY);
    ctx.bezierCurveTo(cp1x - halfW * 0.9, cp1y, cp2x - tipW * 1.2, cp2y, tipX - tipW, tipY + h * 0.08);
    // Rounded tip arc
    ctx.quadraticCurveTo(tipX, tipY - h * 0.04, tipX + tipW, tipY + h * 0.08);
    ctx.bezierCurveTo(cp2x + tipW * 1.2, cp2y, cp1x + halfW * 0.9, cp1y, x + halfW, baseY);

  } else if (shapeVariant === 1) {
    // Wide leaf — like a cartoon grass blade
    ctx.moveTo(x - halfW * 1.1, baseY);
    ctx.bezierCurveTo(cp1x - halfW, cp1y, cp2x - tipW, cp2y, tipX, tipY);
    ctx.bezierCurveTo(cp2x + tipW, cp2y, cp1x + halfW, cp1y, x + halfW * 1.1, baseY);

  } else if (shapeVariant === 2) {
    // Slightly wavy wide blade
    ctx.moveTo(x - halfW, baseY);
    ctx.bezierCurveTo(
      cp1x - halfW * 0.8 + Math.sin(t + blade.phase) * 3, cp1y,
      cp2x - tipW * 0.8, cp2y,
      tipX - tipW * 0.5, tipY + h * 0.05
    );
    ctx.quadraticCurveTo(tipX, tipY - h * 0.03, tipX + tipW * 0.5, tipY + h * 0.05);
    ctx.bezierCurveTo(
      cp2x + tipW * 0.8, cp2y,
      cp1x + halfW * 0.8 - Math.sin(t + blade.phase) * 3, cp1y,
      x + halfW, baseY
    );

  } else {
    // Chubby round blade — very child-like
    ctx.moveTo(x - halfW * 1.2, baseY);
    ctx.bezierCurveTo(cp1x - halfW * 1.1, cp1y * 0.9, cp2x - tipW * 1.5, cp2y, tipX - tipW, tipY + h * 0.1);
    ctx.arc(tipX, tipY + h * 0.08, tipW * 1.2, Math.PI, 0, false);
    ctx.bezierCurveTo(cp2x + tipW * 1.5, cp2y, cp1x + halfW * 1.1, cp1y * 0.9, x + halfW * 1.2, baseY);
  }

  ctx.closePath();

  // Fill with gradient
  const grad = ctx.createLinearGradient(x - halfW, baseY, tipX, tipY);
  grad.addColorStop(0, fillColor);
  grad.addColorStop(0.5, fillColor);
  grad.addColorStop(1, highlightColor);
  ctx.fillStyle = grad;
  ctx.fill();

  // Dark outline — the key to child-drawing look
  ctx.strokeStyle = 'rgba(20, 80, 20, 0.55)';
  ctx.lineWidth = Math.max(1, width * 0.12);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();

  // Highlight streak — left side bright line
  ctx.beginPath();
  ctx.moveTo(x - halfW * 0.3, baseY - h * 0.08);
  ctx.bezierCurveTo(
    cp1x - halfW * 0.4, cp1y + h * 0.05,
    cp2x - tipW * 0.8, cp2y + h * 0.05,
    tipX - tipW * 0.6, tipY + h * 0.12
  );
  ctx.strokeStyle = `rgba(255, 255, 255, 0.35)`;
  ctx.lineWidth = Math.max(1, width * 0.08);
  ctx.stroke();

  ctx.restore();
}

/**
 * Draw a cute cartoon flower
 */
function drawFlower(
  ctx: CanvasRenderingContext2D,
  flower: Flower,
  scrollProgress: number,
  t: number
) {
  const scale = Math.max(0, 1 - scrollProgress * 4);
  if (scale < 0.05) return;

  const { x, y, size, petalColor, centerColor, stemHeight, phase } = flower;
  const sway = Math.sin(t * 0.8 + phase) * 0.08;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(sway);
  ctx.scale(scale, scale);

  // Stem
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(size * 0.3, -stemHeight * 0.5, 0, -stemHeight);
  ctx.strokeStyle = '#3a9e3a';
  ctx.lineWidth = Math.max(2, size * 0.25);
  ctx.lineCap = 'round';
  ctx.stroke();

  // Petals — 5 rounded petals
  ctx.translate(0, -stemHeight);
  const petalCount = 5;
  for (let i = 0; i < petalCount; i++) {
    const angle = (i / petalCount) * Math.PI * 2 - Math.PI / 2;
    const px = Math.cos(angle) * size * 0.9;
    const py = Math.sin(angle) * size * 0.9;
    ctx.beginPath();
    ctx.ellipse(px, py, size * 0.55, size * 0.4, angle, 0, Math.PI * 2);
    ctx.fillStyle = petalColor;
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.18)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Center circle
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.42, 0, Math.PI * 2);
  ctx.fillStyle = centerColor;
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.2)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Center dot texture
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.18, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.fill();

  ctx.restore();
}

/**
 * Draw a fluffy cartoon cloud
 */
function drawCloud(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  alpha: number
) {
  if (alpha < 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;

  const puffs: [number, number, number][] = [
    [0, 0, 1.0],
    [scale * 0.55, -scale * 0.15, 0.82],
    [-scale * 0.52, -scale * 0.1, 0.78],
    [scale * 0.28, -scale * 0.32, 0.72],
    [-scale * 0.25, -scale * 0.28, 0.68],
    [scale * 0.05, -scale * 0.38, 0.65],
  ];

  // Shadow
  ctx.shadowColor = 'rgba(100, 160, 200, 0.15)';
  ctx.shadowBlur = 15;

  for (const [ox, oy, r] of puffs) {
    ctx.beginPath();
    ctx.arc(cx + ox, cy + oy, scale * r * 0.55, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  }

  // Outline
  ctx.shadowBlur = 0;
  for (const [ox, oy, r] of puffs) {
    ctx.beginPath();
    ctx.arc(cx + ox, cy + oy, scale * r * 0.55, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(180, 210, 230, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  ctx.restore();
}

interface GrassCanvasProps {
  scrollProgress: number;
}

export default function GrassCanvas({ scrollProgress }: GrassCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bladesRef = useRef<GrassBlade[]>([]);
  const flowersRef = useRef<Flower[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef<number>(0);
  const timeRef = useRef(0);
  const lastTimeRef = useRef(0);
  const scrollRef = useRef(scrollProgress);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  const initScene = useCallback((width: number, height: number) => {
    const blades: GrassBlade[] = [];
    // Fewer blades since they're wider — child drawings aren't too dense
    const counts = [
      Math.floor(width / 28),  // back — sparse
      Math.floor(width / 20),  // mid
      Math.floor(width / 14),  // front — denser
    ];
    for (let layer = 0; layer < 3; layer++) {
      for (let i = 0; i < counts[layer]; i++) {
        blades.push(createBlade(width, height, layer, i, counts[layer]));
      }
    }
    bladesRef.current = blades;

    // Flowers — scattered in mid and front layers
    const flowers: Flower[] = [];
    const flowerCount = Math.floor(width / 120);
    for (let i = 0; i < flowerCount; i++) {
      flowers.push(createFlower(width, height, Math.random() > 0.5 ? 1 : 2));
    }
    flowersRef.current = flowers;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initScene(canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    const STIFFNESS = 0.036;
    const DAMPING = 0.74;
    const MOUSE_R = 200;
    const MOUSE_F = 1.4;
    const WIND_SPEED = 0.00055;

    const animate = (ts: number) => {
      const dt = Math.min(ts - lastTimeRef.current, 33);
      lastTimeRef.current = ts;
      timeRef.current += dt * WIND_SPEED;
      const t = timeRef.current;
      const sp = scrollRef.current;

      const W = canvas.width;
      const H = canvas.height;
      const groundY = H * 0.64;

      ctx.clearRect(0, 0, W, H);

      // ── Sky ──
      const skyAlpha = Math.max(0, 1 - sp * 5);

      if (skyAlpha > 0.01) {
        // Bright, cheerful sky — like a child's painting
        const skyGrad = ctx.createLinearGradient(0, 0, 0, groundY);
        skyGrad.addColorStop(0, `rgba(64, 156, 220, ${skyAlpha})`);
        skyGrad.addColorStop(0.45, `rgba(100, 185, 235, ${skyAlpha})`);
        skyGrad.addColorStop(0.85, `rgba(175, 220, 245, ${skyAlpha})`);
        skyGrad.addColorStop(1, `rgba(215, 238, 250, ${skyAlpha})`);
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, W, groundY);

        // Sun — big, cheerful, top-right
        const sunX = W * 0.82;
        const sunY = H * 0.1;
        const sunR = Math.min(W, H) * 0.065;

        // Sun glow
        const sunGlow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunR * 2.5);
        sunGlow.addColorStop(0, `rgba(255, 240, 100, ${skyAlpha * 0.4})`);
        sunGlow.addColorStop(1, 'rgba(255,240,100,0)');
        ctx.fillStyle = sunGlow;
        ctx.fillRect(0, 0, W, groundY);

        // Sun body
        ctx.beginPath();
        ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 220, 50, ${skyAlpha})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(240, 180, 20, ${skyAlpha * 0.6})`;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Sun rays — cute short rays
        ctx.save();
        ctx.globalAlpha = skyAlpha * 0.7;
        ctx.strokeStyle = 'rgba(255, 220, 50, 0.8)';
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        for (let i = 0; i < 8; i++) {
          const angle = (i / 8) * Math.PI * 2;
          const r1 = sunR * 1.3;
          const r2 = sunR * 1.75;
          ctx.beginPath();
          ctx.moveTo(sunX + Math.cos(angle) * r1, sunY + Math.sin(angle) * r1);
          ctx.lineTo(sunX + Math.cos(angle) * r2, sunY + Math.sin(angle) * r2);
          ctx.stroke();
        }
        ctx.restore();

        // Fluffy cartoon clouds
        const cloudDrift = Math.sin(t * 0.15) * 8;
        drawCloud(ctx, W * 0.18 + cloudDrift, H * 0.12, 55, skyAlpha * 0.95);
        drawCloud(ctx, W * 0.5 + cloudDrift * 0.6, H * 0.08, 42, skyAlpha * 0.88);
        drawCloud(ctx, W * 0.72 - cloudDrift * 0.4, H * 0.16, 35, skyAlpha * 0.82);
      }

      // ── Ground ──
      const groundAlpha = Math.max(0, 1 - sp * 4);
      if (groundAlpha > 0.01) {
        // Bright green ground — child-drawing style
        const groundGrad = ctx.createLinearGradient(0, groundY, 0, H);
        groundGrad.addColorStop(0, `rgba(38, 160, 55, ${groundAlpha})`);
        groundGrad.addColorStop(0.4, `rgba(28, 130, 42, ${groundAlpha})`);
        groundGrad.addColorStop(1, `rgba(18, 90, 28, ${groundAlpha})`);
        ctx.fillStyle = groundGrad;
        ctx.fillRect(0, groundY, W, H - groundY);

        // Ground outline — child drawings have a thick ground line
        ctx.beginPath();
        ctx.moveTo(0, groundY);
        ctx.lineTo(W, groundY);
        ctx.strokeStyle = `rgba(20, 100, 30, ${groundAlpha * 0.5})`;
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      // ── Physics update ──
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      for (const blade of bladesRef.current) {
        const freq = 0.6 + blade.layer * 0.28;
        const ambient =
          Math.sin(t * freq + blade.phase) * blade.swayAmp +
          Math.sin(t * freq * 1.85 + blade.phase * 1.4) * blade.swayAmp * 0.28;

        const dx = blade.x - mx;
        const dy = blade.baseY - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        let mouseWind = 0;
        if (dist < MOUSE_R) {
          const s = (1 - dist / MOUSE_R) ** 2;
          mouseWind = (dx < 0 ? -1 : 1) * -s * MOUSE_F * (0.7 + blade.layer * 0.4);
        }

        blade.targetAngle = ambient + mouseWind;
        const spring = (blade.targetAngle - blade.angle) * STIFFNESS;
        blade.velocity = blade.velocity * DAMPING + spring;
        blade.angle += blade.velocity;
      }

      // ── Draw by layer ──
      for (let layer = 0; layer < 3; layer++) {
        // Draw flowers behind front blades
        if (layer === 1) {
          for (const flower of flowersRef.current) {
            if (flower.layer === 1) drawFlower(ctx, flower, sp, t);
          }
        }
        if (layer === 2) {
          for (const flower of flowersRef.current) {
            if (flower.layer === 2) drawFlower(ctx, flower, sp, t);
          }
        }

        for (const blade of bladesRef.current) {
          if (blade.layer !== layer) continue;
          drawBlade(ctx, blade, sp, t);
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [initScene]);

  return (
    <canvas
      ref={canvasRef}
      id="grass-canvas"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        display: 'block',
      }}
    />
  );
}
