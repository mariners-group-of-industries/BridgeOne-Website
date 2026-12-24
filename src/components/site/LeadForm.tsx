"use client";

import { useId, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, MessageCircle, Send } from "@/components/ui/glyphs";
import { COMPANY_INFO } from "@/data/companyData";
import { Spinner } from "@/components/ui/primitives";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export const INTEREST_OPTIONS = [
  "BridgeOne ERP",
  "BridgeOne CRM",
  "BridgeOne HRM",
  "Biniyog Club",
  "Marine Shadi",
  "Custom Software Development",
  "Website Development",
  "Mobile App Development",
  "E-commerce / POS & Inventory",
  "Business Automation",
  "Cloud, Hosting & Deployment",
  "Other",
] as const;

const COMPANY_SIZES = ["1–10", "11–50", "51–200", "201–500", "500+"] as const;

type Field = "name" | "email" | "phone";
type Errors = Partial<Record<Field, string>>;

interface LeadFormProps {
  variant?: "demo" | "contact";
  defaultInterest?: string;
  defaultMessage?: string;
  source: string;
  compact?: boolean;
  onDone?: () => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\-\s\d]{7,20}$/;

/**
 * Lead form wired to the existing `/api/inquiries` route handler.
 * Success is shown only after the server confirms the inquiry was stored or delivered.
 */
export function LeadForm({ variant = "demo", defaultInterest, defaultMessage = "", source, compact = false, onDone }: LeadFormProps) {
  const uid = useId();
  const [values, setValues] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    interest: defaultInterest && (INTEREST_OPTIONS as readonly string[]).includes(defaultInterest) ? defaultInterest : defaultInterest ? "Other" : "BridgeOne ERP",
    size: "",
    message: defaultMessage || (defaultInterest && !(INTEREST_OPTIONS as readonly string[]).includes(defaultInterest) ? `Interested in: ${defaultInterest}` : ""),
    website: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const set = (k: keyof typeof values) => (v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (k in errors) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  function validate(): Errors {
    const e: Errors = {};
    if (values.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!EMAIL_RE.test(values.email.trim())) e.email = "Please enter a valid work email address.";
    if (!PHONE_RE.test(values.phone.trim())) e.phone = "Please enter a valid phone number, e.g. +880 1XXX-XXXXXX.";
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setServerError("");
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setStatus("submitting");
    const details = [
      values.size ? `Company size: ${values.size}` : "",
      values.message.trim() ? `Requirements: ${values.message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          company: values.company.trim() || undefined,
          email: values.email.trim(),
          phone: values.phone.trim(),
          service: variant === "demo" ? `Live Demo: ${values.interest}` : values.interest,
          message: details || undefined,
          website: values.website,
          source,
        }),
      });
      const payload = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus("error");
        setServerError(payload.error || "We couldn't submit your request. Please try again or contact us directly.");
        return;
      }
      track(variant === "demo" ? "demo_submit" : "contact_submit", { interest: values.interest });
      setStatus("success");
    } catch {
      setStatus("error");
      setServerError("A network error prevented submission. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center" role="status" aria-live="polite">
        <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="t-card text-slate-900">Request received</h3>
        <p className="max-w-sm text-[15px] text-slate-600">
          Thank you, {values.name.split(" ")[0]}. Our team will contact you about{" "}
          <span className="font-medium text-slate-900">{values.interest}</span> during working hours ({COMPANY_INFO.hours}).
        </p>
        {onDone ? (
          <button type="button" onClick={onDone} className="btn btn-secondary mt-2">
            Close
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-secondary mt-2"
            onClick={() => {
              setStatus("idle");
              setValues((s) => ({ ...s, message: "" }));
            }}
          >
            Send another request
          </button>
        )}
      </div>
    );
  }

  const submitting = status === "submitting";
  const waHref = `https://wa.me/8801335149008?text=${encodeURIComponent(`Hello BridgeOne, I'd like to discuss ${values.interest}.`)}`;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-describedby={serverError ? `${uid}-server` : undefined}>
      {serverError ? (
        <div id={`${uid}-server`} role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      ) : null}

      {/* Honeypot spam trap — hidden from people and assistive tech */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input id={`${uid}-website`} tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => set("website")(e.target.value)} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField id={`${uid}-name`} label="Full name" required autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
        <TextField id={`${uid}-company`} label="Company name" autoComplete="organization" value={values.company} onChange={set("company")} />
        <TextField id={`${uid}-email`} label="Work email" type="email" required autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} placeholder="name@company.com" />
        <TextField id={`${uid}-phone`} label="Phone / WhatsApp" type="tel" required autoComplete="tel" value={values.phone} onChange={set("phone")} error={errors.phone} placeholder="+880 1XXX-XXXXXX" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SelectField id={`${uid}-interest`} label="Interested in" value={values.interest} onChange={set("interest")} options={INTEREST_OPTIONS as readonly string[]} />
        <SelectField id={`${uid}-size`} label="Company size" value={values.size} onChange={set("size")} options={COMPANY_SIZES as readonly string[]} placeholder="Select (optional)" suffix=" employees" />
      </div>

      {!compact || variant === "contact" ? (
        <div className="space-y-1.5">
          <label htmlFor={`${uid}-message`} className="block text-sm font-medium text-slate-700">
            Business requirements
          </label>
          <textarea
            id={`${uid}-message`}
            rows={compact ? 3 : 4}
            value={values.message}
            maxLength={2400}
            onChange={(e) => set("message")(e.target.value)}
            placeholder="Workflows you want to improve, number of users or branches, preferred timeline…"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-[15px] text-slate-900 placeholder:text-slate-500 transition-colors focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/30"
          />
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" disabled={submitting} aria-busy={submitting} className="btn btn-primary w-full sm:flex-1">
          {submitting ? (
            <>
              <Spinner />
              <span>Submitting…</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{variant === "demo" ? "Book my demo" : "Send message"}</span>
            </>
          )}
        </button>
        <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-secondary w-full sm:w-auto">
          <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          <span>WhatsApp us</span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
      <p className="text-xs text-slate-500">
        We use these details only to respond to your request. See our{" "}
        <a href="/privacy" className="underline underline-offset-2 hover:text-slate-700">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  required,
  type = "text",
  autoComplete,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
        {required ? (
          <span className="text-red-600" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "h-11 w-full rounded-xl border bg-white px-3.5 text-[15px] text-slate-900 placeholder:text-slate-500 transition-colors focus-visible:outline-none focus-visible:ring-2",
          error ? "border-red-500 focus-visible:ring-red-500/30" : "border-slate-300 focus-visible:border-blue-600 focus-visible:ring-blue-600/30"
        )}
      />
      {error ? (
        <p id={`${id}-err`} className="flex items-center gap-1.5 text-[13px] text-red-700">
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
  suffix = "",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly string[];
  placeholder?: string;
  suffix?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-[15px] text-slate-900 transition-colors focus-visible:border-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/30"
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
            {suffix}
          </option>
        ))}
      </select>
    </div>
  );
}
