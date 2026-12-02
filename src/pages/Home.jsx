import { useCallback, useMemo } from 'react';
import { motion as Motion } from 'framer-motion';
import Particles from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';

import { AboutMeContent } from "../components/pages/About";
import { SkillSummary } from "../components/SkillsSummary";
import { Timeline } from "../components/pages/Timeline";
import { Project } from "../components/pages/Projects";
import { GithubActivity } from "../components/pages/GithubActivity";
import { Contacts } from "../components/pages/Contacts";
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
      <div id="home" className="relative min-h-screen w-full bg-[var(--primary)] flex flex-col items-center justify-center gap-10 pt-24 pb-24 overflow-hidden">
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
              Full-Stack Web Developer passionate about creating{' '}
              <span className="text-[var(--color-mocha)] font-medium">responsive</span> and{' '}
              <span className="text-[var(--color-mocha)] font-medium">secure</span> web applications.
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

          {/* Editorial Profile Portrait */}
          <Motion.div
            className="relative flex items-center justify-center shrink-0"
            variants={imageVariants}
          >
            {/* CSS-Only 3D Network Globe behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 sm:-inset-4 z-0"
              style={{
                maskImage: "linear-gradient(to bottom, black 74%, rgba(0, 0, 0, 0.55) 88%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 74%, rgba(0, 0, 0, 0.55) 88%, transparent 100%)",
              }}
            >
              <div className="globe-stage relative w-full h-full flex items-center justify-center">
                {/* Grounding ambient shadow */}
                <div className="globe-ambient-shadow absolute -bottom-3 left-1/2 -translate-x-1/2 w-[78%] h-10 rounded-full" />

                <div className="globe-sphere">
                  {/* Spherical radial lighting core */}
                  <div className="globe-core" />

                  {/* Rotating 3D wireframe meridians, latitudes, arcs & nodes */}
                  <div className="globe-wireframe">
                    {/* Longitude meridians */}
                    <span className="globe-meridian" style={{ transform: "rotateY(0deg)" }} />
                    <span className="globe-meridian" style={{ transform: "rotateY(36deg)" }}>
                      <span className="globe-node" style={{ top: "24%", left: "92%", animationDelay: "0.4s" }} />
                    </span>
                    <span className="globe-meridian" style={{ transform: "rotateY(72deg)" }}>
                      <span className="globe-node globe-node--sm" style={{ top: "70%", left: "8%", animationDelay: "1.3s" }} />
                    </span>
                    <span className="globe-meridian" style={{ transform: "rotateY(108deg)" }}>
                      <span className="globe-node" style={{ top: "18%", left: "16%", animationDelay: "2.1s" }} />
                    </span>
                    <span className="globe-meridian" style={{ transform: "rotateY(144deg)" }}>
                      <span className="globe-node globe-node--sm" style={{ top: "62%", left: "95%", animationDelay: "0.9s" }} />
                    </span>

                    {/* Latitude parallels placed mathematically on the sphere */}
                    <span className="globe-latitude w-full h-full" style={{ top: "50%" }} />
                    <span className="globe-latitude w-[86.6%] h-[86.6%]" style={{ top: "25%" }} />
                    <span className="globe-latitude w-[86.6%] h-[86.6%]" style={{ top: "75%" }} />
                    <span className="globe-latitude w-[50%] h-[50%]" style={{ top: "6.7%" }} />
                    <span className="globe-latitude w-[50%] h-[50%]" style={{ top: "93.3%" }} />

                    {/* Curved network connection paths */}
                    <span className="globe-arc" style={{ transform: "rotateX(58deg) rotateY(22deg)" }}>
                      <span className="globe-node" style={{ top: "50%", left: "0%", animationDelay: "1.7s" }} />
                      <span className="globe-node globe-node--sm" style={{ top: "12%", left: "78%", animationDelay: "2.8s" }} />
                    </span>
                    <span className="globe-arc globe-arc--solid" style={{ transform: "rotateX(-48deg) rotateY(-34deg)" }}>
                      <span className="globe-node" style={{ top: "86%", left: "26%", animationDelay: "0.6s" }} />
                      <span className="globe-node globe-node--sm" style={{ top: "20%", left: "86%", animationDelay: "2.2s" }} />
                    </span>
                  </div>

                  {/* Orbital arcs surrounding the globe */}
                  <span className="globe-orbit globe-orbit--primary">
                    <span className="globe-node" style={{ top: "50%", left: "0%", animationDelay: "1.1s" }} />
                  </span>
                  <span className="globe-orbit globe-orbit--secondary">
                    <span className="globe-node globe-node--sm" style={{ top: "14%", left: "84%", animationDelay: "2.5s" }} />
                  </span>
                </div>
              </div>
            </div>

            <div
              className={`relative z-10 w-60 sm:w-64 md:w-76 lg:w-[22rem] xl:w-[24rem] aspect-square ${
                prefersReducedMotion ? "" : "animate-float"
              }`}
            >
              <img
                src={profile}
                alt="Erwin B. Layson"
                width={1254}
                height={1254}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover object-top drop-shadow-[0_18px_30px_rgba(48,37,31,0.14)]"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, black 72%, rgba(0, 0, 0, 0.78) 85%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 72%, rgba(0, 0, 0, 0.78) 85%, transparent 100%)",
                }}
              />
            </div>
          </Motion.div>
        </Motion.div>

        {/* Skill Summary Marquee inside Hero */}
        <SkillSummary />

        {/* Scroll indicator */}
        <Motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[2]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <Motion.div
            className="w-6 h-10 border-2 border-[var(--color-champagne)] hover:border-[var(--color-mocha)] transition-colors duration-300 rounded-full flex justify-center p-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <div className="w-1 h-2 bg-[var(--color-mocha)] rounded-full" />
          </Motion.div>
        </Motion.div>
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

      {/* GitHub Activity Section */}
      <div id="githubActivity" className="w-full bg-[var(--primary)] text-[var(--tertiary)]">
        <GithubActivity />
      </div>

      {/* Contacts Section */}
      <Contacts />
    </>
  );
}
