import { motion as Motion } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";

import { socialLinks } from "../../data/contactData";
import ContentHeader from "../shared/ContentHeader";

function SocialLinkRow({ social, index }) {
  const prefersReducedMotion = useReducedMotion();
  const Icon = social.icon;

  return (
    <Motion.a
      href={social.link}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 py-4 border-b border-[var(--color-sand)] group transition-colors duration-300"
      initial={prefersReducedMotion ? {} : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.45 }}
      whileHover={prefersReducedMotion ? {} : { x: 4 }}
    >
      <div className="p-3 rounded-full bg-[var(--color-sand)]/70 text-[var(--color-mocha)] group-hover:bg-[var(--color-mocha)] group-hover:text-white transition-colors duration-300">
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <p className="font-semibold text-base sm:text-lg text-[var(--color-espresso)] group-hover:text-[var(--color-mocha)] transition-colors">
          {social.name}
        </p>
        <p className="text-sm text-[var(--color-espresso)]/65">Click to connect</p>
      </div>
      <span className="text-[var(--color-mocha)] opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
        →
      </span>
    </Motion.a>
  );
}

export function Contacts() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div id="contacts" className="w-full py-16 md:py-24 px-4 md:px-10 bg-[var(--primary)] text-[var(--tertiary)]">
      <div className="max-w-6xl mx-auto">
        <section className="flex flex-col gap-12 p-2 sm:p-5">
          <ContentHeader
            eyebrow="Contact"
            label="Get In"
            accent="Touch"
            align="left"
            prefersReducedMotion={prefersReducedMotion}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Contact Form */}
            <Motion.article
              className="lg:col-span-7"
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <h3 className="text-xl sm:text-2xl font-bold mb-6 font-['Space_Grotesk'] text-[var(--color-espresso)]">
                Send a Message
              </h3>
              <form className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="senderEmail" className="text-sm font-medium text-[var(--color-espresso)]">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="senderEmail"
                    placeholder="you@example.com"
                    className="bg-[var(--color-sand)]/30 text-[var(--color-espresso)] rounded-xl p-4 border border-[var(--color-champagne)]/45 focus:border-[var(--color-mocha)] focus:bg-[var(--color-ivory)] focus:outline-none focus:ring-2 focus:ring-[var(--color-mocha)]/20 transition-all duration-300 placeholder:text-[var(--color-espresso)]/45"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="senderComment" className="text-sm font-medium text-[var(--color-espresso)]">
                    Your Message
                  </label>
                  <textarea
                    id="senderComment"
                    rows={5}
                    placeholder="Hello! I'd like to discuss..."
                    className="bg-[var(--color-sand)]/30 text-[var(--color-espresso)] rounded-xl p-4 border border-[var(--color-champagne)]/45 focus:border-[var(--color-mocha)] focus:bg-[var(--color-ivory)] focus:outline-none focus:ring-2 focus:ring-[var(--color-mocha)]/20 transition-all duration-300 resize-none placeholder:text-[var(--color-espresso)]/45"
                  />
                </div>

                <Motion.button
                  type="submit"
                  className="self-start px-8 py-3.5 bg-[var(--color-mocha)] hover:bg-[var(--color-espresso)] text-white font-semibold rounded-lg transition-colors duration-300 cursor-pointer"
                  whileHover={prefersReducedMotion ? {} : { scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message
                </Motion.button>
              </form>
            </Motion.article>

            {/* Social Links */}
            <Motion.article
              className="lg:col-span-5 flex flex-col gap-6"
              initial={prefersReducedMotion ? {} : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.15 }}
            >
              <h3 className="text-xl sm:text-2xl font-bold font-['Space_Grotesk'] text-[var(--color-espresso)]">
                Connect With Me
              </h3>
              <p className="text-[var(--color-espresso)]/80 leading-relaxed">
                Feel free to reach out through any of these platforms. I&apos;m always open to discussing new projects and opportunities.
              </p>

              <div className="flex flex-col">
                {socialLinks.map((social, index) => (
                  <SocialLinkRow key={social.name} social={social} index={index} />
                ))}
              </div>
            </Motion.article>
          </div>
        </section>
      </div>
    </div>
  );
}