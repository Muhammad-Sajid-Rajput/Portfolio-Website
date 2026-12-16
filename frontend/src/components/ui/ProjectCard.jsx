import { Icon } from "@iconify/react";
import { useState, useRef, useEffect } from "react";

function ProjectCard({ project, isExpanded = false, onToggleExpand }) {
  const [isClamped, setIsClamped] = useState(false);
  const descRef = useRef(null);

  // Detect whether line-clamp actually clips the text.
  // Uses ResizeObserver so it re-fires after the slider finishes layout
  // (cards are rendered off-screen at first; dimensions may be 0 on mount).
  // Only runs when NOT expanded so isClamped stays true while open.
  useEffect(() => {
    const el = descRef.current;
    if (!el || isExpanded) return;
    const check = () => setIsClamped(el.scrollHeight > el.clientHeight + 1);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [project.description, isExpanded]);

  return (
    <article className={`group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-app-outline/25 bg-app-surface/50 transition-all duration-300 hover:border-app-outline/50 hover:shadow-lg hover:scale-[1.02] ${isExpanded ? "expanded" : ""}`}>
      {/* Image Container */}
      <div className="relative w-full overflow-hidden rounded-xl bg-gradient-to-br from-app-surfaceHigh/60 via-app-surface/40 to-app-surfaceHigh/60">
        <div className="flex items-center justify-center p-4">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            className="max-h-[200px] sm:max-h-[220px] w-auto rounded-lg object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <p className="text-overline font-semibold uppercase text-app-secondary">
            {project.dateRange}
          </p>
        </div>

        <h3 className="text-title-lg font-semibold text-app-text leading-tight">
          {project.title}
        </h3>

        {/* Description with line-clamp and Read More toggle */}
        <div className="mt-3">
          <p
              ref={descRef}
              className={`text-body text-app-muted leading-relaxed ${
                isExpanded ? "" : "line-clamp-3"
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
                className="mt-2 text-body-sm font-medium text-app-primary transition-colors hover:text-app-primaryDim"
              >
                {isExpanded ? "Show Less" : "Read More"}
              </button>
            )}
          </div>

        <div className="mt-auto pt-4 flex flex-wrap gap-2">
          {project.technologies?.map((tech) => (
            <span
              key={tech}
              className="inline-flex rounded-md bg-app-primary/15 px-2 py-0.5 text-caption font-medium text-app-text"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-5 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-app-primary to-app-primaryDim px-4 py-2 text-body-sm font-semibold text-app-onPrimary transition-all duration-200 hover:-translate-y-0.5 hover:shadow-glow"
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
                className="inline-flex items-center gap-2 rounded-xl border border-app-outline/40 px-4 py-2 text-body-sm font-semibold text-app-text transition-all duration-200 hover:-translate-y-0.5 hover:border-app-primary/50 hover:text-app-primary"
                aria-label={`Open GitHub repository for ${project.title}`}
              >
                <Icon icon="mdi:github" className="text-base" />
                GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
