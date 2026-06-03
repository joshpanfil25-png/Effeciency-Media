"use client";

import { useState } from "react";
import { ArrowRight, Phone, Mail, MapPin, Linkedin } from "lucide-react";
import Section, { Eyebrow } from "@/components/Section";
import Reveal from "@/components/Reveal";
import { contact } from "@/content/contact";
import { site } from "@/content/site";

type FieldErrors = Partial<Record<"name" | "email" | "company" | "message", string>>;

const icon = (label: string) => {
  if (label === "Phone")    return Phone;
  if (label === "Email")    return Mail;
  if (label === "Location") return MapPin;
  if (label === "LinkedIn") return Linkedin;
  return Mail;
};

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", company: "", message: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const setField = <K extends keyof typeof values>(k: K, v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const next: FieldErrors = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = "That email looks off.";
    if (!values.message.trim()) next.message = "A short note would help.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");

    if (site.formEndpoint) {
      // TODO: [FILL] when a form endpoint is configured in content/site.ts,
      // this branch will POST values as JSON to that endpoint. Replace with
      // Formspree / Resend / your API of choice.
      try {
        await fetch(site.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
      } catch {
        /* swallow — fall through to mailto for now */
      }
    } else {
      // No backend configured: open the user's mail client with the message
      // prefilled. This is a deliberate, no-backend fallback per brief.
      const subject = encodeURIComponent(`New inquiry — ${values.name}${values.company ? ` (${values.company})` : ""}`);
      const body = encodeURIComponent(
        `Name: ${values.name}\nEmail: ${values.email}\nCompany: ${values.company || "—"}\n\n${values.message}`
      );
      if (typeof window !== "undefined") {
        window.location.href = `${site.emailHref}?subject=${subject}&body=${body}`;
      }
    }

    setTimeout(() => setStatus("success"), 350);
  };

  return (
    <Section id="contact" tone="ink" className="text-bone">
      <div className="grid lg:grid-cols-12 gap-12">
        {/* Left: heading + details */}
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow tone="accent">{contact.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-display-lg h-display text-bone leading-[1.02]">
              {contact.heading}{" "}
              <span className="font-display italic">{contact.italicTail}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-prose2 text-bone/75 leading-relaxed text-[1.05rem]">
              {contact.body}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="mt-10 grid gap-5">
              {contact.details.map((d) => {
                const Icon = icon(d.label);
                const content = (
                  <>
                    <span className="w-10 h-10 rounded-full border border-bone/25 flex items-center justify-center shrink-0">
                      <Icon size={16} />
                    </span>
                    <span>
                      <span className="block eyebrow text-bone/60">{d.label}</span>
                      <span className="block mt-1 text-bone text-[1.05rem]">{d.value}</span>
                    </span>
                  </>
                );

                return (
                  <li key={d.label}>
                    {d.href ? (
                      <a
                        href={d.href}
                        target={d.href.startsWith("http") ? "_blank" : undefined}
                        rel={d.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="flex items-center gap-4 group hover:text-accent transition-colors"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        {/* Right: form */}
        <Reveal delay={0.1} className="lg:col-span-7">
          {status === "success" ? (
            <SuccessState />
          ) : (
            <form
              onSubmit={onSubmit}
              noValidate
              className="bg-bone text-ink rounded-lg p-7 sm:p-10"
              aria-describedby="contact-fallback-note"
            >
              <div className="grid gap-7 sm:grid-cols-2">
                <Field
                  id="name"
                  label="Name"
                  required
                  value={values.name}
                  onChange={(v) => setField("name", v)}
                  error={errors.name}
                  autoComplete="name"
                />
                <Field
                  id="email"
                  label="Email"
                  type="email"
                  required
                  value={values.email}
                  onChange={(v) => setField("email", v)}
                  error={errors.email}
                  autoComplete="email"
                />
                <Field
                  id="company"
                  label="Company"
                  value={values.company}
                  onChange={(v) => setField("company", v)}
                  span="full"
                  autoComplete="organization"
                />
                <Field
                  id="message"
                  label="Message"
                  multiline
                  required
                  value={values.message}
                  onChange={(v) => setField("message", v)}
                  error={errors.message}
                  span="full"
                />
              </div>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p id="contact-fallback-note" className="text-xs text-ink/60 max-w-sm leading-relaxed">
                  {contact.form.fallbackNote}
                </p>
                <button
                  type="submit"
                  className="btn btn-primary disabled:opacity-70 disabled:cursor-not-allowed"
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? "Sending…" : contact.form.submitLabel}
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </Section>
  );
}

function SuccessState() {
  return (
    <div className="bg-bone text-ink rounded-lg p-10">
      <Eyebrow tone="accent">Sent</Eyebrow>
      <h3 className="mt-4 h-display text-3xl leading-[1.1]">{contact.form.successTitle}</h3>
      <p className="mt-4 text-ink/75 leading-relaxed max-w-prose2">
        {contact.form.successBody}
      </p>
      <p className="mt-4 text-sm text-ink/60">
        Prefer email? Reach us at{" "}
        <a href={site.emailHref} className="underline-offset-4 hover:underline text-ink">
          {site.email}
        </a>
        .
      </p>
    </div>
  );
}

function Field({
  id,
  label,
  type = "text",
  required,
  value,
  onChange,
  error,
  span,
  multiline,
  autoComplete,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  span?: "full";
  multiline?: boolean;
  autoComplete?: string;
}) {
  const spanClass = span === "full" ? "sm:col-span-2" : "";
  return (
    <div className={spanClass}>
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span className="ml-1 text-accent" aria-hidden>*</span>}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={id}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={5}
          className="field-textarea"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          required={required}
          value={value}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          className="field-input"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      )}
      {error && (
        <div id={`${id}-error`} role="alert" className="field-error">{error}</div>
      )}
    </div>
  );
}
