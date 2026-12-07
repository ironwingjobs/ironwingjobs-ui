import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import emailjs from "@emailjs/browser";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  CheckCircle2,
  Loader2,
  Send,
  X,
} from "lucide-react";
import { COMPANY_INFO } from "../data/consultingData";

type FormField =
  | "fullName"
  | "email"
  | "phone"
  | "department"
  | "yearsOfExperience"
  | "message";
type FormErrors = Partial<Record<FormField, string>>;

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const inputClassName =
  "w-full rounded-lg border bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand/20";

function getInputClassName(hasError: boolean) {
  return `${inputClassName} ${
    hasError
      ? "border-red-400 focus:border-red-500"
      : "border-slate-300 focus:border-brand"
  }`;
}

export function ContactSection() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const clearFieldError = (field: FormField) => {
    setErrors((currentErrors) => {
      if (!currentErrors[field]) return currentErrors;
      const nextErrors = { ...currentErrors };
      delete nextErrors[field];
      return nextErrors;
    });
    setSubmissionError(null);
    setSuccessMessage(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessMessage(null);
    setSubmissionError(null);

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const formValues = {
      fullName: String(formData.get("fullName") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      phone: String(formData.get("phone") ?? "").trim(),
      department: String(formData.get("department") ?? "").trim(),
      yearsOfExperience: String(formData.get("yearsOfExperience") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };
    const nextErrors: FormErrors = {};

    if (formValues.fullName.length < 2 || formValues.fullName.length > 100) {
      nextErrors.fullName = "Enter a full name between 2 and 100 characters.";
    }
    if (
      formValues.email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)
    ) {
      nextErrors.email = "Enter a valid email address.";
    }
    const phoneDigits = formValues.phone.replace(/\D/g, "");
    if (
      !/^\+?[\d\s()-]+$/.test(formValues.phone) ||
      formValues.phone.length > 24 ||
      phoneDigits.length < 7 ||
      phoneDigits.length > 15
    ) {
      nextErrors.phone = "Enter a valid phone number with 7 to 15 digits.";
    }
    if (
      formValues.department.length < 2 ||
      formValues.department.length > 100
    ) {
      nextErrors.department = "Enter an industry between 2 and 100 characters.";
    }
    const yearsOfExperience = Number(formValues.yearsOfExperience);
    if (
      !formValues.yearsOfExperience ||
      !Number.isFinite(yearsOfExperience) ||
      yearsOfExperience < 0 ||
      !Number.isInteger(yearsOfExperience * 2)
    ) {
      nextErrors.yearsOfExperience =
        "Enter 0 or more years in 0.5-year increments.";
    }
    if (!formValues.message || formValues.message.length > 5000) {
      nextErrors.message = "Enter a message of 5,000 characters or fewer.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setSubmissionError(
        "Email delivery is not configured yet. Add the EmailJS service ID, template ID, and public key to the app environment.",
      );
      return;
    }

    setIsSubmitting(true);

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formValues, {
        publicKey: EMAILJS_PUBLIC_KEY,
      });

      setSuccessMessage("Thanks! Your details have been sent to our team.");
      setErrors({});
      formElement.reset();
    } catch (error) {
      console.error("EmailJS form submission failed:", error);
      setSubmissionError(
        "We couldn't send your details. Please try again or contact us directly.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-gradient-to-br from-sky-100 via-sky-50 to-cyan-100 py-20 text-slate-900 lg:py-28"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-sm font-semibold tracking-tight text-sky-800">
              Contact Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl">
              Get in touch with IronWing Engineering Recruitment.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Tell us about your experience and the industry you are interested
              in, and our team will be in touch.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-white/80 text-sky-700">
                  <MapPin
                    className="w-5 h-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Office Address
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-white/80 text-sky-700">
                  <Mail
                    className="w-5 h-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Email</p>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="mt-0.5 inline-block text-sm text-slate-600 transition-colors hover:text-sky-800"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-white/80 text-sky-700">
                  <Phone
                    className="w-5 h-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Phone</p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="mt-0.5 inline-block text-sm text-slate-600 transition-colors hover:text-sky-800 tabular-nums"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-white/80 text-sky-700">
                  <Clock
                    className="w-5 h-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Working Hours
                  </p>
                  <p className="mt-0.5 text-sm text-slate-600 tabular-nums">
                    {COMPANY_INFO.hours}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-2xl border border-white/70 bg-white p-6 shadow-[0_28px_80px_-36px_rgba(56,189,248,0.55)] sm:p-9"
          >
            <h3 className="font-display text-xl font-semibold text-anchor">
              Tell us about yourself
            </h3>
            <p className="mt-1.5 text-sm text-body">
              Complete the form and our recruitment team will contact you.
            </p>

            <AnimatePresence>
              {successMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  role="status"
                  className="mt-6 flex items-start justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50/80 px-4 py-3.5 text-sm text-emerald-950"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-emerald-700 shrink-0"
                      aria-hidden="true"
                    />
                    <p className="font-semibold">{successMessage}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSuccessMessage(null)}
                    aria-label="Dismiss confirmation message"
                    className="text-emerald-700 hover:text-emerald-900 p-1 rounded"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {submissionError && (
              <p
                role="alert"
                className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {submissionError}
              </p>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-sm font-medium text-anchor"
                  >
                    Full Name <span className="text-brand">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    minLength={2}
                    maxLength={100}
                    required
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? "fullName-error" : undefined
                    }
                    onChange={() => clearFieldError("fullName")}
                    className={getInputClassName(Boolean(errors.fullName))}
                    placeholder="Your full name"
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
                    className="mb-2 block text-sm font-medium text-anchor"
                  >
                    Email <span className="text-brand">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    onChange={() => clearFieldError("email")}
                    className={getInputClassName(Boolean(errors.email))}
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-anchor"
                  >
                    Phone Number <span className="text-brand">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    maxLength={24}
                    required
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    onChange={() => clearFieldError("phone")}
                    className={getInputClassName(Boolean(errors.phone))}
                    placeholder="+91 98765 43210"
                  />
                  {errors.phone && (
                    <p id="phone-error" className="mt-1.5 text-xs text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="department"
                    className="mb-2 block text-sm font-medium text-anchor"
                  >
                    Department / Industry <span className="text-brand">*</span>
                  </label>
                  <input
                    id="department"
                    name="department"
                    type="text"
                    autoComplete="organization-title"
                    minLength={2}
                    maxLength={100}
                    required
                    aria-invalid={Boolean(errors.department)}
                    aria-describedby={
                      errors.department ? "department-error" : undefined
                    }
                    onChange={() => clearFieldError("department")}
                    className={getInputClassName(Boolean(errors.department))}
                    placeholder="e.g. Manufacturing, IT, Healthcare"
                  />
                  {errors.department && (
                    <p
                      id="department-error"
                      className="mt-1.5 text-xs text-red-600"
                    >
                      {errors.department}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="yearsOfExperience"
                    className="mb-2 block text-sm font-medium text-anchor"
                  >
                    Years of Experience <span className="text-brand">*</span>
                  </label>
                  <input
                    id="yearsOfExperience"
                    name="yearsOfExperience"
                    type="number"
                    min="0"
                    step="0.5"
                    inputMode="decimal"
                    required
                    aria-invalid={Boolean(errors.yearsOfExperience)}
                    aria-describedby={
                      errors.yearsOfExperience
                        ? "yearsOfExperience-error"
                        : undefined
                    }
                    onChange={() => clearFieldError("yearsOfExperience")}
                    className={getInputClassName(
                      Boolean(errors.yearsOfExperience),
                    )}
                    placeholder="e.g. 3"
                  />
                  {errors.yearsOfExperience && (
                    <p
                      id="yearsOfExperience-error"
                      className="mt-1.5 text-xs text-red-600"
                    >
                      {errors.yearsOfExperience}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-anchor"
                >
                  Message <span className="text-brand">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  maxLength={5000}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  onChange={() => clearFieldError("message")}
                  className={`${getInputClassName(Boolean(errors.message))} resize-y`}
                  placeholder="Tell us about your experience and the role you are looking for."
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col justify-end gap-4 pt-1 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-500">
                  Your information is only used to respond to this submission.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-brand bg-brand px-6 py-3 text-sm font-semibold text-anchor shadow-[0_8px_20px_-12px_rgba(14,165,233,0.55)] transition-all duration-200 hover:-translate-y-px hover:border-[#0284C7] hover:bg-[#0284C7] disabled:cursor-not-allowed disabled:border-slate-400 disabled:bg-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Inquiry</span>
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
