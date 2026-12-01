import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Award, Quote } from 'lucide-react';
import { METRICS, MILESTONES, TESTIMONIALS } from '../data/consultingData';

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 lg:py-28 bg-anchor text-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-10"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-brand tracking-tight">Achievements</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Measurable outcomes across hiring velocity, compliance, and retention.
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
            Verified performance metrics tracked across our multi-year advisory partnerships and
            executive search mandates.
          </p>
        </motion.div>

        {/* 4 Metric Cards with Animated Counters */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {METRICS.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white/5 border border-white/10 rounded-xl p-6"
            >
              <p className="font-display text-4xl sm:text-[2.75rem] font-bold text-white tracking-tight leading-none">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </p>
              <p className="mt-4 text-sm font-semibold text-brand">{metric.label}</p>
              <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">{metric.context}</p>
            </motion.div>
          ))}
        </div>

        {/* Milestones & Awards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {MILESTONES.map((milestone, idx) => (
            <motion.div
              key={milestone.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: 0.12 + idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="border border-white/10 rounded-xl p-6 bg-slate-950/30"
            >
              <div className="flex items-center gap-2.5 text-xs font-medium text-slate-400">
                <Award className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{milestone.year}</span>
                <span aria-hidden="true">·</span>
                <span>Milestone</span>
              </div>
              <h3 className="mt-3 font-display text-base font-semibold text-white">
                {milestone.title}
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">{milestone.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Client Outcomes */}
        <div className="mt-12 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((item) => (
            <div key={item.id} className="flex flex-col justify-between gap-4">
              <div className="flex items-start gap-3">
                <Quote className="w-5 h-5 text-brand shrink-0 mt-1" aria-hidden="true" />
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="pl-8 text-xs text-slate-400">
                <span className="font-semibold text-white">{item.author}</span>
                <span aria-hidden="true"> · </span>
                <span>
                  {item.role}, {item.company}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
