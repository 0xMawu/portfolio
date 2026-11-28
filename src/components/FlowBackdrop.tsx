import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

type Drop = { x: number; y: number; radius: number; alpha: number };

/** Fixed canvas behind the page: an ember ribbon that trails the pointer, plus ripple drops. */
export function FlowBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reduce) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const tokens = getComputedStyle(document.documentElement);
    const ember = tokens.getPropertyValue("--ember").trim();
    const sand = tokens.getPropertyValue("--sand").trim();
    let w = 0;
    let h = 0;
    let raf = 0;

    const resize = () => {
      w = innerWidth;
      h = innerHeight;
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const mouse = { x: w * 0.7, y: h * 0.35 };
    const points = Array.from({ length: 36 }, () => ({ ...mouse }));
    const drops: Drop[] = [];
    let last = 0;

    const move = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      const now = performance.now();
      if (now - last > 120) {
        drops.push({ x: mouse.x, y: mouse.y, radius: 3, alpha: 0.45 });
        last = now;
      }
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const first = points[0];
      if (!first) return;
      first.x += (mouse.x + Math.sin(time / 1100) * 35 - first.x) * 0.2;
      first.y += (mouse.y + Math.cos(time / 1300) * 35 - first.y) * 0.2;
      for (let i = 1; i < points.length; i++) {
        const point = points[i];
        const prev = points[i - 1];
        if (point && prev) {
          point.x += (prev.x - point.x) * 0.32;
          point.y += (prev.y - point.y) * 0.32;
        }
      }

      for (let i = drops.length - 1; i >= 0; i--) {
        const drop = drops[i];
        if (!drop) continue;
        drop.radius += 1.4;
        drop.alpha *= 0.97;
        ctx.globalAlpha = drop.alpha;
        ctx.strokeStyle = sand;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(drop.x, drop.y, drop.radius, drop.radius * 0.75, -0.3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha *= 0.5;
        ctx.strokeStyle = ember;
        ctx.beginPath();
        ctx.ellipse(drop.x, drop.y, drop.radius * 0.7, drop.radius * 0.5, -0.3, 0, Math.PI * 2);
        ctx.stroke();
        if (drop.alpha < 0.015) drops.splice(i, 1);
      }

      ctx.globalAlpha = 0.8;
      ctx.beginPath();
      ctx.moveTo(first.x, first.y);
      for (let i = 1; i < points.length - 1; i++) {
        const point = points[i];
        const next = points[i + 1];
        if (point && next) {
          ctx.quadraticCurveTo(point.x, point.y, (point.x + next.x) / 2, (point.y + next.y) / 2);
        }
      }
      ctx.strokeStyle = ember;
      ctx.lineWidth = 2.5;
      ctx.lineCap = "round";
      ctx.shadowColor = ember;
      ctx.shadowBlur = 14;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    addEventListener("resize", resize);
    addEventListener("pointermove", move);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
    };
  }, [reduce]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />;
}
