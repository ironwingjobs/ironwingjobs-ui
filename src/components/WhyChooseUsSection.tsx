import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const REASONS = [
  'Industry-focused recruitment expertise',
  'Customized recruitment solutions',
  'Quality candidate sourcing and screening',
  'Responsive client communication',
  'Commitment to timely hiring',
  'Professional and transparent approach',
  'Dedicated support throughout the recruitment process',
];

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="relative isolate overflow-hidden bg-anchor py-20 text-white lg:py-28">
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full bg-brand/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-48 -left-24 -z-10 h-96 w-96 rounded-full bg-brand/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-semibold tracking-tight text-brand">Why Choose Us</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            Why Choose Iron Wing Recruitment?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            A thoughtful, responsive recruitment partner focused on finding the right people and
            making every hiring step clear.
          </p>
        </motion.div>

        <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-3">
          {REASONS.map((reason, index) => (
            <motion.div
              key={reason}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: index * 0.045,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex min-h-20 items-center gap-4 rounded-xl border border-white/10 bg-white/[0.06] px-5 py-4 shadow-[0_8px_24px_-18px_rgba(0,0,0,0.8)] transition-all duration-200 hover:translate-x-1 hover:border-brand/60 hover:bg-white/[0.1] hover:shadow-[0_14px_28px_-18px_rgba(14,165,233,0.32)] sm:px-6"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand/30 bg-brand/15 text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-anchor">
                <Check className="h-5 w-5" strokeWidth={2.25} aria-hidden="true" />
              </span>
              <p className="font-display text-sm font-semibold leading-relaxed text-white sm:text-base">
                {reason}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
