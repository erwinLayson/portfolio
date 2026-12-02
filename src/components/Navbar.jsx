import { Link } from "react-scroll";
import { useState, useEffect } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import { useReducedMotion } from "../hooks/useReducedMotion";

const NAV_ITEMS = [
  { route: "home", label: "Home" },
  { route: "aboutMe", label: "About Me" },
  { route: "timeline", label: "Experience" },
  { route: "projects", label: "Projects" },
  { route: "contacts", label: "Contact" },
];

function NavLink({
  link,
  duration,
  label,
  onSelect,
  prefersReducedMotion,
  isDropdown = false,
}) {
  return (
    <Motion.div
      whileHover={prefersReducedMotion ? {} : { scale: isDropdown ? 1 : 1.04 }}
      whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
    >
      <Link
        to={link}
        duration={duration}
        smooth="easeInOutQuart"
        offset={-80}
        spy={true}
        activeClass="text-white bg-[var(--color-mocha)]"
        onClick={onSelect}
        className={`cursor-pointer px-4 py-2.5 rounded-lg text-[var(--color-espresso)] hover:text-[var(--color-mocha)] hover:bg-[var(--color-sand)]/70 transition-all duration-300 block font-medium ${
          isDropdown ? "text-left text-base" : "text-center text-sm lg:text-base"
        }`}
      >
        {label}
      </Link>
    </Motion.div>
  );
}

export function Navbar() {
  const [navIsOpen, setNavIsopen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!navIsOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setNavIsopen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navIsOpen]);

  return (
    <Motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled || navIsOpen
          ? "bg-[var(--color-ivory)]/95 backdrop-blur-md border-b border-[var(--color-sand)]/70"
          : "bg-transparent"
      }`}
      initial={prefersReducedMotion ? { y: 0 } : { y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Top Navigation Bar */}
      <div className="flex justify-between items-center px-6 py-4">
        <Motion.h1
          className="text-2xl font-bold font-['Space_Grotesk'] gradient-text"
          whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
        >
          Portfolio
        </Motion.h1>

        {/* Mobile menu button */}
        <Motion.button
          type="button"
          className="block md:hidden p-2 rounded-lg hover:bg-[var(--color-sand)]/60 transition-colors cursor-pointer"
          onClick={() => setNavIsopen((prev) => !prev)}
          whileTap={prefersReducedMotion ? {} : { scale: 0.92 }}
          aria-label={navIsOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={navIsOpen}
          aria-controls="mobile-dropdown-nav"
        >
          {navIsOpen ? (
            <XMarkIcon className="h-6 w-6 text-[var(--color-espresso)]" />
          ) : (
            <Bars3Icon className="h-6 w-6 text-[var(--color-espresso)]" />
          )}
        </Motion.button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-2 items-center" aria-label="Primary navigation">
          {NAV_ITEMS.map((data) => (
            <NavLink
              key={data.route}
              link={data.route}
              duration={0}
              label={data.label}
              onSelect={() => setNavIsopen(false)}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </nav>
      </div>

      {/* Mobile Dropdown Navigation Menu */}
      <AnimatePresence>
        {navIsOpen && (
          <Motion.nav
            id="mobile-dropdown-nav"
            aria-label="Mobile navigation"
            className="md:hidden overflow-hidden border-t border-[var(--color-sand)]/60"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <ul className="flex flex-col gap-1.5 px-6 py-4">
              {NAV_ITEMS.map((item, index) => (
                <Motion.li
                  key={item.route}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : index * 0.04,
                    duration: 0.2,
                  }}
                >
                  <NavLink
                    link={item.route}
                    duration={800}
                    label={item.label}
                    onSelect={() => setNavIsopen(false)}
                    prefersReducedMotion={prefersReducedMotion}
                    isDropdown
                  />
                </Motion.li>
              ))}
            </ul>
          </Motion.nav>
        )}
      </AnimatePresence>
    </Motion.header>
  );
}
