import { Linkedin, Instagram } from "lucide-react";
import {
  COMPANY_INFO,
  NAV_ITEMS,
  SERVICES,
  type SectionId,
} from "../data/consultingData";

interface FooterProps {
  onNavigate: (sectionId: SectionId) => void;
  onSelectService: () => void;
}

function XLogoIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  );
}

export function Footer({ onNavigate, onSelectService }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-anchor border-t border-white/10 text-slate-300">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Tagline */}
          <div className="lg:col-span-4 pr-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("home");
              }}
              className="font-display text-lg font-bold tracking-tight text-white inline-block"
            >
              {COMPANY_INFO.name}
            </a>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed max-w-xs">
              {COMPANY_INFO.tagline}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={COMPANY_INFO.socials[0].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Meridian People on LinkedIn"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 text-slate-300 hover:text-brand hover:border-brand/50 transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={COMPANY_INFO.socials[1].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Meridian People on X"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 text-slate-300 hover:text-brand hover:border-brand/50 transition-colors"
              >
                <XLogoIcon className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.socials[2].href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Meridian People on Instagram"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 text-slate-300 hover:text-brand hover:border-brand/50 transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Anchor Links */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-semibold text-white">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="hover:text-brand transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate("contact");
                  }}
                  className="hover:text-brand transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Links */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-semibold text-white">
              Practice Areas
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectService();
                    }}
                    className="hover:text-brand transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Office Details */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-semibold text-white">
              Office Address
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li className="leading-relaxed">{COMPANY_INFO.address}</li>
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="hover:text-brand transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="hover:text-brand transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="text-xs text-slate-400 pt-1 tabular-nums">
                {COMPANY_INFO.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {COMPANY_INFO.name} LLC. All rights reserved.
          </p>
          <p>India</p>
        </div>
      </div>
    </footer>
  );
}
