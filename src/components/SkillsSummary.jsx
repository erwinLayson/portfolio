import { motion as Motion } from "framer-motion";
import { skills } from "../data/skillsData";
import { useReducedMotion } from "../hooks/useReducedMotion";

export function SkillSummary() {
  const prefersReducedMotion = useReducedMotion();

  const allSkills = [
    ...skills.frontend,
    ...skills.backend,
    ...skills.database,
    ...skills.infrastructure,
  ];

  const marqueeItems = prefersReducedMotion ? allSkills : [...allSkills, ...allSkills];

  return (
    <Motion.section
      aria-label="Skill Summary"
      className="relative z-[2] w-full max-w-6xl mx-auto px-6 flex flex-col gap-3"
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.6 }}
    >
      <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-mocha)] text-center md:text-left">
        Tech Stack &amp; Skills
      </p>

      <div
        className="relative w-full overflow-hidden py-2"
        style={
          prefersReducedMotion
            ? undefined
            : {
                maskImage:
                  "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              }
        }
      >
        <div
          className={`flex items-center gap-3 ${
            prefersReducedMotion
              ? "flex-wrap justify-center md:justify-start"
              : "w-max animate-marquee-rtl"
          }`}
        >
          {marqueeItems.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={`${skill.name}-${index}`}
                className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full whitespace-nowrap shrink-0 text-[var(--color-espresso)]/85 hover:bg-[var(--color-sand)]/55 hover:text-[var(--color-mocha)] transition-colors duration-200 cursor-default"
              >
                {Icon && <Icon className={`w-4 h-4 shrink-0 ${skill.color}`} />}
                <span className="text-sm font-medium">
                  {skill.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Motion.section>
  );
}
