import { useReducedMotion } from "../hooks/useReducedMotion";
import { HiAcademicCap, HiBriefcase } from 'react-icons/hi2';
import { motion as Motion } from 'framer-motion';

export default function TimelineItem({ item, index, isLeft }) {
  const prefersReducedMotion = useReducedMotion();
  
  const Icon = item.type === 'education' ? HiAcademicCap : HiBriefcase;
  
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 24 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.12,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const content = (
    <div className={`flex flex-col gap-2 py-2 border-l-2 md:border-l-0 border-[var(--color-champagne)]/40 pl-5 md:pl-0 ${isLeft ? 'md:text-right md:items-end' : 'md:text-left md:items-start'}`}>
      <div className={`flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase text-[var(--color-mocha)] ${isLeft ? 'md:flex-row-reverse' : ''}`}>
        <Icon className="w-4 h-4 text-[var(--color-champagne)] shrink-0" />
        <span>{item.date}</span>
      </div>
      
      <h4 className="text-xl font-bold text-[var(--color-espresso)] font-['Space_Grotesk'] mt-1">
        {item.title}
      </h4>
      <p className="text-[var(--color-mocha)] font-medium text-sm">{item.company}</p>
      <p className="text-[var(--color-espresso)]/80 text-sm sm:text-base leading-relaxed mt-1 max-w-md">
        {item.description}
      </p>
    </div>
  );

  if (prefersReducedMotion) {
    return (
      <div className={`relative flex w-full ${isLeft ? 'md:justify-start' : 'md:justify-end'} justify-start`}>
        <div className="w-full md:w-[calc(50%-2.5rem)]">
          {content}
        </div>
        {/* Timeline dot */}
        <div className="hidden md:block absolute left-1/2 top-3 w-2.5 h-2.5 bg-[var(--color-mocha)] ring-4 ring-[var(--color-ivory)] rounded-full -translate-x-1/2" />
      </div>
    );
  }

  return (
    <Motion.div
      className={`relative flex w-full ${isLeft ? 'md:justify-start' : 'md:justify-end'} justify-start`}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="w-full md:w-[calc(50%-2.5rem)]">
        {content}
      </div>
      {/* Timeline dot */}
      <Motion.div 
        className="hidden md:block absolute left-1/2 top-3 w-2.5 h-2.5 bg-[var(--color-mocha)] ring-4 ring-[var(--color-ivory)] rounded-full -translate-x-1/2"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.12 + 0.2, type: "spring" }}
      />
    </Motion.div>
  );
}

