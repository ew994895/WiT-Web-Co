/* eslint-disable @next/next/no-img-element */
import { showcaseProjects } from "../data/projects";

export function ProjectGrid({ featured = false }: { featured?: boolean }) {
  const projects = featured ? showcaseProjects.slice(0, 2) : showcaseProjects;
  const Heading = featured ? "h3" : "h2";

  return (
    <div className="project-list">
      {projects.map((project) => (
        <article className="project-card" key={project.id} id={featured ? undefined : project.id}>
          <a
            className="project-link"
            href={featured ? `/work#${project.id}` : project.url}
            target={featured ? undefined : "_blank"}
            rel={featured ? undefined : "noopener noreferrer"}
            aria-label={`${featured ? "View" : "Visit"} ${project.name}${featured ? "" : " (opens in a new tab)"}`}
            data-track={featured ? "view_work" : "open_project"}
          >
            <div className={`project-visual project-visual-${project.id}`}>
              <div className="browser-frame" aria-hidden="true">
                <div className="browser-bar"><i /><i /><i /></div>
                <img src={project.image} width="1088" height="646" loading="lazy" decoding="async" alt="" />
              </div>
            </div>
            <div className="project-copy">
              <p className="eyebrow">{project.category}</p>
              <Heading>{project.name}</Heading>
              <p className="project-description">{project.description}</p>
            </div>
            <span className="project-arrow" aria-hidden="true">↗</span>
          </a>
        </article>
      ))}
    </div>
  );
}
