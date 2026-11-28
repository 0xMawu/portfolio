import { CvDownload } from "./CvDownload";

export function About() {
  return (
    <section id="about" className="about-section px-19 md:px-12">
      <p className="section-label">// About me</p>
      <div className="grid gap-8 md:grid-cols-[1.65fr_1fr] md:gap-16">
        <div>
          <h2 className="font-display text-4xl uppercase leading-tight md:text-5xl">
            Interested in <span className="text-ember">AI/ML systems</span>
            <br />& automation.
          </h2>
          <p className="mt-6 max-w-2xl leading-relaxed text-sand/70">
            I’m Mawuenam, a Computer Science student at KNUST. I build practical, user-focused
            software and explore how intelligent systems can turn repetitive work into simpler, more
            useful experiences.
          </p>
          <div className="mt-7">
            <CvDownload />
          </div>
        </div>
        <div className="about-details border-t border-sand/20 pt-5 md:mt-2">
          <p className="font-mono text-[10px] uppercase tracking-widest text-sand/45">Currently</p>
          <p className="mt-3 text-sm text-sand/80">BSc Computer Science · KNUST</p>
          <p className="mt-2 font-mono text-xs text-sand/45">2025 — 2028</p>
          <p className="mt-8 font-mono text-[10px] uppercase tracking-widest text-sand/45">Focus</p>
          <p className="mt-3 text-sm leading-relaxed text-sand/80">
            Full-stack development
            <br />
            Mobile engineering
            <br />
            Intelligent systems & automation
          </p>
        </div>
      </div>
    </section>
  );
}
