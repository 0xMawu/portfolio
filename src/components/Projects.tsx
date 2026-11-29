import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projectCategories, projects } from "@/lib/portfolio";

/** Cover image that falls back to the project title if the file fails to load. */
function ProjectCover({
  src,
  title,
  tone,
  whiteBg,
}: {
  src: string;
  title: string;
  tone: string;
  whiteBg?: boolean;
}) {
  const [broken, setBroken] = useState(false);
  const img = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = img.current;
    if (el && el.complete && !el.naturalWidth) setBroken(true);
  }, []);

  return (
    <div className={`project-cover tone-${tone}${whiteBg ? " project-cover--white" : ""}`}>
      {broken ? (
        <span className="font-display text-4xl uppercase text-ink/80">{title}</span>
      ) : (
        <img
          ref={img}
          src={src}
          alt={`${title} project`}
          loading="lazy"
          onError={() => setBroken(true)}
          className={`h-full w-full ${whiteBg ? "object-contain p-6" : "object-cover"}`}
        />
      )}
    </div>
  );
}

/** Selected work: a static grid of cards, grouped by category. */
export function Projects() {
  const ordered = projectCategories.flatMap((cat) =>
    projects.filter((p) => p.category === cat.id).map((project) => ({ project, cat })),
  );

  return (
    <section id="work" className="work-section">
      <div className="px-6 md:px-12">
        <p className="section-label">// Selected work</p>
        <h2 className="section-title">Projects</h2>
        <div className="category-legend-row">
          {projectCategories.map((cat) => (
            <span key={cat.id} className={`category-legend tone-${cat.tone}`}>
              <span className="category-dot" />
              <span>{cat.label}</span>
              <span className="category-count">
                {String(projects.filter((p) => p.category === cat.id).length).padStart(2, "0")}
              </span>
            </span>
          ))}
        </div>
        <div className="projects-grid mt-10">
          {ordered.map(({ project, cat }) => (
            <article key={project.n} className={`project-card liquid-glass tone-${cat.tone}`}>
              <ProjectCover
                src={project.image}
                title={project.title}
                tone={cat.tone}
                whiteBg={project.title === "Chakam"}
              />
              <div className="project-copy">
                <div className="project-meta">
                  <span className="kind-pill">{cat.label}</span>
                  <p className="project-date">{project.date}</p>
                </div>
                <h4 className="project-title">{project.title}</h4>
                <p className="project-solution">{project.solution}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      {link.label}
                      <ArrowUpRight size={13} />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
