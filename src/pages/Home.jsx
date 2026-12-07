import { useCallback, useMemo } from 'react';
import { motion as Motion } from 'framer-motion';
import Particles from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

import { AboutMeContent } from "../components/pages/About";
import { SkillSummary } from "../components/SkillsSummary";
import { Timeline } from "../components/pages/Timeline";
import { Project } from "../components/pages/Projects";
import { Gallery } from "../components/pages/Gallery";
import { GithubActivity } from "../components/pages/GithubActivity";
import { Contacts } from "../components/pages/Contacts";
import { NetworkGlobe } from "../components/NetworkGlobe";
import { AnimatedSection } from "../components/shared/AnimatedSection";
import { useIsMobile } from "../hooks/useIsMobile";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { getParticlesConfig } from "../config/particlesConfig";
import profile from "../assets/me.png";

export function Home() {
  const isMobile = useIsMobile();
  const prefersReducedMotion = useReducedMotion();

  const particlesConfig = useMemo(() => getParticlesConfig(isMobile), [isMobile]);

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  // Animation variants for staggered text
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, y: 18, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <>
      {/* Hero Section */}
      <div id="home" className="relative min-h-screen w-full bg-[var(--primary)] flex flex-col items-center justify-center gap-2 md:gap-2 pt-12 pb-12 overflow-hidden">
        {/* Particles Background */}
        {!prefersReducedMotion && (
          <Particles
            id="tsparticles"
            className="absolute inset-0 z-0"
            init={particlesInit}
            options={particlesConfig}
          />
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--primary)] z-[1]" />

        {/* Hero Content */}
        <Motion.div
          className="relative z-[2] flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-14 lg:gap-20 px-6 w-full max-w-6xl"
          variants={containerVariants}
          initial={prefersReducedMotion ? "visible" : "hidden"}
          animate="visible"
        >
          {/* Text Content */}
          <Motion.div
            className="flex flex-col gap-6 justify-center items-center md:items-start text-center md:text-left max-w-xl"
            variants={containerVariants}
          >
            <Motion.span
              className="text-[var(--color-mocha)] font-semibold tracking-wider uppercase text-sm"
              variants={itemVariants}
            >
              Welcome to my portfolio
            </Motion.span>

            <Motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--color-espresso)] font-['Space_Grotesk'] leading-tight"
              variants={itemVariants}
            >
              Hi, I'm{' '}
              <span className="gradient-text">Erwin B. Layson</span>
            </Motion.h1>

            <Motion.p
              className="text-lg sm:text-xl text-[var(--color-espresso)]/85 leading-relaxed"
              variants={itemVariants}
            >
              I build full-stack web applications using{' '}
              <span className="text-[var(--color-mocha)] font-semibold">
                React, TypeScript, Node.js, and Express
              </span>
              , and handle application deployment and server management using{' '}
              <span className="text-[var(--color-mocha)] font-semibold">
                Microsoft Azure VPS, Nginx, PM2, and DNS configuration
              </span>
              .
            </Motion.p>

            <Motion.div
              className="flex gap-4 mt-4"
              variants={itemVariants}
            >
              <Motion.a
                href="#projects"
                className="px-6 py-3 bg-[var(--color-mocha)] hover:bg-[var(--color-espresso)] text-white font-semibold rounded-lg shadow-sm transition-all duration-300"
                whileHover={prefersReducedMotion ? {} : { scale: 1.02, y: -1, boxShadow: "0 8px 20px rgba(48, 37, 31, 0.18)" }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
              >
                View Projects
              </Motion.a>
              <Motion.a
                href="#contacts"
                className="px-6 py-3 border border-[var(--color-champagne)] bg-[var(--color-sand)]/30 text-[var(--color-espresso)] hover:bg-[var(--color-sand)] hover:border-[var(--color-mocha)] font-semibold rounded-lg transition-all duration-300"
                whileHover={prefersReducedMotion ? {} : { scale: 1.02, y: -1 }}
                whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
              >
                Contact Me
              </Motion.a>
            </Motion.div>
          </Motion.div>

          {/* Right Side: Large Integrated Portrait + Constellation Network Globe */}
          <Motion.div
            className="order-1 md:order-2 md:col-span-6 relative flex items-end justify-center mx-auto w-[21rem] sm:w-[25rem] md:w-full md:max-w-[29rem] lg:max-w-[33rem] xl:max-w-[35rem] aspect-square"
            variants={imageVariants}
          >
            {/* Subtle Warm Beige Sphere & Triangulated Network Globe */}
            <NetworkGlobe prefersReducedMotion={prefersReducedMotion} />

            {/* Large Foreground Portrait aligned to the bottom of the network globe (8% from bottom) */}
            <div className="relative z-10 w-[84%] sm:w-[86%] aspect-square mb-[8%]">
              <img
                src={profile}
                alt="Erwin B. Layson"
                width={1254}
                height={1254}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover object-top"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, black 62%, rgba(0, 0, 0, 0.74) 82%, transparent 98%), linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 62%, rgba(0, 0, 0, 0.74) 82%, transparent 98%), linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
                  maskComposite: "intersect",
                  WebkitMaskComposite: "source-in",
                }}
              />
            </div>

            {/* Seamless Warm Ivory bottom mist aligned across the globe & portrait baseline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%] z-20 bg-gradient-to-t from-[var(--color-ivory)] from-30% via-[var(--color-ivory)]/80 via-60% to-transparent"
            />
          </Motion.div>
        </Motion.div>

        {/* Skill Summary Marquee inside Hero */}
        <SkillSummary />
      </div>

      {/* About Section */}
      <div id="aboutMe" className="w-full bg-[var(--primary)] p-4 md:p-10 text-[var(--tertiary)]">
        <AnimatedSection className="flex flex-col gap-10 p-5 max-w-6xl mx-auto">
          <AboutMeContent />
        </AnimatedSection>
      </div>

      {/* Timeline Section */}
      <div id="timeline" className="w-full bg-[var(--primary)] text-[var(--tertiary)]">
        <Timeline />
      </div>

      {/* Projects Section */}
      <div id="projects" className="w-full p-4 md:p-10 bg-[var(--primary)] text-[var(--tertiary)]">
        <div className="max-w-6xl mx-auto">
          <Project />
        </div>
      </div>

      {/* Gallery Section */}
      <div id="gallery" className="w-full bg-[var(--primary)] text-[var(--tertiary)]">
        <Gallery />
      </div>

      {/* GitHub Activity Section */}
      <div id="githubActivity" className="w-full bg-[var(--primary)] text-[var(--tertiary)]">
        <GithubActivity />
      </div>

      {/* Contacts Section */}
      <Contacts />
    </>
  );
}
