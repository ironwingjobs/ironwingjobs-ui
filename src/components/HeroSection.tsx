import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import logoImage from "../assets/images/logo.png";
import type { SectionId } from "../data/consultingData";

interface HeroSectionProps {
  onNavigate: (sectionId: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const canTilt = useRef(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, {
    stiffness: 180,
    damping: 24,
    mass: 0.6,
  });
  const springY = useSpring(pointerY, {
    stiffness: 180,
    damping: 24,
    mass: 0.6,
  });
  const rotateX = useTransform(springY, [-1, 1], [12, -12]);
  const rotateY = useTransform(springX, [-1, 1], [-12, 12]);

  useEffect(() => {
    const pointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );
    const updatePointerSupport = () => {
      canTilt.current = pointerQuery.matches;
    };

    updatePointerSupport();
    pointerQuery.addEventListener("change", updatePointerSupport);
    return () =>
      pointerQuery.removeEventListener("change", updatePointerSupport);
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!canTilt.current) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(
      Math.max(
        -1,
        Math.min(1, ((event.clientX - bounds.left) / bounds.width) * 2 - 1),
      ),
    );
    pointerY.set(
      Math.max(
        -1,
        Math.min(1, ((event.clientY - bounds.top) / bounds.height) * 2 - 1),
      ),
    );
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className="relative isolate overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white"
    >
      <div
        aria-hidden="true"
        className="hero-grid-pattern pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto grid min-h-[620px] max-w-6xl items-center gap-14 px-6 py-6 sm:px-8 lg:min-h-[680px] lg:grid-cols-2 lg:gap-10 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 relative z-10 max-w-xl lg:order-1"
        >
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-300/25 bg-sky-400/10 px-4 py-2 text-sm font-semibold tracking-wide text-sky-200 shadow-sm">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-sky-500"
            />
            HR &amp; Talent Advisory · Pan-India
          </p>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white text-balance sm:text-5xl lg:text-[3.75rem]">
            The right people move your business forward.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            IronWing Talent connects ambitious teams with exceptional people,
            and helps professionals find opportunities where they can thrive.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                onNavigate("contact");
              }}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-[#0284C7] bg-[#0284C7] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-12px_rgba(2,132,199,0.65)] transition-all duration-200 hover:-translate-y-px hover:bg-sky-700 hover:shadow-[0_10px_24px_-12px_rgba(2,132,199,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
            >
              <span>Hire Talent</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#services"
              onClick={(event) => {
                event.preventDefault();
                onNavigate("services");
              }}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg border border-slate-500 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-sky-400 hover:bg-white/10 hover:text-sky-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <span>Explore Roles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        <div
          className="order-1 relative mx-auto flex w-full max-w-[500px] items-center justify-center lg:order-2"
          style={{ perspective: 1000 }}
        >
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative z-10 flex aspect-square w-full items-center justify-center"
          >
            <img
              src={logoImage}
              alt="IronWing Engineering Recruitment logo"
              className="relative z-10 h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(15,23,42,0.14)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
