import { useEffect, useRef } from "react";

/**
 * Liquid Ether — canvas-based fluid blob field with mouse interaction.
 * Metaball-style colored orbs drift, repel from the cursor, and blur into
 * each other for a true "liquid" feel. SSR-safe (effect runs in browser).
 */
export function LiquidEther() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: -1000, y: -1000, active: false, vx: 0, vy: 0, lastX: 0, lastY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const colors = [
      "rgba(245, 180, 60, 0.55)",   // amber
      "rgba(232, 90, 170, 0.55)",   // magenta
      "rgba(80, 200, 230, 0.50)",   // cyan
      "rgba(150, 110, 240, 0.50)",  // violet
    ];

    type Blob = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      baseR: number;
      r: number;
      c: string;
      phase: number;
      speed: number;
    };
    let blobs: Blob[] = [];

    // Interactive fluid particles spawned by mouse movements
    type FluidParticle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      color: string;
      life: number;
      maxLife: number;
    };
    let trail: FluidParticle[] = [];

    const seed = () => {
      if (w === 0 || h === 0) return;
      blobs = colors.map((c) => {
        const baseR = Math.max(w, h) * (0.28 + Math.random() * 0.12);
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          baseR,
          r: baseR,
          c,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 0.8,
        };
      });
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const currentX = e.clientX - r.left;
      const currentY = e.clientY - r.top;

      if (pointer.current.active) {
        pointer.current.vx = currentX - pointer.current.lastX;
        pointer.current.vy = currentY - pointer.current.lastY;
      }

      pointer.current.x = currentX;
      pointer.current.y = currentY;
      pointer.current.lastX = currentX;
      pointer.current.lastY = currentY;
      pointer.current.active = true;

      // Spawn fluid trail particles based on mouse movement speed
      const speed = Math.sqrt(pointer.current.vx * pointer.current.vx + pointer.current.vy * pointer.current.vy);
      if (speed > 1 && Math.random() < 0.5) {
        const matchingColor = colors[Math.floor(Math.random() * colors.length)];
        const trailColor = matchingColor.replace("0.55", "0.22").replace("0.50", "0.20");
        trail.push({
          x: currentX,
          y: currentY,
          vx: pointer.current.vx * 0.15 + (Math.random() - 0.5) * 1.5,
          vy: pointer.current.vy * 0.15 + (Math.random() - 0.5) * 1.5,
          r: 40 + Math.random() * 60,
          color: trailColor,
          life: 1.0,
          maxLife: 80 + Math.random() * 60,
        });
      }
    };

    const onLeave = () => {
      pointer.current.active = false;
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerout", onLeave);

    let frame = 0;

    const tick = () => {
      frame++;

      // Robust size check
      const rect = canvas.getBoundingClientRect();
      if (rect.width !== w || rect.height !== h) {
        w = rect.width;
        h = rect.height;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        seed();
      }

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "screen";

      const time = frame * 0.006;

      // Update and draw primary blobs
      for (const b of blobs) {
        const flowAngle = Math.sin(b.x * 0.0015 + time) * Math.cos(b.y * 0.0015 - time) * Math.PI * 2;
        b.vx += Math.cos(flowAngle) * 0.015 * b.speed;
        b.vy += Math.sin(flowAngle) * 0.015 * b.speed;

        b.x += b.vx;
        b.y += b.vy;

        b.phase += 0.008;
        b.r = b.baseR * (1 + Math.sin(b.phase) * 0.07);

        if (pointer.current.active) {
          const dx = b.x - pointer.current.x;
          const dy = b.y - pointer.current.y;
          const dist2 = dx * dx + dy * dy;
          const minD = 320;

          if (dist2 < minD * minD) {
            const dist = Math.sqrt(dist2) || 1;
            const force = (1 - dist / minD);
            
            b.vx += (dx / dist) * force * 0.12;
            b.vy += (dy / dist) * force * 0.12;

            const mouseSpeed = Math.sqrt(pointer.current.vx * pointer.current.vx + pointer.current.vy * pointer.current.vy);
            if (mouseSpeed > 0.5) {
              const swirlX = -dy / dist;
              const swirlY = dx / dist;
              b.vx += swirlX * pointer.current.vx * force * 0.04;
              b.vy += swirlY * pointer.current.vy * force * 0.04;
            }
          }
        }

        const limit = b.r * 0.25;
        if (b.x < -limit) b.vx += 0.012;
        if (b.x > w + limit) b.vx -= 0.012;
        if (b.y < -limit) b.vy += 0.012;
        if (b.y > h + limit) b.vy -= 0.012;

        b.vx = Math.max(-2.0, Math.min(2.0, b.vx * 0.985));
        b.vy = Math.max(-2.0, Math.min(2.0, b.vy * 0.985));

        const radius = Math.max(1, b.r);
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, radius);
        g.addColorStop(0, b.c);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.life -= 1 / p.maxLife;

        if (p.life <= 0) {
          trail.splice(i, 1);
          continue;
        }

        const radius = Math.max(1, p.r * p.life);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
        g.addColorStop(0, p.color);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      pointer.current.vx *= 0.92;
      pointer.current.vy *= 0.92;

      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full [filter:blur(40px)_saturate(140%)]"
      />
      {/* subtle grain */}
      <div className="absolute inset-0 opacity-[0.05] [background:repeating-linear-gradient(45deg,transparent_0_2px,#fff_2px_3px)] mix-blend-overlay" />
    </div>
  );
}