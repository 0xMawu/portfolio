import type { CSSProperties } from "react";
import { useRail } from "@/hooks/use-rail";
import { toolkit } from "@/lib/portfolio";

/** Brand colour of a tech icon; near-black brands are swapped for the page's sand tone. */
function brandColor(hex: string) {
  const n = parseInt(hex, 16);
  const luminance = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return luminance < 0.3 ? "oklch(0.92 0.02 83)" : `#${hex}`;
}

function HorizontalStack() {
  const { ref, handlers } = useRail(toolkit.length, 115, false);

  return (
    <div ref={ref} {...handlers} className="tech-rail motion-rail" aria-label="Technology toolkit">
      <div className="rail-track">
        {[0, 1, 2].flatMap((copy) =>
          toolkit.map((icon) => (
            <div
              key={`${copy}-${icon.slug}`}
              data-rail-item
              aria-hidden={copy !== 1 ? true : undefined}
              className="tech-item"
              style={{ "--brand": brandColor(icon.hex) } as CSSProperties}
            >
              <div className="bubble">
                <svg
                  viewBox="0 0 24 24"
                  role="img"
                  aria-label={icon.title}
                  className="brand-icon h-10 w-10"
                >
                  <path d={icon.path} />
                </svg>
              </div>
              <span className="mt-4 font-mono text-[10px] uppercase tracking-widest text-sand/60">
                {icon.title}
              </span>
            </div>
          )),
        )}
      </div>
    </div>
  );
}

/** Toolkit: an endless rail of brand-coloured tech bubbles. */
export function StackSection() {
  return (
    <section id="stack" className="stack-section">
      <div className="px-6 md:px-12">
        <p className="section-label">// Toolkit</p>
        <h2 className="section-title">What I build with</h2>
      </div>
      <HorizontalStack />
    </section>
  );
}
