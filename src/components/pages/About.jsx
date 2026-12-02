import { motion as Motion } from "framer-motion";
import {
  HiCodeBracket,
  HiServerStack,
  HiCircleStack,
  HiCloud,
} from "react-icons/hi2";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import ContentHeader from "../shared/ContentHeader";

import profile from "../../assets/me.png";

export function AboutMeContent() {
  const prefersReducedMotion = useReducedMotion();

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
          className="w-full max-w-[280px] sm:max-w-[300px] lg:max-w-full aspect-[3/4] rounded-2xl overflow-hidden bg-[var(--color-sand)]/40 shadow-[0_14px_34px_rgba(48,37,31,0.1)]"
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

        {/* Understated Technology Summary */}
        <Motion.div
          className="w-full pt-4 border-t border-[var(--color-sand)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-x-6 gap-y-5"
          initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.15 }}
        >
          {techGroups.map((group) => {
            const Icon = group.icon;
            return (
              <div key={group.title} className="flex flex-col gap-1">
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
          })}
        </Motion.div>
      </div>

      <div className="lg:col-span-8 max-w-3xl flex flex-col gap-5 text-[var(--color-espresso)]/85 text-base sm:text-lg leading-[1.8]">
        {paragraphs.map((paragraph, index) => (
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
      </div>
    </section>
  );
}
