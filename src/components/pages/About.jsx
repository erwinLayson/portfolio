import { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import {
  HiCodeBracket,
  HiDevicePhoneMobile,
  HiServerStack,
  HiCircleStack,
  HiCloud,
  HiChevronDown,
} from "react-icons/hi2";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useIsMobile } from "../../hooks/useIsMobile";
import ContentHeader from "../shared/ContentHeader";

import profile from "../../assets/me.png";

function TechGroupItem({ group }) {
  const Icon = group.icon;
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 text-[var(--color-mocha)] shrink-0" />
        <h3 className="text-sm font-semibold tracking-wide text-[var(--color-espresso)] font-['Space_Grotesk']">
          {group.title}
        </h3>
      </div>
      <p className="text-sm text-[var(--color-espresso)]/75 leading-relaxed pl-6">
        {group.items}
      </p>
    </div>
  );
}

export function AboutMeContent() {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const [isTechOpen, setIsTechOpen] = useState(false);
  const [isBioExpanded, setIsBioExpanded] = useState(false);
  const isMobileCollapsed = isMobile && !isBioExpanded;

  const paragraphs = [
    <>
      Hi, I&apos;m <span className="text-[var(--color-espresso)] font-medium">Erwin B. Layson</span>, a{" "}
      <span className="text-[var(--color-mocha)] font-medium">Full-Stack Web Developer</span> passionate about building functional, user-friendly, and secure web applications.
    </>,
    <>
      I enjoy solving problems, exploring how systems work behind the scenes, and turning ideas into practical solutions. I value writing{" "}
      <span className="text-[var(--color-mocha)] font-medium">clean, organized, and maintainable code</span>, continuously improving my development skills, and creating applications that address real-world needs.
    </>,
    <>
      My primary technology stack includes{" "}
      <span className="text-[var(--color-mocha)] font-medium">React, TypeScript, Node.js, and Express.js</span>. I work on both frontend and backend development, building responsive interfaces, developing{" "}
      <span className="text-[var(--color-mocha)] font-medium">RESTful APIs</span>, implementing{" "}
      <span className="text-[var(--color-mocha)] font-medium">JWT-based authentication</span> and role-based access control, and integrating relational and NoSQL databases.
    </>,
    <>
      I also have hands-on experience with{" "}
      <span className="text-[var(--color-mocha)] font-medium">application deployment and server management</span>, using{" "}
      <span className="text-[var(--color-mocha)] font-medium">Microsoft Azure</span> and{" "}
      <span className="text-[var(--color-mocha)] font-medium">Linux-based VPS</span> environments. I&apos;ve worked with technologies such as Ubuntu, Nginx, PM2, and Docker while configuring and deploying web application backends and managing server environments.
    </>,
    <>
      Beyond personal and academic projects, I&apos;ve developed freelance and school-related web systems for classmates, students, and educational organizations. These experiences have helped me understand different user requirements, translate ideas into functional applications, and deliver practical solutions within project deadlines.
    </>,
    <>
      I&apos;m continuously expanding my knowledge of{" "}
      <span className="text-[var(--color-mocha)] font-medium">software architecture, database design, system security, and cloud infrastructure</span> to build applications that are not only functional but also reliable, maintainable, and scalable.
    </>,
  ];

  const techGroups = [
    {
      title: "Frontend Development",
      icon: HiCodeBracket,
      items: "React, TypeScript, Vite, Tailwind CSS",
    },
    {
      title: "Mobile Development",
      icon: HiDevicePhoneMobile,
      items: "React Native, Expo",
    },
    {
      title: "Backend Development",
      icon: HiServerStack,
      items: "Node.js, Express.js, RESTful APIs, JWT, RBAC",
    },
    {
      title: "Database Management",
      icon: HiCircleStack,
      items: "MySQL, TiDB, PostgreSQL, MongoDB",
    },
    {
      title: "Deployment & Infrastructure",
      icon: HiCloud,
      items: "Microsoft Azure, Linux VPS, Ubuntu, Nginx, PM2, Docker",
    },
  ];

  return (
    <section className="py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      <div className="lg:col-span-4 flex flex-col gap-6 items-center md:items-start">
        <ContentHeader
          eyebrow="Introduction"
          label="About"
          accent="Me"
          align="left"
          prefersReducedMotion={prefersReducedMotion}
        />

        <Motion.div
          className="w-full max-w-[310px] sm:max-w-[300px] lg:max-w-full aspect-[3/4] overflow-hidden bg-[var(--color-sand)]/40 shadow-[0_14px_34px_rgba(48,37,31,0.1)]"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <img
            src={profile}
            alt="Erwin B. Layson"
            width={1254}
            height={1254}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top block"
          />
        </Motion.div>

        {/* Mobile Dropdown Technology Summary (< md) */}
        <div className="w-full md:hidden pt-3 border-t border-[var(--color-sand)]">
          <button
            type="button"
            onClick={() => setIsTechOpen((prev) => !prev)}
            aria-expanded={isTechOpen}
            aria-controls="mobile-tech-dropdown"
            className="w-full flex items-center justify-between py-2 bg-transparent border-0 text-[var(--color-espresso)] hover:text-[var(--color-mocha)] transition-colors duration-200 cursor-pointer"
          >
            <span className="flex items-center gap-2.5 text-sm font-semibold font-['Space_Grotesk'] tracking-wide">
              <HiCodeBracket className="w-4 h-4 text-[var(--color-mocha)] shrink-0" />
              <span>Technical Stack</span>
            </span>
            <HiChevronDown
              className={`w-4 h-4 text-[var(--color-mocha)] transition-transform duration-300 ${isTechOpen ? "rotate-180" : ""
                }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {isTechOpen && (
              <Motion.div
                id="mobile-tech-dropdown"
                className="overflow-hidden"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.15 : 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="pt-4 pb-2 px-1 grid grid-cols-1 gap-4">
                  {techGroups.map((group) => (
                    <TechGroupItem key={group.title} group={group} />
                  ))}
                </div>
              </Motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Tablet & Desktop Technology Summary (>= md) */}
        <Motion.div
          className="hidden md:grid w-full pt-4 border-t border-[var(--color-sand)] sm:grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-5"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.15 }}
        >
          {techGroups.map((group) => (
            <TechGroupItem key={group.title} group={group} />
          ))}
        </Motion.div>
      </div>

      <div className="lg:col-span-8 max-w-3xl flex flex-col gap-5 text-[var(--color-espresso)]/85 text-base sm:text-lg leading-[1.8]">
        {paragraphs.slice(0, 2).map((paragraph, index) => (
          <Motion.p
            key={index}
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 * index, duration: 0.5 }}
          >
            {paragraph}
          </Motion.p>
        ))}

        <div className="relative">
          <Motion.div
            id="about-bio-more"
            className="overflow-hidden md:!h-auto md:!overflow-visible"
            initial={false}
            animate={{ height: isMobileCollapsed ? "4.25rem" : "auto" }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="flex flex-col gap-5">
              {paragraphs.slice(2).map((paragraph, index) => (
                <p key={index + 2}>{paragraph}</p>
              ))}
            </div>
          </Motion.div>

          {/* Soft bottom fade on mobile when collapsed */}
          <div
            aria-hidden="true"
            className={`md:hidden pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--color-ivory)] via-[var(--color-ivory)]/85 to-transparent transition-opacity duration-300 ${
              isMobileCollapsed ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        {/* Centered plain-text toggle with disconnected left/right lines (mobile only) */}
        <div
          className={`md:hidden w-full flex items-center gap-5 pt-2 pb-3 transition-shadow duration-300 ${
            isMobileCollapsed
              ? "shadow-[0_14px_24px_-16px_rgba(48,37,31,0.18)]"
              : ""
          }`}
        >
          <span aria-hidden="true" className="flex-1 h-px bg-[var(--color-champagne)]/45" />
          <button
            type="button"
            onClick={() => setIsBioExpanded((prev) => !prev)}
            aria-expanded={isBioExpanded}
            aria-controls="about-bio-more"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-mocha)] hover:text-[var(--color-espresso)] transition-colors duration-200 cursor-pointer shrink-0 bg-transparent border-0 p-0"
          >
            <span>{isBioExpanded ? "Show less" : "See all"}</span>
            <HiChevronDown
              className={`w-4 h-4 transition-transform duration-300 ${isBioExpanded ? "rotate-180" : ""
                }`}
            />
          </button>
          <span aria-hidden="true" className="flex-1 h-px bg-[var(--color-champagne)]/45" />
        </div>
      </div>
    </section>
  );
}
