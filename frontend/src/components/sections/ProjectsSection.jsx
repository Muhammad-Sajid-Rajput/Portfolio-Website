import { useState } from "react";
import Reveal from "../ui/Reveal";
import SectionWrapper from "../ui/SectionWrapper";
import ProjectCard from "../ui/ProjectCard";

function ProjectsSection({ projects }) {
  const [expandedProjectId, setExpandedProjectId] = useState(null);

  const featuredProject = projects.find((project) => project.featured);
  const otherProjects = projects.filter((project) => project !== featuredProject);

  const renderCard = (project, featured = false) => (
    <ProjectCard
      key={project.id}
      project={project}
      featured={featured}
      isExpanded={expandedProjectId === project.id}
      onToggleExpand={() =>
        setExpandedProjectId(
          expandedProjectId === project.id ? null : project.id,
        )
      }
    />
  );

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
          {/* Flagship project first at full width, then a case-study
              grid. One column on phones, two on small tablets, three on desktop. */}
          <div className="flex flex-col gap-6 lg:gap-8">
            {featuredProject && renderCard(featuredProject, true)}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {otherProjects.map((project) => renderCard(project))}
            </div>
          </div>
        </Reveal>
      )}
    </SectionWrapper>
  );
}

export default ProjectsSection;
