"use client";

import React, { useState } from "react";
import { AlertCircle, Check, CheckCircle2, Loader2, PhoneCall } from "@/components/ui/glyphs";
import { COMPANY_INFO } from "@/data/companyData";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const INTEREST_OPTIONS = [
  "BridgeOne ERP",
  "BridgeOne CRM",
  "Biniyog Club",
  "Marine Shadi",
  "Custom Software Development",
  "Website & Mobile Platforms",
];

const HOME_FAQS = [
  {
    q: "How do I schedule a demo for BridgeOne ERP or BridgeOne CRM?",
    a: "Submit the form above with your contact details and preferred platform. Our engineering team will coordinate a tailored 1-on-1 demonstration.",
  },
  {
    q: "Do you customize platforms to match our existing organizational workflows?",
    a: "Yes. Beyond our flagship products, we tailor workflows, role permissions, and custom integrations around how your business operates.",
  },
  {
    q: "Can we discuss a custom web, mobile, or cloud architecture project?",
    a: "Yes. Share your domain requirements and objectives in the message box and we will prepare a clear technical scope.",
  },
  {
    q: "Where is BridgeOne located?",
    a: `Our engineering office is located at ${COMPANY_INFO.address} (${COMPANY_INFO.hours}).`,
  },
];

export function ContactSection() {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [description, setDescription] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setStatus("error");
      setErrorMsg("Please fill in your full name, email address, and phone number.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          companyName: companyName.trim() || undefined,
          email: email.trim(),
          phone: phone.trim(),
          service: interest,
          message: description.trim() || undefined,
          website,
          source: "Homepage Contact Section",
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Unable to submit your request right now. Please try again.");
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Network error while sending your request. Please try again or email info@brg1.io.");
    }
  };

  return (
    <div className="bg-white">
      {/* AIFusionX deep cobalt-indigo rounded architectural contact section */}
      <section id="contact" aria-labelledby="contact-heading" className="py-6">
        <div className="mx-auto max-w-[92rem] overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#0F1035] via-[#1C1C6E] to-[#3B32B3] py-16 text-white sm:py-24">
          <div className="container-enterprise relative">
            {/* Subtle glossy translucent glass ribs in backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 top-10 hidden h-80 w-64 rotate-12 rounded-3xl bg-violet-500/20 blur-sm lg:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 bottom-10 hidden h-72 w-60 -rotate-12 rounded-3xl bg-blue-500/20 blur-sm lg:block"
            />

            <div className="relative z-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              {/* Left dark frosted glass conversion panel (ref-10 style) */}
              <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-[#0D0F38]/75 p-8 backdrop-blur-md sm:p-10 lg:col-span-6">
                <div className="space-y-4">
                  <h2 id="contact-heading" className="section-heading text-white">
                    Let&apos;s talk about your workflows
                  </h2>
                  <p className="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
                    Schedule a live walkthrough of BridgeOne ERP, CRM, Biniyog Club, or Marine Shadi, or share custom
                    software requirements with our engineers.
                  </p>
                </div>

                <div className="my-8 space-y-5 border-t border-white/15 pt-7">
                  <p className="text-sm leading-relaxed text-slate-200">
                    A focused conversation around your operational challenges—built for practical enterprise clarity.
                  </p>
                  <ul className="space-y-3 text-sm text-slate-100">
                    <li className="flex items-center gap-3">
                      <Check className="h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                      <span>Walk through live product architecture and access controls</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                      <span>Review your current systems and integration needs</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check className="h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                      <span>Outline a structured implementation approach</span>
                    </li>
                  </ul>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 transition-colors hover:bg-white/10"
                  >
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Call Us At:
                    </div>
                    <div className="mt-1 text-sm font-medium text-white">{COMPANY_INFO.phone}</div>
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="rounded-2xl border border-white/15 bg-white/[0.06] p-4 transition-colors hover:bg-white/10"
                  >
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Email Us:
                    </div>
                    <div className="mt-1 text-sm font-medium text-white">{COMPANY_INFO.email}</div>
                  </a>
                </div>
              </div>

              {/* Right crisp white form card (ref-10 style) */}
              <div className="rounded-3xl bg-white p-7 text-[#0A0A0F] shadow-2xl sm:p-10 lg:col-span-6">
                {status === "success" ? (
                  <div role="status" className="flex h-full flex-col items-center justify-center space-y-4 py-12 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Inquiry Saved</p>
                    <h3 className="text-2xl font-semibold text-[#0A0A0F]">Thank You for Reaching Out</h3>
                    <p className="max-w-md text-sm leading-relaxed text-slate-600">
                      We have received your request regarding{" "}
                      <span className="font-semibold text-[#0A0A0F]">{interest}</span>. Our engineering desk will
                      follow up via email or phone.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus("idle");
                        setFullName("");
                        setCompanyName("");
                        setEmail("");
                        setPhone("");
                        setDescription("");
                      }}
                      className="btn btn-secondary mt-2"
                    >
                      Send Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="mb-6 space-y-2 text-center">
                      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-violet-50 text-violet-700">
                        <PhoneCall className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="text-2xl font-medium tracking-tight text-[#0A0A0F]">
                        Schedule a discovery call
                      </h3>
                      <p className="mx-auto max-w-sm text-xs leading-relaxed text-slate-500">
                        Tell us about your goals and we will coordinate a tailored demonstration.
                      </p>
                    </div>

                    {status === "error" && (
                      <div
                        role="alert"
                        className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    {/* Honeypot */}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="hp-website">Website</label>
                      <input
                        id="hp-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="home-name" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <Input
                        id="home-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label htmlFor="home-phone" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Phone <span className="text-red-600">*</span>
                        </label>
                        <Input
                          id="home-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+880 1XXXXXXXXX"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="home-email" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Business Email <span className="text-red-600">*</span>
                        </label>
                        <Input
                          id="home-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label htmlFor="home-company" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Company Name
                        </label>
                        <Input
                          id="home-company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Organization"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label htmlFor="home-interest" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                          Subject
                        </label>
                        <select
                          id="home-interest"
                          value={interest}
                          onChange={(e) => setInterest(e.target.value)}
                          className="flex h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
                        >
                          {INTEREST_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="home-description" className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Message
                      </label>
                      <Textarea
                        id="home-description"
                        name="message"
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Tell us about the workflows or platform you want to explore..."
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="btn btn-primary h-12 px-7"
                      >
                        {status === "submitting" ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>Sending message...</span>
                          </>
                        ) : (
                          <>
                            <span>Send message</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AIFusionX ref-11 Common Questions 2-col FAQ strip */}
      <section className="py-16 text-[#0A0A0F] sm:py-24">
        <div className="container-enterprise">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <h2 className="section-heading text-[#0A0A0F]">Common questions</h2>
              <p className="text-base leading-relaxed text-slate-600">
                Everything you need to know before starting a product walkthrough or architecture review with BridgeOne.
              </p>
            </div>

            <div className="lg:col-span-7">
              <Accordion defaultValue="home-faq-0">
                {HOME_FAQS.map((faq, idx) => (
                  <AccordionItem key={faq.q} value={`home-faq-${idx}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
