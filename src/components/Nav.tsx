import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Scramble } from "./Scramble";

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

/** Floating glass nav: wordmark, in-page links that scramble on hover, and a mobile menu toggle. */
export function Nav() {
  const [active, setActive] = useState(false);
  const [open, setOpen] = useState(false);

  return (
    <nav
      aria-label="Main navigation"
      className={`portfolio-nav ${open ? "nav-open" : ""}`}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
    >
      <div className="nav-inner liquid-glass">
        <a
          href="#top"
          aria-label="0xMawu home"
          className="shrink-0 font-display text-2xl text-sand"
        >
          0x<span className="text-ember">Mawu</span>
        </a>
        <div className="nav-links">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onFocus={() => setActive(true)}
              onClick={() => setOpen(false)}
              className="font-mono text-[10px] uppercase tracking-widest text-sand/80 transition-colors hover:text-ember"
            >
              <Scramble text={label} active={active || open} />
            </a>
          ))}
        </div>
        <span className="nav-dot h-1.5 w-1.5 rounded-full bg-ember" />
        <Button
          variant="ghost"
          size="icon"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="nav-toggle text-sand hover:bg-sand/10 hover:text-ember"
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
    </nav>
  );
}
