import { ArrowUpRight } from "lucide-react";
import { email, name } from "@/lib/portfolio";
import { CvDownload } from "./CvDownload";
import { SocialRow } from "./SocialRow";

export function Contact() {
  return (
    <section id="contact" className="contact-section px-6 md:px-12">
      <p className="section-label">// Let’s connect</p>
      <h2 className="contact-title font-display uppercase leading-none">
        Got a problem
        <br />
        worth <span className="text-ember">solving?</span>
      </h2>
      <a
        href={`mailto:${email}`}
        className="contact-email mt-8 inline-flex items-center gap-3 font-display underline decoration-ember underline-offset-8"
      >
        {email}
        <ArrowUpRight className="h-6 w-6 shrink-0" />
      </a>
      <footer className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-sand/20 py-6">
        <span className="font-mono text-[10px] uppercase tracking-widest text-sand/45">
          © 2026 {name}
        </span>
        <div className="flex items-center gap-3">
          <CvDownload compact />
          <SocialRow />
        </div>
      </footer>
    </section>
  );
}
