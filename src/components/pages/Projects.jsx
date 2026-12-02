import { motion as Motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { Projects } from "../../data/projectData";
import { useReducedMotion } from "../../hooks/useReducedMotion";

// Components
import ProjectCard from "../ProjectCard";
import ContentHeader from "../shared/ContentHeader";

export function Project() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="flex flex-col py-12 md:py-16 px-2 sm:px-5 gap-14">
      <ContentHeader
        eyebrow="MY WORKS"
        label="Featured"
        accent="Projects"
        subtitle="A showcase of my development journey, from academic systems to real-world solutions."
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Alternating Horizontal Showcase Rows */}
      <div className="flex flex-col gap-14">
        {Projects.map((project, index) => (
          <ProjectCard key={project.projectTitle} project={project} index={index} />
        ))}
      </div>

      {/* Bottom CTA */}
      <Motion.div
        className="flex items-center justify-center gap-4 pt-4"
        initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <span className="hidden sm:block flex-1 max-w-[12rem] h-px bg-[var(--color-champagne)]/45" />
        <Motion.a
          href="https://github.com/erwinLayson?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="group/cta inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[var(--color-mocha)] hover:bg-[var(--color-espresso)] text-white text-sm font-semibold shadow-sm transition-colors duration-300"
          whileHover={prefersReducedMotion ? {} : { scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>View More Projects</span>
          <FaArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" />
        </Motion.a>
        <span className="hidden sm:block flex-1 max-w-[12rem] h-px bg-[var(--color-champagne)]/45" />
      </Motion.div>
    </section>
  );
}