import { useEffect, useRef } from 'react';

const DARK_THEME_COLORS = [
  [56, 189, 248],  // --primary-color (#38bdf8)
  [52, 211, 153],  // --secondary-color (#34d399)
  [224, 242, 254], // soft icy sky white
];

const LIGHT_THEME_COLORS = [
  [37, 99, 235],   // --primary-color (#2563eb)
  [2, 132, 199],   // --secondary-color (#0284c7)
  [100, 116, 139], // cool slate
];

function drawCrystal(ctx, x, y, radius, rotation, color, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.strokeStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${alpha.toFixed(3)})`;
  ctx.lineWidth = Math.max(0.55, radius * 0.15);
  ctx.lineCap = 'round';

  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius);
    ctx.moveTo(0, -radius * 0.55);
    ctx.lineTo(radius * 0.25, -radius * 0.78);
    ctx.moveTo(0, -radius * 0.55);
    ctx.lineTo(-radius * 0.25, -radius * 0.78);
    ctx.stroke();
  }

  ctx.restore();
}

export default function ParticlesBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isLight = document.body.classList.contains('light');
    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationFrameId = null;
    let flakes = [];

    const createFlake = (randomY = true) => {
      const depth = 0.2 + Math.random() * 0.8;
      const isCrystal = depth > 0.72 && Math.random() > 0.45;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -20,
        depth,
        isCrystal,
        radius: isCrystal ? 2.4 + depth * 1.8 : 0.55 + depth * 1.15,
        speedY: 0.45 + depth * 1.05,
        baseDriftX: 0.16 + depth * 0.22,
        swayAmp: 0.22 + Math.random() * 0.45,
        swayFreq: 0.5 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.016,
        alpha: isCrystal ? 0.32 + depth * 0.32 : 0.22 + depth * 0.48,
        colorIdx: Math.floor(Math.random() * 3),
      };
    };

    const initFlakes = () => {
      const count = width < 768 ? 110 : 210;
      flakes = Array.from({ length: count }, () => createFlake(true));
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initFlakes();
    };

    const themeObserver = new MutationObserver(() => {
      isLight = document.body.classList.contains('light');
    });
    themeObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    resize();
    window.addEventListener('resize', resize);

    let time = 0;

    const drawFrame = () => {
      const palette = isLight ? LIGHT_THEME_COLORS : DARK_THEME_COLORS;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        if (!prefersReducedMotion) {
          const sway = Math.sin(time * f.swayFreq + f.phase) * f.swayAmp;
          f.y += f.speedY;
          f.x += f.baseDriftX + sway;
          f.rotation += f.rotSpeed;

          if (f.y > height + 20) {
            f.y = -20;
            f.x = Math.random() * width;
          }
          if (f.x < -25) f.x = width + 25;
          else if (f.x > width + 25) f.x = -25;
        }

        const c = palette[f.colorIdx];
        const alpha = isLight ? f.alpha * 0.65 : f.alpha;

        if (f.isCrystal) {
          drawCrystal(ctx, f.x, f.y, f.radius, f.rotation, c, alpha);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    const animate = () => {
      time += 0.016;
      drawFrame();
      animationFrameId = requestAnimationFrame(animate);
    };

    if (prefersReducedMotion) {
      drawFrame();
    } else {
      animate();
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <div className="modern-bg" aria-hidden="true">
      <div className="aurora-orb aurora-orb--1" />
      <div className="aurora-orb aurora-orb--2" />
      <div className="aurora-orb aurora-orb--3" />
      <canvas ref={canvasRef} className="modern-bg-canvas" />
    </div>
  );
}
