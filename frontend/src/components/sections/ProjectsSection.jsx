import { useState } from "react";
import Reveal from "../ui/Reveal";
import SectionWrapper from "../ui/SectionWrapper";
import ProjectCard from "../ui/ProjectCard";

function ProjectsSection({ projects }) {
  const [expandedProjectId, setExpandedProjectId] = useState(null);

  return (
    <SectionWrapper
      id="projects"
      variant="surface"
      heading={{
        title: "Featured Projects",
        description:
          "Selected work that reflects my approach to product thinking, UI craftsmanship, and engineering quality. Every project links to its live demo, its code, or both.",
      }}
    >
      {projects.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-body text-app-muted">No projects to display yet.</p>
        </div>
      ) : (
        <Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isExpanded={expandedProjectId === project.id}
                onToggleExpand={() =>
                  setExpandedProjectId(
                    expandedProjectId === project.id ? null : project.id,
                  )
                }
              />
            ))}
          </div>
        </Reveal>
      )}
    </SectionWrapper>
  );
}

export default ProjectsSection;
