import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { email } from "@/lib/portfolio";
import { NameScramble } from "./Scramble";

/** Opening section: the name scrambles into place once the loader finishes, and again on hover. */
export function Hero({ started }: { started: boolean }) {
  const [nonce, setNonce] = useState(0);

  return (
    <section className="name-section px-6 md:px-12">
      {/* <div className="mb-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-sand/50">
        <span className="h-1.5 w-1.5 rounded-full bg-ember" />
        Software developer · Kumasi, Ghana
      </div> */}
      <h1
        className="name-title font-display uppercase"
        onPointerEnter={() => setNonce((n) => n + 1)}
      >
        <NameScramble text="Mawuenam" start={started} nonce={nonce} />
        <br />
        <NameScramble text="Kofi" start={started} nonce={nonce} />
        <br />
        <NameScramble text="Anyawoe" className="text-ember" start={started} nonce={nonce} />
      </h1>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
        <p className="font-mono text-m uppercase tracking-widest text-sand/60">
          Building beyond what we know.
        </p>
        <Button
          asChild
          className="h-11 rounded-full bg-ember px-6 font-mono text-[10px] uppercase tracking-widest text-ink hover:bg-sand"
        >
          <a href={`mailto:${email}`}>
            Open to internships
            <ArrowUpRight />
          </a>
        </Button>
      </div>
    </section>
  );
}
