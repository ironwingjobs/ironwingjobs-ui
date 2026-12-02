import { useState } from "react";
import { motion } from "motion/react";
import { Check, Eye, Settings, Target, Users } from "lucide-react";

const ABOUT_IMAGE = "/src/assets/images/about_hr_workshop.png";

const CORE_VALUES = [
  {
    title: "Integrity",
    description:
      "We maintain honesty, transparency, and professionalism in every interaction.",
  },
  {
    title: "Quality",
    description:
      "We focus on identifying candidates who match our clients' requirements and organizational expectations.",
  },
  {
    title: "Commitment",
    description:
      "We are dedicated to delivering recruitment solutions with responsibility and timely service.",
  },
  {
    title: "Relationship",
    description:
      "We believe in building long-term partnerships with clients and candidates based on trust.",
  },
  {
    title: "Excellence",
    description:
      "We continuously strive to improve our recruitment process and service quality.",
  },
];

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-white py-20 lg:py-28"
    >
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360, y: [0, -18, 0] }}
        transition={{
          rotate: { duration: 36, ease: "linear", repeat: Infinity },
          y: { duration: 8, ease: "easeInOut", repeat: Infinity },
        }}
        className="pointer-events-none absolute -right-8 top-[8%] z-0 h-36 w-36 select-none text-sky-500/10 sm:right-[5%] sm:h-52 sm:w-52"
      >
        <Settings className="h-full w-full" fill="currentColor" strokeWidth={1} />
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={{ rotate: -360, y: [0, 14, 0] }}
        transition={{
          rotate: { duration: 28, ease: "linear", repeat: Infinity },
          y: { duration: 9, ease: "easeInOut", repeat: Infinity },
        }}
        className="pointer-events-none absolute left-[42%] top-[43%] z-0 hidden h-24 w-24 select-none text-cyan-500/10 md:block sm:h-32 sm:w-32"
      >
        <Settings className="h-full w-full" fill="currentColor" strokeWidth={1} />
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360, y: [0, -12, 0] }}
        transition={{
          rotate: { duration: 24, ease: "linear", repeat: Infinity },
          y: { duration: 7, ease: "easeInOut", repeat: Infinity },
        }}
        className="pointer-events-none absolute bottom-[12%] right-[22%] z-0 h-16 w-16 select-none text-sky-600/10 sm:h-24 sm:w-24"
      >
        <Settings className="h-full w-full" fill="currentColor" strokeWidth={1} />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-line bg-surface sm:min-h-[420px]">
              {!imgError ? (
                <img
                  src={ABOUT_IMAGE}
                  alt="Recruitment professionals discussing candidate and workforce needs"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex min-h-[320px] h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-brand-soft to-surface p-8 text-body sm:min-h-[420px]">
                  <Users
                    className="h-10 w-10 text-brand-strong"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium">
                    Recruitment &amp; Manpower Consultancy
                  </span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-anchor/85 to-transparent px-6 pb-6 pt-16 sm:px-8 sm:pb-8">
                <p className="font-display text-xl font-semibold text-white sm:text-2xl">
                  Connecting talent. Building futures.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.45,
              delay: 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-7"
          >
            <p className="text-sm font-semibold tracking-tight text-brand-strong">
              About Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-anchor text-balance sm:text-4xl">
              The right talent is the foundation of every successful business.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-body">
              <p>
                Iron Wing Recruitment is a professional recruitment and manpower
                consultancy dedicated to connecting businesses with qualified,
                skilled, and reliable talent.
              </p>
              <p>
                We specialize in recruitment solutions for manufacturing,
                engineering, industrial, technical, and corporate sectors. We
                understand the importance of finding the right candidate—not
                just for a job role, but for the long-term success of an
                organization.
              </p>
              <p>
                Our recruitment approach combines industry understanding,
                candidate screening, client requirement analysis, and timely
                delivery to help businesses build productive and dependable
                teams.
              </p>
              <p>
                Through commitment, integrity, and personalized service, we
                strive to create lasting relationships with our clients and
                candidates.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 space-y-8 md:mt-20">
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full border-b border-line pb-8"
          >
            <div className="flex items-center gap-3">
              <span className="text-brand-strong">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-bold text-anchor">
                Our Vision
              </h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-body sm:text-base">
              To become a trusted recruitment partner for organizations by
              delivering quality talent, reliable recruitment services, and
              sustainable workforce solutions.
            </p>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="w-full border-b border-line pb-8"
          >
            <div className="flex items-center gap-3">
              <span className="text-brand-strong">
                <Target className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-bold text-anchor">
                Our Mission
              </h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-body sm:text-base">
              To bridge the gap between employers and job seekers by providing
              efficient, transparent, and professional recruitment services
              while helping businesses achieve their goals through the right
              people.
            </p>
          </motion.article>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 w-full"
        >
          <div className="flex items-center gap-3">
            <span className="text-brand-strong">
              <Check className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
            </span>
            <h3 className="font-display text-xl font-bold text-anchor">
              Our Core Values
            </h3>
          </div>

          <ul className="mt-5 space-y-4">
            {CORE_VALUES.map((value) => (
              <li
                key={value.title}
                className="flex flex-col gap-1 sm:flex-row sm:items-start sm:gap-5"
              >
                <span className="inline-flex min-w-36 items-center gap-2 font-display text-sm font-semibold text-anchor sm:text-base">
                  <Check
                    className="h-4 w-4 shrink-0 text-brand-strong"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  {value.title}
                </span>
                <span className="text-sm leading-relaxed text-body sm:text-base">
                  {value.description}
                </span>
              </li>
            ))}
          </ul>
        </motion.article>
      </div>
    </section>
  );
}
