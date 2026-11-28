import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, type MotionStyle } from "motion/react";
import { experience } from "@/lib/portfolio";

/** Where on the screen (as a fraction of viewport height) a step counts as "reached". */
const MARK = 0.55;

/**
 * Experience timeline. `useScroll` drives the gradient rail: progress runs from 0 to 1 as the
 * timeline passes the MARK line. Steps light up (in order) once their top crosses the same line.
 */
export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const [reached, setReached] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: [`start ${MARK}`, `end ${MARK}`] });

  const sync = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const line = window.innerHeight * MARK;
    let count = 0;
    el.querySelectorAll<HTMLElement>("[data-step]").forEach((step) => {
      if (step.getBoundingClientRect().top < line) count += 1;
    });
    setReached(count);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", sync);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  return (
    <section id="experience" className="experience-section">
      <div className="px-6 md:px-12">
        <p className="section-label">// Experience</p>
        <h2 className="section-title">
          The journey <span className="text-gradient">so far</span>
        </h2>
        <motion.div
          ref={ref}
          className="timeline mt-16"
          style={{ "--progress": scrollYProgress } as MotionStyle}
        >
          <div className="timeline-rail" aria-hidden="true">
            <div className="timeline-fill" />
          </div>
          <ol className="space-y-14">
            {experience.map((item, index) => (
              <li
                key={item.role}
                data-step
                className={`timeline-step tone-${item.tone} ${index < reached ? "is-active" : ""}`}
              >
                <span className="timeline-node" aria-hidden="true" />
                <div className="timeline-card liquid-glass">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="kind-pill">{item.kind}</span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-sand/50">
                      {item.date}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-3xl uppercase leading-tight text-sand md:text-4xl">
                    {item.role}
                  </h3>
                  <p className="tone-text mt-1 text-sm font-semibold">{item.org}</p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-sand/70">{item.body}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
