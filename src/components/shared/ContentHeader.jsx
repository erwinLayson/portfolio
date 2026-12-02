import { motion as Motion } from "framer-motion";

function ContentHeader({
  label,
  accent,
  eyebrow,
  subtitle,
  align = "center",
  prefersReducedMotion,
}) {
  const isCentered = align === "center";

  return (
    <Motion.div
      className={`flex flex-col gap-3 ${
        isCentered ? "items-center text-center" : "items-center md:items-start text-center md:text-start"
      }`}
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {eyebrow && (
        <div className="flex items-center gap-3">
          <span className="w-8 h-px bg-[var(--color-champagne)]/70" />
          <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[var(--color-mocha)]">
            {eyebrow}
          </span>
          {isCentered && <span className="w-8 h-px bg-[var(--color-champagne)]/70" />}
        </div>
      )}

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-['Space_Grotesk'] text-[var(--color-espresso)] tracking-tight">
        {label}
        {accent && (
          <>
            {" "}
            <span className="bg-gradient-to-r from-[var(--color-mocha)] to-[var(--color-champagne)] bg-clip-text text-transparent">
              {accent}
            </span>
          </>
        )}
      </h2>

      {subtitle && (
        <p className="text-sm sm:text-base text-[var(--color-espresso)]/75 max-w-xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </Motion.div>
  );
}

export default ContentHeader;