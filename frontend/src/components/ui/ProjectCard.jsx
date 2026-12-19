import { Icon } from "@iconify/react";
import { useState, useRef, useEffect } from "react";

const MAX_TAGS = 6;

function ProjectLinks({ project }) {
  if (!project.liveUrl && !project.githubUrl) return null;
  return (
    <div className="mt-5 flex flex-wrap gap-3">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-app-primary to-app-primaryDim px-4 py-2 text-body-sm font-semibold text-app-onPrimary transition-all duration-200 hover:-translate-y-0.5 hover:shadow-glow sm:flex-none"
          aria-label={`Open live demo of ${project.title}`}
        >
          <Icon icon="mdi:open-in-new" className="text-base" />
          Live Demo
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-app-outline/40 px-4 py-2 text-body-sm font-semibold text-app-text transition-all duration-200 hover:-translate-y-0.5 hover:border-app-primary/50 hover:text-app-primary sm:flex-none"
          aria-label={`Open GitHub repository for ${project.title}`}
        >
          <Icon icon="mdi:github" className="text-base" />
          GitHub
        </a>
      )}
    </div>
  );
}

function ProjectCard({ project, isExpanded = false, onToggleExpand, featured = false }) {
  const [isClamped, setIsClamped] = useState(false);
  const descRef = useRef(null);

  // Detect whether line-clamp actually clips the text.
  useEffect(() => {
    const el = descRef.current;
    if (!el || isExpanded) return;
    const check = () => setIsClamped(el.scrollHeight > el.clientHeight + 1);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [project.description, isExpanded]);

  const technologies = project.technologies ?? [];
  const visibleTags = technologies.slice(0, MAX_TAGS);
  const hiddenTagCount = technologies.length - visibleTags.length;

  return (
    <article
      className={`group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-app-outline/25 bg-app-surface/50 transition-all duration-300 hover:border-app-outline/50 hover:shadow-lg ${
        featured ? "lg:grid lg:grid-cols-2" : ""
      } ${isExpanded ? "expanded" : ""}`}
    >
      {/* Banner: every project image is 1536x1024, so the frame stays at
          exactly 3:2 in every placement, featured included. A taller
          featured frame with object-cover cropped the banner sides. */}
      <div className={`relative aspect-[3/2] w-full flex-none overflow-hidden ${featured ? "lg:self-center" : ""}`}>
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          width="1536"
          height="1024"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {featured && (
          <span className="absolute left-4 top-4 rounded-full bg-app-bg/80 px-3 py-1 text-caption font-semibold uppercase tracking-wide text-app-primary backdrop-blur">
            Featured project
          </span>
        )}
      </div>

      <div className={`flex flex-1 flex-col p-5 sm:p-6 ${featured ? "lg:justify-center lg:p-8" : ""}`}>
        <p className="text-overline font-semibold uppercase text-app-secondary">
          {project.role ? `${project.role} · ` : ""}
          {project.dateRange}
        </p>

        <h3
          className={`mt-2 font-semibold leading-tight text-app-text ${
            featured ? "text-title-lg sm:text-2xl" : "text-title-lg"
          }`}
        >
          {project.title}
        </h3>

        <div className="mt-3">
          <p
            ref={descRef}
            className={`text-body leading-relaxed text-app-muted ${
              isExpanded ? "" : featured ? "line-clamp-4" : "line-clamp-3"
            }`}
          >
            {project.description}
          </p>
          {(isClamped || isExpanded) && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                onToggleExpand?.();
              }}
              className="mt-2 min-h-11 text-body-sm font-medium text-app-primary transition-colors hover:text-app-primaryDim sm:min-h-0"
              aria-expanded={isExpanded}
            >
              {isExpanded ? "Show Less" : "Read More"}
            </button>
          )}
        </div>

        {project.highlight && (
          <p className="mt-3 flex gap-2 text-body-sm leading-relaxed text-app-text/85">
            <Icon
              icon="mdi:lightbulb-outline"
              className="mt-0.5 flex-shrink-0 text-base text-app-primary"
              aria-hidden="true"
            />
            <span>{project.highlight}</span>
          </p>
        )}

        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          {visibleTags.map((tech) => (
            <span
              key={tech}
              className="inline-flex rounded-md bg-app-primary/15 px-2 py-0.5 text-caption font-medium text-app-text"
            >
              {tech}
            </span>
          ))}
          {hiddenTagCount > 0 && (
            <span className="inline-flex rounded-md border border-app-outline/40 px-2 py-0.5 text-caption font-medium text-app-muted">
              +{hiddenTagCount} more
            </span>
          )}
        </div>

        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export default ProjectCard;
