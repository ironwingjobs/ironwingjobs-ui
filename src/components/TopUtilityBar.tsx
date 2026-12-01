import { Mail, Phone, Linkedin, Instagram } from 'lucide-react';
import { COMPANY_INFO } from '../data/consultingData';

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

export function TopUtilityBar() {
  return (
    <div className="hidden md:block bg-anchor text-slate-300 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 h-10 flex items-center justify-between text-xs">
        <div className="flex items-center gap-6">
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center gap-2 hover:text-white transition-colors tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
          >
            <Phone className="w-3.5 h-3.5 text-brand shrink-0" aria-hidden="true" />
            <span>{COMPANY_INFO.phone}</span>
          </a>
          <span className="text-slate-700" aria-hidden="true">
            |
          </span>
          <a
            href={COMPANY_INFO.emailHref}
            className="inline-flex items-center gap-2 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
          >
            <Mail className="w-3.5 h-3.5 text-brand shrink-0" aria-hidden="true" />
            <span>{COMPANY_INFO.email}</span>
          </a>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={COMPANY_INFO.socials[0].href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Meridian People on LinkedIn"
            className="text-slate-400 hover:text-white transition-colors p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={COMPANY_INFO.socials[1].href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Meridian People on X"
            className="text-slate-400 hover:text-white transition-colors p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <XLogoIcon className="w-3.5 h-3.5" />
          </a>
          <a
            href={COMPANY_INFO.socials[2].href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Meridian People on Instagram"
            className="text-slate-400 hover:text-white transition-colors p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
