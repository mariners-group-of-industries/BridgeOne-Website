"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Send } from "@/components/ui/glyphs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { COMPANY_INFO } from "@/data/companyData";

const SERVICE_OPTIONS = [
  "BridgeOne ERP",
  "BridgeOne CRM",
  "Biniyog Club",
  "Marine Shadi",
  "Custom Software Development",
  "Website Development",
  "Mobile App Development",
  "Cloud, Hosting & Deployment",
];

interface ContactFormProps {
  defaultService?: string;
}

export function ContactForm({ defaultService }: ContactFormProps = {}) {
  const searchParams = useSearchParams();
  const qService = searchParams.get("service");
  const qDemo = searchParams.get("demo");
  const qIndustry = searchParams.get("industry");

  const initialService = qService || (qDemo ? `Demo: ${qDemo}` : defaultService || "BridgeOne ERP");
  const initialMessage = qDemo
    ? `We would like to request a live demo for ${qDemo}.`
    : qIndustry
      ? `We are inquiring regarding software solutions tailored for ${qIndustry}.`
      : "";

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: initialService,
    message: initialMessage,
    website: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setStatus("error");
      setErrorMessage("Please complete all required fields (Full Name, Email, Phone).");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          company: formData.company.trim() || undefined,
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          service: formData.service,
          message: formData.message.trim() || undefined,
          website: formData.website,
          source: defaultService ? `Product / Service Inquiry (${defaultService})` : "Contact Page Form",
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus("error");
        setErrorMessage(payload.error || "Unable to submit your inquiry. Please try again.");
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("Network error while submitting your inquiry. Please try again.");
    }
  };

  const whatsappDirectUrl = `https://wa.me/8801335149008?text=${encodeURIComponent(
    `Hello BridgeOne, I would like to inquire regarding ${formData.service}.`
  )}`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[var(--shadow-window)] sm:p-10">
      {status === "success" ? (
        <div className="space-y-4 py-10 text-center" role="status">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="text-2xl font-semibold text-slate-900">Message Sent Successfully</h2>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-slate-600">
            Thank you, <span className="font-semibold text-slate-900">{formData.name}</span>. Our engineering team will
            review your request for <span className="font-semibold text-blue-700">{formData.service}</span> and reply
            shortly.
          </p>
          <div className="pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setStatus("idle");
                setFormData({
                  name: "",
                  company: "",
                  email: "",
                  phone: "",
                  service: defaultService || "BridgeOne ERP",
                  message: "",
                  website: "",
                });
              }}
            >
              Send Another Inquiry
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl font-semibold text-slate-900">Request a Demo or Technical Proposal</h2>
            <p className="mt-1 text-xs text-slate-600">
              Complete the brief below and our team will prepare a tailored walkthrough.
            </p>
          </div>

          {status === "error" && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Honeypot */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <span id="contact-service-label" className="block text-xs font-semibold text-slate-700">
              Product or Service of Interest
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-labelledby="contact-service-label">
              {SERVICE_OPTIONS.map((srv) => {
                const isSelected = formData.service === srv;
                return (
                  <button
                    key={srv}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setFormData({ ...formData, service: srv })}
                    className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${isSelected
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                      }`}
                  >
                    {srv}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                Full Name <span className="text-red-700">*</span>
              </label>
              <Input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your full name"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="contact-company" className="block text-xs font-semibold text-slate-700">
                Company Name
              </label>
              <Input
                id="contact-company"
                name="company"
                type="text"
                autoComplete="organization"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Organization"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
                Email <span className="text-red-700">*</span>
              </label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="name@company.com"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700">
                Phone / WhatsApp <span className="text-red-700">*</span>
              </label>
              <Input
                id="contact-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+880 1XXXXXXXXX"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
              Project Description
            </label>
            <Textarea
              id="contact-message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us about your requirements, operational workflows, or target timeline..."
            />
          </div>

          <div className="space-y-3 pt-1">
            <Button type="submit" disabled={status === "submitting"} size="lg" className="w-full gap-2 rounded-lg">
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Submitting Inquiry...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Request a Demo</span>
                </>
              )}
            </Button>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
            >
              <MessageCircle className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <span>Chat Directly via WhatsApp ({COMPANY_INFO.phone})</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
