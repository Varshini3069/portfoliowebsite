"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  Loader2,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { PROFILE } from "@/lib/constants";
import { fadeUp, staggerContainer, VIEWPORT_CONFIG } from "@/lib/animations";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from "@/components/ui/BrandIcons";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error" | "unconfigured";
    message?: string;
  }>({ type: "idle" });
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const next: FieldErrors = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      next.subject = "Please add a short subject line.";
    }
    if (form.message.trim().length < 10) {
      next.message = "Please write a message of at least 10 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(form.subject.trim() || "Portfolio Inquiry");
    const body = encodeURIComponent(
      `Hi Varshini,\n\n${form.message.trim()}\n\n— ${form.name.trim()}${
        form.email.trim() ? `\nEmail: ${form.email.trim()}` : ""
      }`
    );
    return `${PROFILE.emailHref}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ type: "idle" });
    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        configured?: boolean;
        error?: string;
      } | null;

      if (response.ok && data?.success) {
        setStatus({
          type: "success",
          message:
            "Your message has been sent successfully! Thank you for reaching out — I will get back to you soon.",
        });
        setForm({ name: "", email: "", subject: "", message: "", website: "" });
        setErrors({});
      } else if (response.status === 503 && data?.configured === false) {
        setStatus({
          type: "unconfigured",
          message:
            data.error ??
            "Direct server email delivery is not configured yet on this deployment. You can send this exact message using your default email app below.",
        });
      } else {
        setStatus({
          type: "error",
          message:
            data?.error ??
            "Something went wrong while sending your message. Please try emailing directly.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while submitting the form. Please try again or email varshinisridhar06@gmail.com directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement("input");
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-1/4 h-[360px] w-[480px] rounded-full bg-indigo-600/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something"
          highlight="Amazing Together"
          description="Have an interesting project, opportunity, or idea? I'd love to connect and explore how we can create something meaningful."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* LEFT SIDE — Contact Form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-7"
          >
            <GlassCard glowColor="indigo" className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm font-medium text-slate-200"
                    >
                      Full Name <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "error-name" : undefined}
                      className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:bg-white/[0.07] focus:ring-2 focus:ring-cyan-400/20"
                    />
                    {errors.name ? (
                      <p id="error-name" role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-medium text-slate-200"
                    >
                      Email Address <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "error-email" : undefined}
                      className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:bg-white/[0.07] focus:ring-2 focus:ring-cyan-400/20"
                    />
                    {errors.email ? (
                      <p id="error-email" role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Subject <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Opportunity, collaboration, or inquiry"
                    value={form.subject}
                    onChange={(e) => {
                      setForm({ ...form, subject: e.target.value });
                      if (errors.subject) setErrors({ ...errors, subject: undefined });
                    }}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "error-subject" : undefined}
                    className="w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:bg-white/[0.07] focus:ring-2 focus:ring-cyan-400/20"
                  />
                  {errors.subject ? (
                    <p id="error-subject" role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.subject}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Message <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about the role, project, or idea you'd like to discuss..."
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "error-message" : undefined}
                    className="w-full resize-y rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:bg-white/[0.07] focus:ring-2 focus:ring-cyan-400/20"
                  />
                  {errors.message ? (
                    <p id="error-message" role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                {/* Honest status banners */}
                {status.type === "success" ? (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{status.message}</span>
                  </div>
                ) : null}

                {status.type === "error" ? (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3.5 text-sm text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{status.message}</span>
                  </div>
                ) : null}

                {status.type === "unconfigured" ? (
                  <div
                    role="alert"
                    className="space-y-3 rounded-xl border border-amber-400/30 bg-amber-500/10 p-4 text-sm text-amber-100"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                      <p>{status.message}</p>
                    </div>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 rounded-lg border border-amber-300/35 bg-amber-400/15 px-3.5 py-2 text-xs font-semibold text-amber-100 transition hover:bg-amber-400/25"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open Pre-filled Email App
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow-indigo transition duration-300 hover:scale-[1.01] hover:shadow-[0_0_48px_-8px_rgba(99,102,241,0.7)] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </GlassCard>
          </motion.div>

          {/* RIGHT SIDE — 4 Interactive Contact Cards + Social Bar */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            {/* Email Card + Copy */}
            <motion.div variants={fadeUp}>
              <GlassCard glowColor="indigo" className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <a
                    href={PROFILE.emailHref}
                    className="group/link flex flex-1 items-start gap-3.5 rounded-lg"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-300">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                        Email
                      </span>
                      <span className="mt-0.5 block break-all text-sm font-semibold text-white transition group-hover/link:text-cyan-300 sm:text-base">
                        {PROFILE.email}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-400">
                        Open default email application
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.05] px-2.5 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/45 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </GlassCard>
            </motion.div>

            {/* Phone Card */}
            <motion.div variants={fadeUp}>
              <GlassCard glowColor="cyan" className="p-5">
                <a
                  href={PROFILE.phoneHref}
                  className="group/link flex items-start gap-3.5 rounded-lg"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/15 text-cyan-300">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                      Phone
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-white transition group-hover/link:text-cyan-300 sm:text-base">
                      {PROFILE.phoneDisplay}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-400">
                      Call directly
                    </span>
                  </div>
                </a>
              </GlassCard>
            </motion.div>

            {/* LinkedIn Card */}
            <motion.div variants={fadeUp}>
              <GlassCard glowColor="violet" className="p-5">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link flex items-center justify-between gap-3 rounded-lg"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                      <LinkedInIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                        LinkedIn
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-white transition group-hover/link:text-cyan-300 sm:text-base">
                        {PROFILE.fullName}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-400">
                        Visit my LinkedIn profile
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-500 transition group-hover/link:text-white" aria-hidden="true" />
                </a>
              </GlassCard>
            </motion.div>

            {/* GitHub Card */}
            <motion.div variants={fadeUp}>
              <GlassCard glowColor="indigo" className="p-5">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link flex items-center justify-between gap-3 rounded-lg"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] text-white">
                      <GitHubIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                        GitHub
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-white transition group-hover/link:text-cyan-300 sm:text-base">
                        {PROFILE.githubHandle}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-400">
                        Explore my GitHub repositories
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-500 transition group-hover/link:text-white" aria-hidden="true" />
                </a>
              </GlassCard>
            </motion.div>

            {/* LeetCode Card */}
            <motion.div variants={fadeUp}>
              <GlassCard glowColor="cyan" className="p-5">
                <a
                  href={PROFILE.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link flex items-center justify-between gap-3 rounded-lg"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-500/15 text-amber-300">
                      <LeetCodeIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                        LeetCode
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-white transition group-hover/link:text-cyan-300 sm:text-base">
                        {PROFILE.leetcodeHandle}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-400">
                        View my coding profile
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-slate-500 transition group-hover/link:text-white" aria-hidden="true" />
                </a>
              </GlassCard>
            </motion.div>

            {/* Location Card */}
            <motion.div variants={fadeUp}>
              <GlassCard glowColor="violet" className="p-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/15 text-emerald-300">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                      Location
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-white sm:text-base">
                      {PROFILE.workAvailability}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-400">
                      Open to opportunities worldwide
                    </span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            {/* Social Media Icons Row */}
            <motion.div
              variants={fadeUp}
              className="mt-1 flex items-center justify-between rounded-2xl border border-white/[0.1] bg-white/[0.03] px-5 py-4 backdrop-blur-md"
            >
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-slate-400">
                Connect
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-200 transition hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-200 transition hover:border-indigo-400/50 hover:bg-indigo-500/15 hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode profile"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-200 transition hover:border-amber-400/50 hover:bg-amber-500/15 hover:text-amber-200"
                >
                  <LeetCodeIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.emailHref}
                  aria-label="Send email"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-200 transition hover:border-cyan-400/50 hover:bg-cyan-500/15 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.phoneHref}
                  aria-label="Call phone number"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-200 transition hover:border-emerald-400/50 hover:bg-emerald-500/15 hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
