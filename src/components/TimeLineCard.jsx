import { useReducedMotion } from "../hooks/useReducedMotion";
import { motion as Motion } from 'framer-motion';
import DefaultTimelineItem from './TimelineItem';

export default function TimeLineCard({ items, startIndex = 0 }) {
  const prefersReducedMotion = useReducedMotion();
  return (
    <>
      <Motion.h3 
        className="text-sm font-semibold tracking-[0.2em] uppercase text-[var(--color-mocha)] text-center mb-10"
        initial={prefersReducedMotion ? {} : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {items.type}
      </Motion.h3>
      <div className="space-y-10 md:space-y-12">
        {items.content.map((item, index) => (
          <DefaultTimelineItem 
            key={item.id} 
            item={item} 
            index={index} 
            isLeft={(startIndex + index) % 2 === 0}
          />
        ))}
      </div>
    </>
  )
}