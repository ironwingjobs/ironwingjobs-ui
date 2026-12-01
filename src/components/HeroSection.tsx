import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Calendar } from "lucide-react";
import type { SectionId } from "../data/consultingData";

interface HeroSectionProps {
  onNavigate: (sectionId: SectionId) => void;
}

const HERO_IMAGE = "/src/assets/images/hero_executive_team_1795851566589.jpg";

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-anchor text-white min-h-[580px] lg:min-h-[660px] flex items-center"
    >
      {/* Background photograph with resilient fallback */}
      <div className="absolute inset-0">
        {!imgError ? (
          <img
            src={HERO_IMAGE}
            alt="Senior HR advisors and executives discussing workforce strategy at an oak conference table"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="w-full h-full bg-gradient-to-br from-anchor via-slate-950 to-brand-strong"
          />
        )}
        {/* Measured scrim for WCAG AA contrast across all frame zones */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-anchor/95 via-anchor/80 to-anchor/45"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 lg:px-8 py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium tracking-wide text-brand mb-4">
            HR &amp; Talent Advisory · Pan-India
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.1] text-white text-balance">
            Build High-Retention Teams. Scale With Clarity.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
            We partner with executive teams to structure talent acquisition,
            multi-state compliance, and leadership development that turn people
            operations into a measurable business advantage.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("services");
              }}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-anchor bg-brand border border-brand rounded-lg shadow-[0_8px_20px_-12px_rgba(14,165,233,0.55)] transition-all duration-200 hover:bg-[#0284C7] hover:border-[#0284C7] hover:-translate-y-px hover:shadow-[0_10px_24px_-12px_rgba(14,165,233,0.65)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-anchor"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("contact");
              }}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-brand/15 hover:bg-brand/25 border border-brand/45 backdrop-blur-sm rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-anchor"
            >
              <Calendar className="w-4 h-4 text-brand" aria-hidden="true" />
              <span>Book a Consultation</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
