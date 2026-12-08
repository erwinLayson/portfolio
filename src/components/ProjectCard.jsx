import { useId, useState } from "react";
import { FaArrowRight, FaGithub } from "react-icons/fa";
import {
  HiChevronDown,
  HiCodeBracket,
  HiServerStack,
  HiCloud,
} from "react-icons/hi2";
import { AnimatePresence, motion as Motion } from "framer-motion";

// Custom hooks
import { useReducedMotion } from "../hooks/useReducedMotion";

const TECH_CATEGORIES = [
  { key: "frontend", label: "Frontend", icon: HiCodeBracket },
  { key: "backend", label: "Backend", icon: HiServerStack },
  { key: "deployment", label: "Deployment", icon: HiCloud },
];

function CollapsibleSection({
  title,
  icon,
  isOpen,
  onToggle,
  prefersReducedMotion,
  children,
}) {
  const panelId = useId();
  const SectionIcon = icon;

  return (
    <div className="pt-3 border-t border-[var(--color-sand)]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="w-full flex items-center justify-between py-1.5 bg-transparent border-0 text-[var(--color-espresso)] hover:text-[var(--color-mocha)] transition-colors duration-200 cursor-pointer"
      >
        <span className="flex items-center gap-2 text-sm font-semibold font-['Space_Grotesk'] tracking-wide">
          {SectionIcon && (
            <SectionIcon className="w-4 h-4 text-[var(--color-mocha)] shrink-0" />
          )}
          <span>{title}</span>
        </span>
        <HiChevronDown
          className={`w-4 h-4 text-[var(--color-mocha)] transition-transform duration-300 ${isOpen ? "rotate-180" : ""
            }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <Motion.div
            id={panelId}
            className="overflow-hidden"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {children}
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProjectCard({ project, index }) {
  const prefersReducedMotion = useReducedMotion();
  const [isDescExpanded, setIsDescExpanded] = useState(false);
  const [isTechOpen, setIsTechOpen] = useState(false);
  const descPanelId = useId();
  const isEven = index % 2 === 0;
  const CategoryIcon = project.categoryIcon;
  const trimmedCodeLink = project.codeLink?.trim() || "";
  const trimmedSiteLink = project.siteLink?.trim() || "";
  const isCodeEnabled = Boolean(trimmedCodeLink) && project.enableCodeLink !== false;
  const isLiveDemoEnabled = Boolean(trimmedSiteLink) && project.enableSiteLink !== false;
  const previewHref = isLiveDemoEnabled
    ? trimmedSiteLink
    : isCodeEnabled
      ? trimmedCodeLink
      : undefined;

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const previewImage = (
    <img
      src={project.image}
      alt={project.projectTitle}
      className="w-full h-auto object-contain block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      loading="lazy"
    />
  );

  return (
    <Motion.article
      className={`group flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"
        } items-center gap-8 lg:gap-12`}
      variants={prefersReducedMotion ? {} : cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      {/* Borderless Project Preview preserving original screenshot proportions */}
      {previewHref ? (
        <a
          href={previewHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.projectTitle}`}
          className="w-full lg:w-[48%] overflow-hidden shadow-[0_14px_34px_rgba(48,37,31,0.12)] block"
        >
          {previewImage}
        </a>
      ) : (
        <div className="w-full lg:w-[48%] overflow-hidden shadow-[0_14px_34px_rgba(48,37,31,0.12)]">
          {previewImage}
        </div>
      )}

      {/* Content Details Panel */}
      <div className="w-full lg:w-[52%] flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-3">
          {/* Category Label */}
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-[var(--color-sand)]/70 text-xs font-medium text-[var(--color-espresso)]">
            {CategoryIcon && <CategoryIcon className="w-3.5 h-3.5 text-[var(--color-mocha)]" />}
            <span>{project.category}</span>
          </div>

          {/* Title & Tagline */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-[var(--color-espresso)] group-hover:text-[var(--color-mocha)] transition-colors">
              {project.projectTitle}
            </h3>
            {project.subtitle && (
              <p className="text-[var(--color-mocha)] font-semibold text-sm sm:text-base mt-1">
                {project.subtitle}
              </p>
            )}
          </div>

          {/* Project Description with About-style partial collapse + "See all" toggle */}
          {(project.problem || project.solution || project.description) && (
            <div className="flex flex-col">
              <div className="relative">
                <Motion.div
                  id={descPanelId}
                  className="overflow-hidden"
                  initial={false}
                  animate={{ height: isDescExpanded ? "auto" : "6.25rem" }}
                  transition={{
                    duration: prefersReducedMotion ? 0.15 : 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {project.problem || project.solution ? (
                    <div className="flex flex-col gap-3 text-[var(--color-espresso)]/80 text-sm sm:text-base leading-relaxed">
                      {project.problem && (
                        <div>
                          <span className="block font-semibold text-[var(--color-espresso)]">
                            Problem:
                          </span>
                          <p>{project.problem}</p>
                        </div>
                      )}
                      {project.solution && (
                        <div>
                          <span className="block font-semibold text-[var(--color-espresso)]">
                            Proposed Solution:
                          </span>
                          <p>{project.solution}</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-[var(--color-espresso)]/80 text-sm sm:text-base leading-relaxed">
                      {project.description}
                    </p>
                  )}
                </Motion.div>

                {/* Soft bottom fade when collapsed */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[var(--color-ivory)] via-[var(--color-ivory)]/85 to-transparent transition-opacity duration-300 ${
                    isDescExpanded ? "opacity-0" : "opacity-100"
                  }`}
                />
              </div>

              {/* Centered plain-text toggle with disconnected left/right lines */}
              <div
                className={`w-full flex items-center gap-5 pt-2 pb-1 transition-shadow duration-300 ${
                  !isDescExpanded
                    ? "shadow-[0_14px_24px_-16px_rgba(48,37,31,0.18)]"
                    : ""
                }`}
              >
                <span aria-hidden="true" className="flex-1 h-px bg-[var(--color-champagne)]/45" />
                <button
                  type="button"
                  onClick={() => setIsDescExpanded((prev) => !prev)}
                  aria-expanded={isDescExpanded}
                  aria-controls={descPanelId}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-mocha)] hover:text-[var(--color-espresso)] transition-colors duration-200 cursor-pointer shrink-0 bg-transparent border-0 p-0"
                >
                  <span>{isDescExpanded ? "Show less" : "See all"}</span>
                  <HiChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      isDescExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <span aria-hidden="true" className="flex-1 h-px bg-[var(--color-champagne)]/45" />
              </div>
            </div>
          )}

          {/* Collapsible Technology Stack Dropdown */}
          {project.technology && (
            <CollapsibleSection
              title="Technology Used"
              icon={HiCodeBracket}
              isOpen={isTechOpen}
              onToggle={() => setIsTechOpen((prev) => !prev)}
              prefersReducedMotion={prefersReducedMotion}
            >
              <div className="pt-3 pb-1 flex flex-col gap-3">
                {TECH_CATEGORIES.map((category) => {
                  const value = project.technology[category.key];
                  if (!value) return null;
                  const GroupIcon = category.icon;
                  return (
                    <div key={category.key} className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <GroupIcon className="w-4 h-4 text-[var(--color-mocha)] shrink-0" />
                        <h4 className="text-sm font-semibold tracking-wide text-[var(--color-espresso)] font-['Space_Grotesk']">
                          {category.label}
                        </h4>
                      </div>
                      <p className="text-sm text-[var(--color-espresso)]/75 leading-relaxed pl-6">
                        {value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CollapsibleSection>
          )}
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center justify-start gap-2.5 pt-1">
          {isCodeEnabled ? (
            <Motion.a
              href={trimmedCodeLink}
              target="_blank"
              rel="noopener noreferrer"
              title="View Source Code"
              aria-label={`View ${project.projectTitle} source code on GitHub`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[var(--color-champagne)]/50 bg-[var(--color-ivory)] text-[var(--color-espresso)] hover:bg-[var(--color-sand)] text-xs font-semibold transition-colors duration-300"
              whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaGithub className="w-3.5 h-3.5" />
              <span>Code</span>
            </Motion.a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Source code link unavailable"
              aria-label={`${project.projectTitle} source code link disabled`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[var(--color-sand)] bg-[var(--color-sand)]/30 text-[var(--color-espresso)]/40 text-xs font-semibold cursor-not-allowed"
            >
              <FaGithub className="w-3.5 h-3.5" />
              <span>Code</span>
            </button>
          )}

          {isLiveDemoEnabled ? (
            <Motion.a
              href={trimmedSiteLink}
              target="_blank"
              rel="noopener noreferrer"
              title="View Live Demo"
              aria-label={`Open ${project.projectTitle} live demo`}
              className="group/btn w-10 h-10 rounded-full border border-[var(--color-champagne)]/60 bg-[var(--color-ivory)] text-[var(--color-mocha)] hover:bg-[var(--color-mocha)] hover:text-white hover:border-[var(--color-mocha)] flex items-center justify-center transition-colors duration-300"
              whileHover={prefersReducedMotion ? {} : { scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
            </Motion.a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Live demo unavailable"
              aria-label={`${project.projectTitle} live demo disabled`}
              className="w-10 h-10 rounded-full border border-[var(--color-sand)] bg-[var(--color-sand)]/30 text-[var(--color-espresso)]/35 flex items-center justify-center cursor-not-allowed"
            >
              <FaArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </Motion.article>
  );
}