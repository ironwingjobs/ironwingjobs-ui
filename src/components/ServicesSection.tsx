import { motion } from 'motion/react';
import {
  Users,
  Factory,
  Wrench,
  Timer,
  Briefcase,
  UsersRound,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES, type InquiryType, type ServiceItem } from '../data/consultingData';

interface ServicesSectionProps {
  onSelectService: (inquiryType: InquiryType) => void;
}

const ICON_MAP: Record<ServiceItem['iconName'], typeof Users> = {
  Users,
  Factory,
  Wrench,
  Timer,
  Briefcase,
  UsersRound,
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold text-brand-strong tracking-tight">Recruitment Solutions</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-anchor text-balance">
            Our Services
          </h2>
          <p className="mt-4 text-base text-body leading-relaxed">
            Recruitment support tailored to your roles, industry, and workforce requirements.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.button
                key={service.id}
                type="button"
                data-cursor="Explore"
                onClick={() => onSelectService(service.inquiryCategory)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group text-left bg-white border border-line hover:border-brand/50 rounded-xl p-7 transition-[border-color,box-shadow] duration-200 hover:shadow-[0_12px_28px_-12px_rgba(15,23,42,0.12)] flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-brand-soft text-anchor group-hover:bg-brand group-hover:text-anchor transition-colors duration-200">
                      <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold text-slate-400 tabular-nums">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-semibold text-anchor group-hover:text-brand-strong transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-body leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-line/70 flex items-center justify-between text-xs font-semibold text-slate-500 group-hover:text-brand-strong transition-colors">
                  <span>Request consultation</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
