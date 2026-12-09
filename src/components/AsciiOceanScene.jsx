import { useEffect, useRef } from 'react';

// ปะการัง ASCII 11 แบบ
const CORAL_SHAPES = {
  coralBranch: [
    '     (   )     (   )     ',
    '    (  )(  )   (  )(  )    ',
    '     \\(    )\\ /(    )/     ',
    '      \\(    v    )/      ',
    '       |   ( )   |       ',
    '       |  _|_|_  |       ',
    '      _|_________|_      ',
  ],
  coralFan: [
    '      *    .    *      ',
    '    (   ) (   ) (   )  ',
    '   (  )(  )(  )(  )(  )',
    '    \\  /  \\ /  \\  /   ',
    '     \\/    V    \\/    ',
    '     _|_________|_     ',
  ],
  coralTall: [
    '      ~     ~      ',
    '     ( )   ( )     ',
    '      \\     /      ',
    '     ( ) ( ) ( )   ',
    '      \\   |   /    ',
    '       |  |  |     ',
    '      _|__|__|_    ',
  ],
  coralStaghorn: [
    '   \\   /     \\   /   ',
    '    \\ /   ^   \\ /    ',
    '     v  (   )  v     ',
    '    / \\  | |  / \\    ',
    '   /   \\_|_|_/   \\   ',
    '  /_____|___|_____\\  ',
  ],
  coralBloom: [
    '     .  *  .  *  .     ',
    '   (  )(  )(  )(  )    ',
    '    \\  (  o  )  /      ',
    '     \\/ \\   / \\/       ',
    '      |  | |  |        ',
    '     _|__|_|__|__      ',
  ],
  coralBubble: [
    '     (o)   (o)   (o)   ',
    '   (o)  (o) (o)  (o)   ',
    '    \\    (o o)    /    ',
    '     \\    | |    /     ',
    '      \\___|_|___/      ',
    '     ___________       ',
  ],
  coralArch: [
    '       .-~~~-.         ',
    '     ./ (   ) \\.       ',
    '    /  (     )  \\      ',
    '   |   |  |  |   |     ',
    '   |___|__|__|___|     ',
  ],
  coralSpiral: [
    '      @     @          ',
    '     ( )   ( )         ',
    '      ) ( ( )          ',
    '     (   ) (           ',
    '      \\ /   \\          ',
    '      _|_____|_        ',
  ],
  coralBush: [
    '   +   +   +   +   +   ',
    '  ( ) ( ) ( ) ( ) ( )  ',
    '   \\   /   |   \\   /   ',
    '    \\_/____|____\\_/    ',
    '   _______________     ',
  ],
  coralStar: [
    '       \\   *   /       ',
    '        \\ ( ) /        ',
    '     ----( * )----     ',
    '        / ( ) \\        ',
    '       /   |   \\       ',
    '      _____|_____      ',
  ],
  coralTwig: [
    '        \\  |  /        ',
    '         \\ | /         ',
    '          \\|/          ',
    '           |           ',
    '          _|_          ',
    '         /___\\         ',
  ],
};

// หันขวา (หัวอยู่ทางขวา หางอยู่ทางซ้าย)
const FISH_RIGHT = [
  '><((((\'>',
  '><*)))>',
  '><))°>',
  '><(((°>',
  '~><\'>',
  '><))°>',
];

// หันซ้าย (หัวอยู่ทางซ้าย หางอยู่ทางขวา)
const FISH_LEFT = [
  '<\'))))><',
  '<((((*><',
  '><(((°<',
  '<\'><~',
  '<°(((><',
  '<°((><',
];

const GLOW_CORAL_PALETTE = [
  { core: 'rgba(103, 232, 249, 1)',   halo: 'rgba(34, 211, 238, 0.35)' },
  { core: 'rgba(244, 114, 182, 1)',   halo: 'rgba(236, 72, 153, 0.32)' },
  { core: 'rgba(52, 211, 153, 1)',    halo: 'rgba(16, 185, 129, 0.32)' },
  { core: 'rgba(192, 132, 252, 1)',   halo: 'rgba(168, 85, 247, 0.32)' },
  { core: 'rgba(253, 224, 71, 0.98)', halo: 'rgba(250, 204, 21, 0.28)' },
  { core: 'rgba(129, 140, 248, 1)',   halo: 'rgba(99, 102, 241, 0.32)' },
];

const KELP_PALETTE = [
  'rgba(52, 211, 153, 0.92)',
  'rgba(45, 212, 191, 0.9)',
  'rgba(110, 231, 183, 0.9)',
];

const CORAL_KEYS = Object.keys(CORAL_SHAPES);

export default function AsciiOceanScene({ lampOn = false, className = '' }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  // เก็บสถานะ lampOn ล่าสุดไว้ใน ref เพื่อไม่ให้รีเซ็ตตำแหน่งปลาเมื่อเปิด-ปิดไฟ
  const lampOnRef = useRef(lampOn);

  useEffect(() => {
    lampOnRef.current = lampOn;
  }, [lampOn]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = 0;
    let height = 0;
    let coralItems = [];
    let kelpStrands = [];
    let fishList = [];
    let bubbles = [];

    const initScene = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const bottomY = height - 8;
      const clampX = (ratio) => Math.max(50, Math.min(width - 50, width * ratio));

      const baseLayout = [
        { rx: 0.10, yOff: 12, scale: 1.45, depth: 0, kind: 'coralTall',     paletteIdx: 3 },
        { rx: 0.25, yOff: 14, scale: 1.4,  depth: 0, kind: 'coralStaghorn', paletteIdx: 0 },
        { rx: 0.42, yOff: 12, scale: 1.45, depth: 0, kind: 'coralBranch',   paletteIdx: 5 },
        { rx: 0.58, yOff: 14, scale: 1.4,  depth: 0, kind: 'coralTall',     paletteIdx: 2 },
        { rx: 0.75, yOff: 12, scale: 1.45, depth: 0, kind: 'coralStaghorn', paletteIdx: 1 },
        { rx: 0.90, yOff: 12, scale: 1.4,  depth: 0, kind: 'coralBranch',   paletteIdx: 3 },

        { rx: 0.05, yOff: 2,  scale: 1.25, depth: 1, kind: 'coralFan',      paletteIdx: 1 },
        { rx: 0.12, yOff: 0,  scale: 1.3,  depth: 1, kind: 'coralBranch',   paletteIdx: 0 },
        { rx: 0.19, yOff: 2,  scale: 1.25, depth: 1, kind: 'coralBubble',   paletteIdx: 2 },
        { rx: 0.26, yOff: 0,  scale: 1.3,  depth: 1, kind: 'coralBloom',    paletteIdx: 1 },
        { rx: 0.33, yOff: 2,  scale: 1.25, depth: 1, kind: 'coralArch',     paletteIdx: 4 },
        { rx: 0.40, yOff: 0,  scale: 1.3,  depth: 1, kind: 'coralSpiral',   paletteIdx: 5 },
        { rx: 0.48, yOff: 2,  scale: 1.25, depth: 1, kind: 'coralBush',     paletteIdx: 2 },
        { rx: 0.55, yOff: 0,  scale: 1.3,  depth: 1, kind: 'coralStar',     paletteIdx: 3 },
        { rx: 0.62, yOff: 2,  scale: 1.25, depth: 1, kind: 'coralTwig',     paletteIdx: 0 },
        { rx: 0.70, yOff: 0,  scale: 1.3,  depth: 1, kind: 'coralFan',      paletteIdx: 4 },
        { rx: 0.77, yOff: 2,  scale: 1.25, depth: 1, kind: 'coralBloom',    paletteIdx: 1 },
        { rx: 0.84, yOff: 0,  scale: 1.3,  depth: 1, kind: 'coralBubble',   paletteIdx: 0 },
        { rx: 0.93, yOff: 2,  scale: 1.25, depth: 1, kind: 'coralStar',     paletteIdx: 2 },

        { rx: 0.08, yOff: -2, scale: 1.08, depth: 2, kind: 'coralBubble',   paletteIdx: 2 },
        { rx: 0.22, yOff: -2, scale: 1.05, depth: 2, kind: 'coralArch',     paletteIdx: 4 },
        { rx: 0.36, yOff: -2, scale: 1.08, depth: 2, kind: 'coralSpiral',   paletteIdx: 0 },
        { rx: 0.51, yOff: -2, scale: 1.05, depth: 2, kind: 'coralBloom',    paletteIdx: 1 },
        { rx: 0.66, yOff: -2, scale: 1.08, depth: 2, kind: 'coralBush',     paletteIdx: 4 },
        { rx: 0.80, yOff: -2, scale: 1.05, depth: 2, kind: 'coralStaghorn', paletteIdx: 3 },
        { rx: 0.94, yOff: -2, scale: 1.08, depth: 2, kind: 'coralTwig',     paletteIdx: 0 },
      ];

      coralItems = baseLayout
        .map((item, idx) => {
          const lines =
            CORAL_SHAPES[item.kind] || CORAL_SHAPES[CORAL_KEYS[idx % CORAL_KEYS.length]];
          const palette = GLOW_CORAL_PALETTE[item.paletteIdx % GLOW_CORAL_PALETTE.length];
          const fontSize = Math.max(11, Math.round(13 * item.scale));
          const rowStep = Math.max(12, Math.round(14 * item.scale));

          return {
            x: clampX(item.rx),
            y: bottomY - item.yOff,
            lines,
            palette,
            depth: item.depth,
            fontSize,
            rowStep,
            phase: idx * 0.85,
          };
        })
        .sort((a, b) => a.depth - b.depth);

      const kelpCount = Math.max(13, Math.floor(width / 80));
      kelpStrands = Array.from({ length: kelpCount }, (_, i) => {
        const ratio = i / Math.max(1, kelpCount - 1);
        const isEdge = ratio < 0.14 || ratio > 0.86;
        const heightChars = isEdge ? 12 + (i % 4) * 3 : 6 + (i % 5) * 2;
        const chars = Array.from({ length: heightChars }, (__, k) => {
          if (k === heightChars - 1) return '~';
          return k % 2 === 0 ? '(' : ')';
        });

        return {
          x: Math.max(26, Math.min(width - 26, width * (0.03 + ratio * 0.94))),
          baseY: bottomY - 2,
          chars,
          fontSize: isEdge ? 14 : 12,
          color: KELP_PALETTE[i % KELP_PALETTE.length],
          phase: i * 0.75,
          amp: isEdge ? 9 : 6,
        };
      });

      // ปลาว่ายแบบเวฟขึ้น-ลง ความเร็วกำลังดีและไม่ว่ายถอยหลัง
      const fishCount = Math.max(9, Math.min(15, Math.floor(width / 105)));
      const padX = 56;
      fishList = Array.from({ length: fishCount }, (_, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        const art =
          dir === 1
            ? FISH_RIGHT[i % FISH_RIGHT.length]
            : FISH_LEFT[i % FISH_LEFT.length];
        const y = height * (0.15 + ((i * 37) % 52) / 100);
        const speed = (0.16 + (i % 4) * 0.045) * dir;
        const sizePx = i % 4 === 0 ? 14 : i % 2 === 0 ? 12 : 11;

        return {
          x: padX + Math.random() * Math.max(40, width - padX * 2),
          y,
          baseY: y,
          vx: speed,
          vy: 0,
          speed,
          dir,
          art,
          sizePx,
          phase: i * 1.15,
          waveAmp: 1.85 + (i % 3) * 0.35,
          color:
            i % 3 === 0
              ? 'rgba(224, 242, 254, 0.95)'
              : i % 3 === 1
                ? 'rgba(103, 232, 249, 0.92)'
                : 'rgba(251, 207, 232, 0.9)',
        };
      });

      bubbles = Array.from({ length: 24 }, (_, i) => ({
        x: 32 + Math.random() * Math.max(20, width - 64),
        y: 30 + Math.random() * Math.max(20, height - 105),
        vy: 0.35 + (i % 4) * 0.14,
        ch: i % 2 === 0 ? 'o' : '°',
        phase: i * 0.65,
      }));
    };

    initScene();
    window.addEventListener('resize', initScene);

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.001;
      const isLampOn = lampOnRef.current;
      const baseLampAlpha = isLampOn ? 1 : 0.85;

      // แสงเรืองรองพื้นด้านล่าง
      const floorGlow = ctx.createLinearGradient(0, height - 150, 0, height);
      floorGlow.addColorStop(0, 'rgba(34, 211, 238, 0)');
      floorGlow.addColorStop(
        0.6,
        isLampOn ? 'rgba(34, 211, 238, 0.09)' : 'rgba(45, 212, 191, 0.12)'
      );
      floorGlow.addColorStop(
        1,
        isLampOn ? 'rgba(244, 114, 182, 0.14)' : 'rgba(34, 211, 238, 0.18)'
      );
      ctx.fillStyle = floorGlow;
      ctx.fillRect(0, height - 150, width, 150);

      // สาหร่ายพริ้วไหว
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      for (const k of kelpStrands) {
        ctx.save();
        ctx.font = `bold ${k.fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.globalAlpha = baseLampAlpha * 0.9;
        ctx.fillStyle = k.color;

        for (let idx = 0; idx < k.chars.length; idx++) {
          const factor = (idx + 1) / k.chars.length;
          const swayX = Math.sin(t * 2.1 + k.phase + idx * 0.35) * k.amp * (factor * factor);
          ctx.fillText(k.chars[idx], k.x + swayX, k.baseY - idx * (k.fontSize - 1));
        }
        ctx.restore();
      }

      // ปะการังเรืองแสง 11 แบบ
      for (const item of coralItems) {
        const depthAlpha = item.depth === 0 ? 0.68 : item.depth === 1 ? 0.96 : 1;
        const pulse = 0.82 + 0.18 * Math.sin(t * 2.4 + item.phase);
        const sway = Math.sin(t * 1.7 + item.phase) * 3.5;

        ctx.save();
        ctx.font = `bold ${item.fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;

        if (item.depth >= 1) {
          const coralH = item.lines.length * item.rowStep;
          const haloGrad = ctx.createRadialGradient(
            item.x,
            item.y - coralH * 0.45,
            4,
            item.x,
            item.y - coralH * 0.45,
            coralH * 0.85
          );
          haloGrad.addColorStop(0, item.palette.halo);
          haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = haloGrad;
          ctx.globalAlpha = pulse * (isLampOn ? 0.85 : 1);
          ctx.beginPath();
          ctx.arc(item.x, item.y - coralH * 0.45, coralH * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = baseLampAlpha * depthAlpha * pulse;
        ctx.fillStyle = item.palette.core;

        for (let r = 0; r < item.lines.length; r++) {
          const lineIdxFromBottom = item.lines.length - 1 - r;
          const rowSway = sway * ((r + 1) / item.lines.length);
          ctx.fillText(
            item.lines[lineIdxFromBottom],
            item.x + rowSway,
            item.y - r * item.rowStep
          );
        }
        ctx.restore();
      }

      // ฟองอากาศลอยขึ้น
      ctx.font = 'bold 11px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const b of bubbles) {
        b.y -= b.vy;
        const bx = b.x + Math.sin(t * 1.8 + b.phase) * 5;
        if (b.y < 22) {
          b.y = height - 95;
          b.x = 32 + Math.random() * Math.max(20, width - 64);
        }
        ctx.fillStyle = `rgba(224, 242, 254, ${isLampOn ? 0.62 : 0.42})`;
        ctx.fillText(b.ch, bx, b.y);
      }

      // ปลาว่ายแบบเวฟขึ้น-ลง (หัวขึ้น หางลง สลับคลื่นตามลำตัว) และหลบเมาส์โดยไม่ว่ายถอยหลัง
      const { x: mx, y: my, active } = pointerRef.current;
      const minX = 48;
      const maxX = Math.max(minX + 20, width - 48);
      const minY = 28;
      const maxY = Math.max(minY + 20, height - 110);

      for (const f of fishList) {
        f.x += f.vx;
        const targetY = f.baseY + Math.sin(t * 0.95 + f.phase) * 7.5;

        if (active) {
          const dx = f.x - mx;
          const dy = f.y - my;
          const distSq = dx * dx + dy * dy;
          if (distSq > 0.001 && distSq < 95 * 95) {
            const dist = Math.sqrt(distSq);
            const push = ((95 - dist) / 95) * 1.0;
            // ปรับความเร็วตามทิศที่ปลาหันหน้าอยู่ (f.dir) ไม่ให้สวนทางจนดูเหมือนว่ายถอยหลัง
            const alignWithDir = (dx / dist) * f.dir;
            const forwardDelta = alignWithDir >= 0 ? push * 0.14 : -push * 0.06;
            f.vx += f.dir * forwardDelta;
            f.vy += (dy / dist) * push * 0.82;
          }
        }

        if (f.x >= maxX) {
          f.x = maxX;
          f.dir = -1;
          f.speed = -Math.abs(f.speed);
          f.vx = f.speed;
          f.art = FISH_LEFT[Math.abs(Math.round(f.phase)) % FISH_LEFT.length];
        } else if (f.x <= minX) {
          f.x = minX;
          f.dir = 1;
          f.speed = Math.abs(f.speed);
          f.vx = f.speed;
          f.art = FISH_RIGHT[Math.abs(Math.round(f.phase)) % FISH_RIGHT.length];
        }

        f.vx += (f.speed - f.vx) * 0.045;
        // ล็อกเครื่องหมายของ vx ให้ตรงกับ f.dir เสมอ
        if (f.dir === 1 && f.vx < 0.04) f.vx = 0.04;
        if (f.dir === -1 && f.vx > -0.04) f.vx = -0.04;

        f.vy += (targetY - f.y) * 0.045;
        f.vy *= 0.87;
        f.y = Math.max(minY, Math.min(maxY, f.y + f.vy));

        ctx.save();
        ctx.font = `bold ${f.sizePx}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.globalAlpha = baseLampAlpha;
        ctx.fillStyle = f.color;

        const charStep = Math.max(6.5, f.sizePx * 0.58);
        const len = f.art.length;
        const waveSpeed = 5;
        const waveSpread = 0.5;

        for (let c = 0; c < len; c++) {
          const centeredIndex = c - (len - 1) / 2;
          const bodyPos = f.dir === 1 ? c : len - 1 - c;
          const waveY =
            Math.sin(t * waveSpeed - f.phase - bodyPos * waveSpread * f.dir) * f.waveAmp;

          const charX = f.x + centeredIndex * charStep;
          const charY = f.y + waveY;
          ctx.fillText(f.art[c], charX, charY);
        }

        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', initScene);
    };
  }, []);

  const handlePointerMove = (e) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
      className={`pointer-events-auto w-full h-full ${className}`}
    />
  );
}