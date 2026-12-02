import { FaArrowRight, FaGithub } from "react-icons/fa";
import { motion as Motion } from "framer-motion";

// Custom hooks
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function ProjectCard({ project, index }) {
  const prefersReducedMotion = useReducedMotion();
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

          {/* Description */}
          <p className="text-[var(--color-espresso)]/80 text-sm sm:text-base leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Bottom Bar: Tech Stack Badges & Action Links */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            {project.techStack?.map((tech) => {
              const TechIcon = tech.icon;
              return (
                <span
                  key={tech.name}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-sand)]/70 text-xs font-medium text-[var(--color-espresso)]"
                >
                  {TechIcon && <TechIcon className="w-3.5 h-3.5 text-[var(--color-mocha)]" />}
                  {tech.name}
                </span>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5 ml-auto">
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
      </div>
    </Motion.article>
  );
}