"use client";

import React, { useId, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, X } from "@/components/ui/glyphs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

interface DemoRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSuite?: string;
}

const PRODUCT_OPTIONS = [
  "BridgeOne ERP",
  "BridgeOne CRM",
  "Biniyog Club",
  "Marine Shadi",
  "Custom Software",
];

export function DemoRequestModal({
  isOpen,
  onClose,
  defaultSuite = "BridgeOne ERP",
}: DemoRequestModalProps) {
  const [selectedSuite, setSelectedSuite] = useState(defaultSuite);
  const [prevDefaultSuite, setPrevDefaultSuite] = useState(defaultSuite);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const titleId = useId();

  if (prevDefaultSuite !== defaultSuite) {
    setPrevDefaultSuite(defaultSuite);
    setSelectedSuite(defaultSuite);
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    if (!name.trim() || !phone.trim()) {
      setStatus("error");
      setErrorMessage("Please enter your full name and phone number.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          company: company.trim() || undefined,
          suite: selectedSuite,
          service: `Live Demo: ${selectedSuite}`,
          website,
          message: `Requested live demonstration for ${selectedSuite}.`,
          source: "Schedule Live Demo Modal",
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus("error");
        setErrorMessage(payload.error || "Unable to submit your request. Please try again.");
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("Network error while submitting your request. Please try again.");
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setErrorMessage("");
    setName("");
    setPhone("");
    setEmail("");
    setCompany("");
    onClose();
  };

  return (
    <Modal open={isOpen} onClose={onClose} labelledBy={titleId} className="max-w-lg">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-5 text-slate-900">
          <div>
            <h2 id={titleId} className="text-lg font-semibold tracking-tight text-slate-900">
              Request a Demo
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            aria-label="Close demo request dialog"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          {status === "success" ? (
            <div className="space-y-4 py-4 text-center" role="status">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Demo Request Confirmed</h3>
              <p className="mx-auto max-w-sm text-sm leading-relaxed text-slate-600">
                Thank you, <span className="font-semibold text-slate-900">{name}</span>. Our team will reach out
                shortly to schedule your <span className="font-semibold text-blue-700">{selectedSuite}</span>{" "}
                walkthrough.
              </p>
              <div className="pt-2">
                <Button onClick={handleReset} className="rounded-lg px-6">
                  Close
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <fieldset className="space-y-2">
                <legend className="text-xs font-semibold text-slate-700">Platform or Service</legend>
                <div className="flex flex-wrap gap-2">
                  {PRODUCT_OPTIONS.map((suite) => {
                    const selected = selectedSuite === suite;
                    return (
                      <button
                        key={suite}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSelectedSuite(suite)}
                        className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${selected
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                          }`}
                      >
                        {suite}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Honeypot */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="demo-website">Website</label>
                <input
                  id="demo-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="space-y-1">
                  <label htmlFor="demo-name" className="block text-xs font-semibold text-slate-700">
                    Full Name <span className="text-red-700">*</span>
                  </label>
                  <Input
                    id="demo-name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="demo-company" className="block text-xs font-semibold text-slate-700">
                    Company Name
                  </label>
                  <Input
                    id="demo-company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div className="space-y-1">
                  <label htmlFor="demo-phone" className="block text-xs font-semibold text-slate-700">
                    Phone / WhatsApp <span className="text-red-700">*</span>
                  </label>
                  <Input
                    id="demo-phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="+880 1XXXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="demo-email" className="block text-xs font-semibold text-slate-700">
                    Work Email
                  </label>
                  <Input
                    id="demo-email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  disabled={status === "submitting"}
                  size="lg"
                  className="w-full gap-2 rounded-lg"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Submitting Request...</span>
                    </>
                  ) : (
                    <span>Request a Demo</span>
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </Modal>
  );
}
