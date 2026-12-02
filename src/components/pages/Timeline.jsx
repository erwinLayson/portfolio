import { motion as Motion } from 'framer-motion';

// Data
import { experienceData, educationData } from '../../data/timelineData';
// Custom hooks
import { useReducedMotion } from '../../hooks/useReducedMotion';

// Components
import TimeLineCard from '../TimeLineCard';
import ContentHeader from '../shared/ContentHeader';

export function Timeline() {
  const prefersReducedMotion = useReducedMotion();

  const lineVariants = {
    hidden: { scaleY: 0 },
    visible: { 
      scaleY: 1,
      transition: { duration: 1.2, ease: "easeInOut" }
    }
  };

  return (
    <section className="py-16 md:py-24 px-4 md:px-10 max-w-6xl mx-auto flex flex-col gap-16">
      <ContentHeader
        eyebrow="Journey"
        label="Experience &"
        accent="Education"
        subtitle="My academic foundation and hands-on development work over the years."
        prefersReducedMotion={prefersReducedMotion}
      />

      <div className="relative max-w-5xl mx-auto w-full">
        {/* Subtle vertical editorial line */}
        <Motion.div 
          className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--color-champagne)]/70 via-[var(--color-champagne)]/35 to-transparent -translate-x-1/2 origin-top"
          variants={lineVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        />

        {/* Experience Section */}
        <div className="mb-20">
          <TimeLineCard items={experienceData} startIndex={0} />
        </div>

        {/* Education Section */}
        <div>
          <TimeLineCard items={educationData} startIndex={experienceData.content.length} />
        </div>
      </div>
    </section>
  );
}
