import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*<>/";

/**
 * Resolves `text` one character at a time out of random glyphs while `active` is true.
 * `framesPerChar` sets the speed; changing `nonce` replays it. Skipped for reduced motion.
 */
function useScramble(text: string, active: boolean, framesPerChar: number, nonce = 0) {
  const reduce = useReducedMotion();
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (!active || reduce) {
      setOut(text);
      return;
    }
    let frame = 0;
    let raf = 0;
    const tick = () => {
      const done = Math.floor(frame++ / framesPerChar);
      setOut(
        text
          .split("")
          .map((char, i) =>
            i < done ? char : (CHARS[Math.floor(Math.random() * CHARS.length)] ?? char),
          )
          .join(""),
      );
      if (done < text.length) raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [active, text, framesPerChar, nonce, reduce]);

  return out;
}

/** Nav link label: scrambles while the nav is hovered, focused or open. */
export function Scramble({ text, active }: { text: string; active: boolean }) {
  const out = useScramble(text, active, 3);
  return (
    <span aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}

/** Scrambles into place when `start` turns true, and again every time `nonce` changes (hover). */
export function NameScramble({
  text,
  start = true,
  nonce = 0,
  className,
}: {
  text: string;
  start?: boolean;
  nonce?: number;
  className?: string;
}) {
  const out = useScramble(text, start, 2, nonce);
  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}
