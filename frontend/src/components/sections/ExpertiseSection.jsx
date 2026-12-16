import { Icon } from "@iconify/react";
import Reveal from "../ui/Reveal";
import SectionWrapper from "../ui/SectionWrapper";
import { ANIMATION_DELAYS } from "../../constants/animations";

const CATEGORY_META = {
  languages: { title: "Languages" },
  frontend: { title: "Frontend" },
  backend: { title: "Backend" },
  database: { title: "Databases" },
  ai: { title: "AI & Data" },
  tools: { title: "Tools & Testing" },
};

// Preserve display order of categories
const CATEGORY_ORDER = ["languages", "frontend", "backend", "database", "ai", "tools"];

function SkillCard({ skill, index }) {
  return (
    <Reveal delay={index * ANIMATION_DELAYS.STAGGERED}>
      <article
        className="group flex h-full items-center gap-2 rounded-xl border border-app-outline/25 bg-app-surface/60 p-3 sm:gap-3 sm:p-4 transition-all duration-300 hover:border-app-primary/40 hover:bg-app-surface/80 hover:shadow-md"
        role="listitem"
      >
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-app-bg/80 text-app-primary transition-colors group-hover:bg-app-primary/10">
          <Icon icon={skill.icon} className="text-2xl" />
        </div>
        <span className="min-w-0 break-words text-sm font-medium text-app-text sm:text-body">
          {skill.name}
        </span>
      </article>
    </Reveal>
  );
}

function SkillCategory({ categoryKey, skills }) {
  const meta = CATEGORY_META[categoryKey];
  const categorySkills = skills.filter((skill) => skill.category === categoryKey);

  if (!meta || categorySkills.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="text-subtitle font-semibold text-app-primary">
        {meta.title}
      </h3>
      <div
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4"
        role="list"
        aria-label={`${meta.title} skills`}
      >
        {categorySkills.map((skill, index) => (
          <SkillCard key={skill.name} skill={skill} index={index} />
        ))}
      </div>
    </div>
  );
}

function ExpertiseSection({ skills }) {
  return (
    <SectionWrapper
      id="expertise"
      heading={{
        title: "Skills & Tools",
        description:
          "The same stack as my CV, grouped the way I use it in projects.",
      }}
    >
      <Reveal>
        <div className="space-y-10">
          {CATEGORY_ORDER.map((key) => (
            <SkillCategory key={key} categoryKey={key} skills={skills} />
          ))}
        </div>
      </Reveal>
    </SectionWrapper>
  );
}

export default ExpertiseSection;
