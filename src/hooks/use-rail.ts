import { useEffect, useRef } from "react";
import type { FocusEvent, PointerEvent } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Endless horizontal auto-scrolling rail. Render the items three times (`data-rail-item` on each);
 * the middle copy is the visible one and scrollLeft wraps by one cycle to loop seamlessly.
 * Pauses on hover/focus, can be dragged with a mouse, and stands still for reduced motion.
 * `speed` is pixels per second; `curved` bends the items along an arc.
 */
export function useRail(count: number, speed: number, curved: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const focused = useRef(false);
  const drag = useRef<{ x: number; scroll: number } | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const rail = ref.current;
    if (!rail) return;
    let raf = 0;
    let prev = 0;
    let cycle = 0;
    const children = Array.from(rail.querySelectorAll<HTMLElement>("[data-rail-item]"));

    const measure = () => {
      const first = children[0];
      const middle = children[count];
      if (first && middle) {
        cycle = middle.offsetLeft - first.offsetLeft;
        rail.scrollLeft = cycle;
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(rail);

    const tick = (now: number) => {
      const dt = prev ? Math.min((now - prev) / 1000, 0.04) : 0;
      prev = now;
      if (!paused.current && !focused.current && !drag.current && !reduce) {
        rail.scrollLeft += speed * dt;
      }
      if (!focused.current && cycle) {
        if (rail.scrollLeft >= cycle * 2) rail.scrollLeft -= cycle;
        else if (rail.scrollLeft < cycle) rail.scrollLeft += cycle;
      }
      if (curved) {
        children.forEach((child) => {
          const x = child.offsetLeft - rail.scrollLeft + child.offsetWidth / 2;
          const n = Math.max(
            -1.4,
            Math.min(1.4, (x - rail.clientWidth / 2) / (rail.clientWidth / 2)),
          );
          child.style.transform = reduce
            ? "none"
            : `translateY(${n * n * 55}px) rotate(${n * 5}deg)`;
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [count, speed, curved, reduce]);

  return {
    ref,
    paused,
    handlers: {
      onMouseEnter: () => {
        paused.current = true;
      },
      onMouseLeave: () => {
        paused.current = false;
      },
      onFocusCapture: () => {
        focused.current = true;
      },
      onBlurCapture: (e: FocusEvent<HTMLDivElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget)) focused.current = false;
      },
      onPointerDown: (e: PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== "mouse" || (e.target as HTMLElement).closest("a,button")) return;
        drag.current = { x: e.clientX, scroll: e.currentTarget.scrollLeft };
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      onPointerMove: (e: PointerEvent<HTMLDivElement>) => {
        if (drag.current)
          e.currentTarget.scrollLeft = drag.current.scroll - (e.clientX - drag.current.x);
      },
      onPointerUp: () => {
        drag.current = null;
      },
      onPointerCancel: () => {
        drag.current = null;
      },
    },
  };
}
