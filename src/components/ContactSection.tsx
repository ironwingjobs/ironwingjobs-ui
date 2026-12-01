import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  CheckCircle2,
  Loader2,
  Send,
  X,
  ChevronDown,
} from "lucide-react";
import {
  COMPANY_INFO,
  INQUIRY_TYPES,
  type InquiryType,
} from "../data/consultingData";

interface ContactSectionProps {
  selectedInquiryType: InquiryType;
  onInquiryTypeChange: (value: InquiryType) => void;
}

interface FormState {
  fullName: string;
  email: string;
  phoneNumber: string;
  inquiryType: InquiryType;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phoneNumber?: string;
  inquiryType?: string;
  message?: string;
}

export function ContactSection({
  selectedInquiryType,
  onInquiryTypeChange,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phoneNumber: "",
    inquiryType: selectedInquiryType,
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  useEffect(() => {
    setForm((prev) => ({ ...prev, inquiryType: selectedInquiryType }));
  }, [selectedInquiryType]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = "Please enter your valid email address.";
    }
    const normalizedPhone = form.phoneNumber.trim().replace(/[\s()-]/g, "");
    if (
      !/^(?:\+?\d{1,3}[-.\s]?)?\(?\d{1,4}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
        normalizedPhone,
      )
    ) {
      nextErrors.phoneNumber = "Please enter your valid mobile number.";
    }
    if (!form.inquiryType || !INQUIRY_TYPES.includes(form.inquiryType)) {
      nextErrors.inquiryType = "Please select an inquiry type.";
    }
    if (form.message.trim().length < 12) {
      nextErrors.message =
        "Please share a brief overview of your HR or hiring needs.";
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedName(form.fullName.trim());
      setForm({
        fullName: "",
        email: "",
        phoneNumber: "",
        inquiryType: selectedInquiryType,
        message: "",
      });
      setErrors({});
    }, 650);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-surface">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-semibold text-brand tracking-tight">
              Contact Us
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-anchor text-balance">
              Start a conversation with a senior advisor.
            </h2>
            <p className="mt-4 text-base text-body leading-relaxed">
              Whether you are preparing for a critical leadership hire or
              restructuring multi-state compliance, our team responds within one
              business day.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white border border-line text-brand shrink-0">
                  <MapPin
                    className="w-5 h-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="text-sm font-semibold text-anchor">
                    Office Address
                  </p>
                  <p className="mt-0.5 text-sm text-body leading-relaxed">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white border border-line text-brand shrink-0">
                  <Mail
                    className="w-5 h-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="text-sm font-semibold text-anchor">
                    Advisory Email
                  </p>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="mt-0.5 inline-block text-sm text-body hover:text-brand-strong transition-colors"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white border border-line text-brand shrink-0">
                  <Phone
                    className="w-5 h-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="text-sm font-semibold text-anchor">
                    Direct Line
                  </p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="mt-0.5 inline-block text-sm text-body hover:text-brand-strong transition-colors tabular-nums"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white border border-line text-brand shrink-0">
                  <Clock
                    className="w-5 h-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="text-sm font-semibold text-anchor">
                    Working Hours
                  </p>
                  <p className="mt-0.5 text-sm text-body tabular-nums">
                    {COMPANY_INFO.hours}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: HR Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white border border-line rounded-2xl p-6 sm:p-9 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.08)]"
          >
            <h3 className="font-display text-xl font-semibold text-anchor">
              Schedule an HR Consultation
            </h3>
            <p className="mt-1.5 text-sm text-body">
              Tell us about your team size, timeline, and priorities.
            </p>

            <AnimatePresence>
              {submittedName && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  role="status"
                  className="mt-6 flex items-start justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-3.5 text-sm text-emerald-950"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">
                        Inquiry received, {submittedName}.
                      </p>
                      <p className="mt-0.5 text-xs text-emerald-800">
                        A principal HR advisor will reach out within one
                        business day to confirm your consultation slot.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedName(null)}
                    aria-label="Dismiss confirmation message"
                    className="text-emerald-700 hover:text-emerald-900 p-1 rounded"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-anchor mb-1.5"
                  >
                    Full Name <span className="text-brand">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName)
                        setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="Jordan Taylor"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? "fullName-error" : undefined
                    }
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-anchor placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand/20 ${
                      errors.fullName
                        ? "border-red-500 focus:border-red-600"
                        : "border-line focus:border-brand"
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="fullName-error"
                      className="mt-1.5 text-xs text-red-600"
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-anchor mb-1.5"
                  >
                    Email <span className="text-brand">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email)
                        setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="name@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-anchor placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand/20 ${
                      errors.email
                        ? "border-red-500 focus:border-red-600"
                        : "border-line focus:border-brand"
                    }`}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="phoneNumber"
                    className="block text-sm font-medium text-anchor mb-1.5"
                  >
                    Phone Number <span className="text-brand">*</span>
                  </label>
                  <input
                    id="phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={form.phoneNumber}
                    onChange={(e) => {
                      setForm({ ...form, phoneNumber: e.target.value });
                      if (errors.phoneNumber)
                        setErrors({ ...errors, phoneNumber: undefined });
                    }}
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(errors.phoneNumber)}
                    aria-describedby={
                      errors.phoneNumber ? "phoneNumber-error" : undefined
                    }
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-anchor placeholder:text-slate-400 tabular-nums transition-colors focus:outline-none focus:ring-2 focus:ring-brand/20 ${
                      errors.phoneNumber
                        ? "border-red-500 focus:border-red-600"
                        : "border-line focus:border-brand"
                    }`}
                  />
                  {errors.phoneNumber && (
                    <p
                      id="phoneNumber-error"
                      className="mt-1.5 text-xs text-red-600"
                    >
                      {errors.phoneNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiryType"
                    className="block text-sm font-medium text-anchor mb-1.5"
                  >
                    Inquiry Type <span className="text-brand">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      required
                      value={form.inquiryType}
                      onChange={(e) => {
                        const next = e.target.value as InquiryType;
                        setForm({ ...form, inquiryType: next });
                        onInquiryTypeChange(next);
                        if (errors.inquiryType) {
                          setErrors({ ...errors, inquiryType: undefined });
                        }
                      }}
                      aria-invalid={Boolean(errors.inquiryType)}
                      aria-describedby={
                        errors.inquiryType ? "inquiryType-error" : undefined
                      }
                      className={`w-full appearance-none rounded-lg border bg-white py-3 pl-3.5 pr-10 text-sm text-anchor transition-colors hover:border-slate-400 focus:outline-none focus:ring-4 focus:ring-brand/15 ${
                        errors.inquiryType
                          ? "border-red-500 focus:border-red-600"
                          : "border-line focus:border-brand"
                      }`}
                    >
                      {INQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body"
                      aria-hidden="true"
                    />
                  </div>
                  {errors.inquiryType && (
                    <p
                      id="inquiryType-error"
                      className="mt-1.5 text-xs text-red-600"
                    >
                      {errors.inquiryType}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-anchor mb-1.5"
                >
                  Message <span className="text-brand">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message)
                      setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Share your current headcount, key roles or HR priorities, and ideal timeline..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-anchor placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand/20 resize-y ${
                    errors.message
                      ? "border-red-500 focus:border-red-600"
                      : "border-line focus:border-brand"
                  }`}
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  Confidential advisory inquiry. No automated marketing lists.
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-anchor bg-brand border border-brand disabled:bg-slate-400 disabled:border-slate-400 rounded-lg shadow-[0_8px_20px_-12px_rgba(14,165,233,0.55)] transition-all duration-200 hover:bg-[#0284C7] hover:border-[#0284C7] hover:-translate-y-px hover:shadow-[0_10px_24px_-12px_rgba(14,165,233,0.65)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="w-4 h-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
