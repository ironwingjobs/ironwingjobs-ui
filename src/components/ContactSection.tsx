import { useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from "react";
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
  Upload,
  FileText,
} from "lucide-react";
import { COMPANY_INFO, type InquiryType } from "../data/consultingData";

interface ContactSectionProps {
  selectedInquiryType: InquiryType;
}

interface FormErrors {
  resume?: string;
}

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const RESUME_ACCEPT =
  ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export function ContactSection({ selectedInquiryType }: ContactSectionProps) {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const resumeInputRef = useRef<HTMLInputElement>(null);

  const setResume = (file: File | undefined) => {
    if (!file) return;
    if (!/\.(pdf|docx?)$/i.test(file.name)) {
      setResumeFile(null);
      if (resumeInputRef.current) resumeInputRef.current.value = "";
      setErrors({ resume: "Choose a PDF, DOC, or DOCX file." });
      return;
    }

    setResumeFile(file);
    setErrors({});
    setSubmissionError(null);
  };

  const handleResumeChange = (event: ChangeEvent<HTMLInputElement>) => {
    setResume(event.target.files?.[0]);
  };

  const handleResumeDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (!file) return;

    const input = resumeInputRef.current;
    if (input) {
      const transfer = new DataTransfer();
      transfer.items.add(file);
      input.files = transfer.files;
    }
    setResume(file);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessMessage(null);
    setSubmissionError(null);

    if (!resumeFile) {
      setErrors({ resume: "Please choose or drop your resume." });
      return;
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setSubmissionError(
        "Email delivery is not configured yet. Add the EmailJS service ID, template ID, and public key to the app environment.",
      );
      return;
    }

    const formElement = event.currentTarget;
    setIsSubmitting(true);

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formElement,
        { publicKey: EMAILJS_PUBLIC_KEY },
      );

      setSuccessMessage("Your resume has been sent to our team.");
      setResumeFile(null);
      setErrors({});
      if (resumeInputRef.current) resumeInputRef.current.value = "";
    } catch (error) {
      console.error("EmailJS resume submission failed:", error);
      setSubmissionError(
        "We couldn't send your resume. Please try again or contact us directly.",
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
              Get in touch with IronWing Talent.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Share your resume with our recruitment team and we will be in
              touch as soon as possible.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-white/80 text-sky-700">
                  <MapPin className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Office Address</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-white/80 text-sky-700">
                  <Mail className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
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
                  <Phone className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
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
                  <Clock className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Working Hours</p>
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
              Submit your resume
            </h3>
            <p className="mt-1.5 text-sm text-body">
              Upload a PDF, DOC, or DOCX file.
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
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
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

            <form
              onSubmit={handleSubmit}
              noValidate
              encType="multipart/form-data"
              className="mt-7 space-y-5"
            >
              <input type="hidden" name="submissionType" value="resume" />
              <input
                type="hidden"
                name="inquiryType"
                value={selectedInquiryType}
              />

              <div>
                <label
                  htmlFor="resume"
                  className="mb-2 block text-sm font-medium text-anchor"
                >
                  Resume <span className="text-brand">*</span>
                </label>
                <div
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={handleResumeDrop}
                  className={`rounded-xl border border-dashed px-5 py-8 text-center transition-colors ${
                    errors.resume
                      ? "border-red-400 bg-red-50/50"
                      : "border-slate-300 bg-slate-50/70 hover:border-brand"
                  }`}
                >
                  <input
                    ref={resumeInputRef}
                    id="resume"
                    name="resume"
                    type="file"
                    accept={RESUME_ACCEPT}
                    required
                    onChange={handleResumeChange}
                    aria-invalid={Boolean(errors.resume)}
                    aria-describedby={errors.resume ? "resume-error" : "resume-help"}
                    className="sr-only"
                  />
                  {resumeFile ? (
                    <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-anchor">
                      <FileText className="h-5 w-5 text-brand" aria-hidden="true" />
                      <span className="max-w-[220px] truncate font-medium">
                        {resumeFile.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setResumeFile(null);
                          if (resumeInputRef.current) resumeInputRef.current.value = "";
                          setErrors({});
                        }}
                        aria-label="Remove selected resume"
                        className="rounded p-1 text-slate-500 hover:bg-slate-200 hover:text-slate-800"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <Upload className="h-6 w-6 text-brand" aria-hidden="true" />
                      <p className="text-sm text-body">
                        Drop your resume here or{" "}
                        <label
                          htmlFor="resume"
                          className="cursor-pointer font-semibold text-sky-700 underline underline-offset-2"
                        >
                          browse files
                        </label>
                      </p>
                      <p id="resume-help" className="text-xs text-slate-500">
                        PDF, DOC, or DOCX
                      </p>
                    </div>
                  )}
                </div>
                {errors.resume && (
                  <p id="resume-error" className="mt-1.5 text-xs text-red-600">
                    {errors.resume}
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
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Send Resume</span>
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
