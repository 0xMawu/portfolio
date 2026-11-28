import { Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { socials } from "@/lib/portfolio";

export function SocialRow() {
  return (
    <>
      <Button asChild variant="ghost" size="icon" className="social-button">
        <a
          href={socials.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <Github />
        </a>
      </Button>
      <Button asChild variant="ghost" size="icon" className="social-button">
        <a
          href={socials.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <Linkedin />
        </a>
      </Button>
    </>
  );
}
