import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/** Full-screen intro: lightning strike, wordmark and a 0–100% counter. Calls onDone when finished. */
export function Loader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [pct, setPct] = useState(0);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    if (reduce) {
      onDone();
      return;
    }
    let start = 0;
    let raf = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const elapsed = now - start;
      setPct(Math.min(100, Math.round(elapsed / 19)));
      if (elapsed > 2250) setHide(true);
      if (elapsed < 2850) raf = requestAnimationFrame(tick);
      else onDone();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone, reduce]);

  return (
    <div
      role="status"
      aria-label={`Loading ${pct}%`}
      className={`loader fixed inset-0 z-[100] flex items-center justify-center bg-ink ${hide ? "loader-exit" : ""}`}
    >
      <svg
        className="lightning absolute inset-0 h-full w-full"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g className="lightning-main">
          <path d="M-20 -20 90 64 65 105 185 133 142 191 294 228 260 274 405 313 360 358 528 406 560 450" />
          <path d="m185 133 72-20 55 68 78-5 41 93M294 228l-18 81 76 24-19 84M405 313l96-25 68 59 84-6 41 82" />
        </g>
        <g className="lightning-secondary">
          <path d="M0 0 45 108 112 128 94 175 210 213 192 264 338 297 309 345 467 399 560 450M-10 40 103 97 79 147 223 164 187 221 363 269 339 326 480 376 560 450" />
        </g>
      </svg>
      <div className="loader-brand relative text-center">
        <p className="font-display text-8xl leading-none text-sand sm:text-9xl">
          0x<span className="text-ember">Mawu</span>
        </p>
        <p className="mt-5 font-mono text-xs text-sand/60">{String(pct).padStart(3, "0")}%</p>
        <div className="loader-progress mt-6 h-px w-56 bg-sand/15">
          <div
            className="h-full bg-ember"
            style={{ transform: `scaleX(${pct / 100})`, transformOrigin: "left" }}
          />
        </div>
      </div>
      <span className="absolute bottom-8 left-8 font-mono text-[10px] uppercase tracking-widest text-sand/40">
        Mawuenam Anyawoe
      </span>
    </div>
  );
}
