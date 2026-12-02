import { motion as Motion } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import ContentHeader from "../shared/ContentHeader";

export function AboutMeContent() {
  const prefersReducedMotion = useReducedMotion();

  const paragraphs = [
    <>
      Hi, I&apos;m <span className="text-[var(--color-espresso)] font-semibold">Erwin B. Layson</span>, a BSIT student who enjoys building full-stack web applications and learning how things work behind the scenes.
    </>,
    <>
      I&apos;m a curious and patient learner who likes solving problems, especially when it comes to debugging and improving user experience. I enjoy turning ideas into working systems and take satisfaction in writing <span className="text-[var(--color-mocha)] font-medium">clean, organized, and readable code</span>. When something doesn&apos;t work, I see it as a challenge to learn rather than a setback.
    </>,
    <>
      I primarily work with <span className="text-[var(--color-mocha)] font-medium">React (Vite)</span> for frontend development, CSS and Tailwind CSS for styling, and <span className="text-[var(--color-mocha)] font-medium">Node.js with Express</span> for backend development. I&apos;m comfortable building RESTful APIs, implementing JWT-based authentication, handling cookies and routing, and connecting applications to databases.
    </>,
    <>
      Alongside my academic projects, I&apos;ve worked on freelance, school-related web systems for classmates and students from other sections and schools. These experiences helped me improve my communication skills, understand real user needs, and deliver functional solutions within academic deadlines.
    </>,
  ];

  return (
    <section className="py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      <div className="lg:col-span-4">
        <ContentHeader
          eyebrow="Introduction"
          label="About"
          accent="Me"
          align="left"
          prefersReducedMotion={prefersReducedMotion}
        />
      </div>

      <div className="lg:col-span-8 max-w-3xl flex flex-col gap-6 text-[var(--color-espresso)]/85 text-base sm:text-lg leading-[1.8]">
        {paragraphs.map((paragraph, index) => (
          <Motion.p
            key={index}
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 * index, duration: 0.5 }}
          >
            {paragraph}
          </Motion.p>
        ))}
      </div>
    </section>
  );
}
