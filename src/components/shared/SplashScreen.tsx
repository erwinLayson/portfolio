import { useEffect } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useIsMobile } from "../../hooks/useIsMobile";
import { NetworkGlobe } from "../NetworkGlobe";

interface SplashScreenProps {
  isVisible: boolean;
  durationMs?: number;
  onComplete: () => void;
}

function MonogramEmblem({ isDepthSlice = false }: { isDepthSlice?: boolean }) {
  return (
    <svg
      viewBox="0 0 248 184"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto block"
      aria-hidden={isDepthSlice || undefined}
    >
      <defs>
        <linearGradient id="el-bronze-face" x1="20" y1="16" x2="220" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8F3EB" />
          <stop offset="26%" stopColor="#C49A72" />
          <stop offset="56%" stopColor="#A97856" />
          <stop offset="84%" stopColor="#8C5E46" />
          <stop offset="100%" stopColor="#573A2C" />
        </linearGradient>
        <linearGradient id="el-bronze-rim" x1="24" y1="20" x2="224" y2="164" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8F3EB" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#C49A72" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#573A2C" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      <g
        fill={isDepthSlice ? "#573A2C" : "url(#el-bronze-face)"}
        stroke={isDepthSlice ? "#30251F" : "url(#el-bronze-rim)"}
        strokeWidth={isDepthSlice ? "1" : "1.5"}
        strokeLinejoin="round"
      >
        {/* Upper E with 45deg diagonal cut */}
        <path d="M 26 24 H 122 L 100 46 H 50 V 78 H 96 L 78 98 H 50 V 126 L 26 150 Z" />

        {/* Lower E bevel foot */}
        <path d="M 34 158 L 58 134 H 104 L 82 158 Z" />

        {/* Interlocking L */}
        <path d="M 134 24 L 112 46 V 158 H 204 L 222 136 H 134 Z" />

        {/* </> Code Symbol */}
        <path d="M 164 76 L 144 92 L 164 108 L 169 102 L 155 92 L 169 82 Z" />
        <path d="M 183 71 L 171 113 L 178 113 L 190 71 Z" />
        <path d="M 196 76 L 216 92 L 196 108 L 191 102 L 205 92 L 191 82 Z" />
      </g>
    </svg>
  );
}

export function SplashScreen({
  isVisible,
  durationMs = 3200,
  onComplete,
}: SplashScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!isVisible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      onComplete();
    }, durationMs);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isVisible, durationMs, onComplete]);

  const simplify3D = prefersReducedMotion || isMobile;
  const splitDuration = prefersReducedMotion ? 0.2 : 1.5;

  return (
    <AnimatePresence>
      {isVisible && (
        <Motion.div
          key="splash-screen"
          role="status"
          aria-label="Loading portfolio"
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center select-none overflow-hidden ${isVisible ? "pointer-events-auto" : "pointer-events-none"
            }`}
          initial={{ opacity: 1 }}
          exit={{ transition: { duration: splitDuration } }}
        >
          {/* Left & Right Split-Screen Panels */}
          <Motion.div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/2 bg-[var(--color-ivory)] border-r border-[var(--color-sand)]/60 z-0"
            initial={{ x: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: splitDuration } }
                : {
                  x: "-100%",
                  transition: { duration: splitDuration, ease: [0.65, 0, 0.35, 1] },
                }
            }
          />
          <Motion.div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 w-1/2 bg-[var(--color-ivory)] border-l border-[var(--color-sand)]/60 z-0"
            initial={{ x: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: splitDuration } }
                : {
                  x: "100%",
                  transition: { duration: splitDuration, ease: [0.65, 0, 0.35, 1] },
                }
            }
          />

          {/* Center Splash Content (fades cleanly as panels split apart) */}
          <Motion.div
            className="relative z-10 flex flex-col items-center justify-center gap-8 px-6 w-full h-full"
            initial={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: prefersReducedMotion ? 1 : 0.95,
              transition: { duration: prefersReducedMotion ? 0.15 : 0.35, ease: "easeOut" },
            }}
          >
            {/* PHASE 1: Subtle Warm Radial Metallic Atmosphere */}
            <Motion.div
              aria-hidden="true"
              className="splash-ambient-glow pointer-events-none absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.7, ease: "easeOut" }}
            />

            {/* 3D Perspective Stage */}
            <div
              className="relative flex flex-col items-center justify-center"
              style={{ perspective: "1100px" }}
            >
              <div
                className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 flex items-center justify-center"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* PHASE 2: Detailed 3D Rotating Network Globe (Behind Monogram) */}
                <Motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 sm:-inset-5 z-0 flex items-center justify-center"
                  style={{ transform: "translateZ(-42px)", transformStyle: "preserve-3d" }}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.78 }}
                  animate={{ opacity: 0.95, scale: 1 }}
                  transition={{ delay: prefersReducedMotion ? 0 : 0.15, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Detailed SVG Constellation & Signal Flow Mesh */}
                  <NetworkGlobe
                    prefersReducedMotion={prefersReducedMotion}
                    showOuterOrbit={false}
                  />

                  {/* Layered CSS 3D Meridians, Latitudes & Depth Nodes */}
                  {!prefersReducedMotion && (
                    <div className="globe-stage absolute inset-[8%] flex items-center justify-center">
                      <div className="globe-sphere">
                        <div className="globe-wireframe">
                          <span className="globe-meridian" style={{ transform: "rotateY(0deg)" }} />
                          <span className="globe-meridian" style={{ transform: "rotateY(30deg)" }}>
                            <span className="globe-node" style={{ top: "22%", left: "91%", animationDelay: "0.2s" }} />
                          </span>
                          <span className="globe-meridian" style={{ transform: "rotateY(60deg)" }}>
                            <span className="globe-node globe-node--sm" style={{ top: "74%", left: "11%", animationDelay: "0.7s" }} />
                          </span>
                          {!isMobile && (
                            <span className="globe-meridian" style={{ transform: "rotateY(90deg)" }}>
                              <span className="globe-node" style={{ top: "14%", left: "24%", animationDelay: "1.1s" }} />
                            </span>
                          )}
                          <span className="globe-meridian" style={{ transform: "rotateY(120deg)" }}>
                            <span className="globe-node globe-node--sm" style={{ top: "62%", left: "94%", animationDelay: "1.5s" }} />
                          </span>
                          {!isMobile && (
                            <span className="globe-meridian" style={{ transform: "rotateY(150deg)" }}>
                              <span className="globe-node" style={{ top: "36%", left: "6%", animationDelay: "0.5s" }} />
                            </span>
                          )}

                          {/* Latitude parallels */}
                          <span className="globe-latitude w-full h-full" style={{ top: "50%" }} />
                          <span className="globe-latitude w-[86.6%] h-[86.6%]" style={{ top: "25%" }} />
                          <span className="globe-latitude w-[86.6%] h-[86.6%]" style={{ top: "75%" }} />
                          <span className="globe-latitude w-[50%] h-[50%]" style={{ top: "6.7%" }} />
                          <span className="globe-latitude w-[50%] h-[50%]" style={{ top: "93.3%" }} />

                          {/* Tilted 3D connection arcs */}
                          <span className="globe-arc" style={{ transform: "rotateX(58deg) rotateY(22deg)" }}>
                            <span className="globe-node" style={{ top: "50%", left: "0%", animationDelay: "0.4s" }} />
                            <span className="globe-node globe-node--sm" style={{ top: "12%", left: "78%", animationDelay: "1.3s" }} />
                          </span>
                          {!isMobile && (
                            <span className="globe-arc globe-arc--solid" style={{ transform: "rotateX(-48deg) rotateY(-34deg)" }}>
                              <span className="globe-node" style={{ top: "84%", left: "26%", animationDelay: "0.9s" }} />
                              <span className="globe-node globe-node--sm" style={{ top: "20%", left: "86%", animationDelay: "1.8s" }} />
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </Motion.div>

                {/* PHASE 4/3 Orbital Ring — Back Hemisphere (Behind Monogram) */}
                {!prefersReducedMotion && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 sm:-inset-5 z-[5] splash-metallic-ring--back flex items-center justify-center"
                  >
                    <Motion.div
                      className="w-full h-full flex items-center justify-center"
                      style={{ transformStyle: "preserve-3d" }}
                      initial={{ opacity: 0, rotateX: 72, rotateY: -16, rotateZ: -40, scale: 0.85 }}
                      animate={{
                        opacity: 0.9,
                        rotateX: 72,
                        rotateY: -16,
                        rotateZ: 320,
                        scale: 1,
                      }}
                      transition={{
                        opacity: { delay: 0.35, duration: 0.6 },
                        scale: { delay: 0.35, duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                        rotateZ: { duration: 9, repeat: Infinity, ease: "linear" },
                      }}
                    >
                      <div className="splash-metallic-ring w-full h-full" />
                    </Motion.div>
                  </div>
                )}

                {/* PHASE 3: 3D Metallic EL Monogram Logo Reveal */}
                <Motion.div
                  className="relative z-10 flex items-center justify-center w-40 sm:w-48 md:w-52"
                  style={{ transformStyle: "preserve-3d" }}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : simplify3D
                        ? { opacity: 0, scale: 0.86, y: 12 }
                        : { opacity: 0, scale: 0.78, rotateY: -34, rotateX: 14, y: 16 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : simplify3D
                        ? { opacity: 1, scale: [0.86, 1.02, 1], y: [12, -2, 0] }
                        : {
                          opacity: 1,
                          scale: [0.78, 1.03, 1],
                          rotateY: [-34, 14, -6, 3, 0],
                          rotateX: [14, -6, 3, -1, 0],
                          y: [16, -4, 0],
                        }
                  }
                  transition={{
                    delay: prefersReducedMotion ? 0 : 0.45,
                    duration: prefersReducedMotion ? 0.35 : 1.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {/* Layered 3D Metallic Extrusion Slices (Desktop) */}
                  {!simplify3D && (
                    <>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 w-full opacity-35"
                        style={{ transform: "translateZ(-14px) translate(4px, 5px)" }}
                      >
                        <MonogramEmblem isDepthSlice />
                      </div>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 w-full opacity-55"
                        style={{ transform: "translateZ(-7px) translate(2px, 2.5px)" }}
                      >
                        <MonogramEmblem isDepthSlice />
                      </div>
                    </>
                  )}

                  {/* Primary Foreground Metallic Emblem */}
                  <div
                    role="img"
                    aria-label="EL Monogram Logo"
                    className="relative w-full drop-shadow-[0_18px_26px_rgba(48,37,31,0.22)]"
                    style={{ transform: "translateZ(18px)" }}
                  >
                    <MonogramEmblem />
                  </div>
                </Motion.div>

                {/* Orbital Ring — Front Hemisphere (Passes in Front of Monogram) */}
                {!prefersReducedMotion && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 sm:-inset-5 z-20 splash-metallic-ring--front flex items-center justify-center"
                  >
                    <Motion.div
                      className="w-full h-full flex items-center justify-center"
                      style={{ transformStyle: "preserve-3d" }}
                      initial={{ opacity: 0, rotateX: 72, rotateY: -16, rotateZ: -40, scale: 0.85 }}
                      animate={{
                        opacity: 0.95,
                        rotateX: 72,
                        rotateY: -16,
                        rotateZ: 320,
                        scale: 1,
                      }}
                      transition={{
                        opacity: { delay: 0.35, duration: 0.6 },
                        scale: { delay: 0.35, duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                        rotateZ: { duration: 9, repeat: Infinity, ease: "linear" },
                      }}
                    >
                      <div className="splash-metallic-ring w-full h-full" />
                    </Motion.div>
                  </div>
                )}
              </div>

              {/* Grounding 3D Ambient Shadow */}
              <Motion.div
                aria-hidden="true"
                className="mt-1 w-36 sm:w-44 h-4 rounded-full"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(87, 58, 44, 0.22) 0%, rgba(140, 94, 70, 0.08) 52%, transparent 76%)",
                }}
                initial={prefersReducedMotion ? { opacity: 0.7 } : { opacity: 0, scale: 0.7 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 0.7 }
                    : { opacity: 0.85, scale: [0.7, 1.05, 1] }
                }
                transition={{ delay: 0.45, duration: 1.2, ease: "easeOut" }}
              />
            </div>

            {/* PHASE 4: Brand Introduction */}
            <div className="flex flex-col items-center gap-3 text-center">
              <Motion.span
                className="text-xs sm:text-sm font-semibold uppercase text-[var(--color-espresso)] font-['Space_Grotesk']"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 12, letterSpacing: "0.42em" }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, y: 0, letterSpacing: "0.28em" }
                }
                transition={{ delay: prefersReducedMotion ? 0.1 : 1.15, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                ERWIN B. LAYSON
              </Motion.span>

              {/* Animated Metallic Bronze Underline */}
              <div className="w-44 h-[2px] rounded-full bg-[var(--color-sand)] overflow-hidden">
                <Motion.div
                  className="h-full bg-gradient-to-r from-[#573A2C] via-[#C49A72] to-[#8C5E46] origin-center"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    delay: prefersReducedMotion ? 0.15 : 1.35,
                    duration: prefersReducedMotion ? 0.3 : 1.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </div>

              <Motion.span
                className="text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--color-mocha)]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.85 }}
                transition={{ delay: prefersReducedMotion ? 0.2 : 1.65, duration: 0.55 }}
              >
                Full-Stack Web Developer
              </Motion.span>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
