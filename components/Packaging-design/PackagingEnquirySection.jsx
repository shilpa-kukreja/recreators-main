"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MessageCircle,
  Phone,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Send,
  AlertCircle,
} from "lucide-react";

const PHONE_DISPLAY = "+919811247795";
const PHONE_TEL = "tel:+919811247795";
const WHATSAPP_NUMBER = "919811247795";
const EMAIL_ADDRESS = "reachus@recreatorsdesign.com";

const serviceOptions = [
  "Logo",
  "Packaging design",
  "Website development",
  "Social media promotions",
  "Ads",
];

// Inline CSS — Helvetica-Thin everywhere, all weights forced to 400 (regular)
const sectionStyles = `
  .ht-scope,
  .ht-scope * {
    font-family: "Helvetica-Thin", "Helvetica Neue", Helvetica, Arial, sans-serif !important;
  }

  .ht-scope,
  .ht-scope *,
  .ht-scope .font-thin,
  .ht-scope .font-extralight,
  .ht-scope .font-light,
  .ht-scope .font-normal,
  .ht-scope .font-medium,
  .ht-scope .font-semibold,
  .ht-scope .font-bold,
  .ht-scope .font-extrabold,
  .ht-scope .font-black,
  .ht-scope .font-serif,
  .ht-scope strong,
  .ht-scope b,
  .ht-scope h1,
  .ht-scope h2,
  .ht-scope h3,
  .ht-scope h4,
  .ht-scope h5,
  .ht-scope h6,
  .ht-scope th {
    font-weight: 400 !important;
  }

  .wa-gradient {
    background-image: linear-gradient(90deg, #FF9A2E 0%, #F04423 48%, #E61C6D 100%);
  }
  .wa-text-gradient {
    background-image: linear-gradient(90deg, #FF9A2E 0%, #F04423 48%, #E61C6D 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    color: transparent;
  }
`;

function buildWhatsAppUrl(values) {
  const scopeText =
    Array.isArray(values.need) && values.need.length > 0
      ? values.need.join(", ")
      : "";

  const parts = [
    "Hi Recreators, I'd like to share a quick project brief.",
    values.name ? `Name: ${values.name}` : "",
    values.business ? `Brand: ${values.business}` : "",
    scopeText ? `Scope: ${scopeText}` : "",
    values.notes ? `Notes: ${values.notes}` : "",
  ].filter(Boolean);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(parts.join("\n"))}`;
}

export default function PackagingEnquirySection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    business: "",
    need: [],
    notes: "",
  });
  const [copiedKey, setCopiedKey] = useState("");
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (opt) => {
    setSubmitError("");
    setForm((p) => ({
      ...p,
      need: p.need.includes(opt)
        ? p.need.filter((item) => item !== opt)
        : [...p.need, opt],
    }));
  };

  const copyValue = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(""), 1600);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    if (form.need.length === 0) {
      setSubmitError("Please select at least one service you need.");
      return;
    }

    setSending(true);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          contact: form.phone,
          timeline: "Not specified",
          services: form.need.join(", ") || "Not specified",
          stage: form.business ? `Business: ${form.business}` : "Not specified",
          message: form.notes || `Business: ${form.business || "N/A"}`,
        }),
      });

      const rawText = await response.text();
      let data = {};
      try {
        data = JSON.parse(rawText);
      } catch {
        throw new Error(
          `API returned HTML (${response.status}) instead of JSON. Check app/api/inquiry/route.js.`
        );
      }

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Could not send email right now.");
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err?.message || "Failed to send email. Please try WhatsApp instead."
      );
    } finally {
      setSending(false);
    }
  };

  const handleReset = () => {
    setForm({
      name: "",
      phone: "",
      business: "",
      need: [],
      notes: "",
    });
    setSubmitError("");
    setSubmitted(false);
  };

  return (      
    <section
      id="enquiry"
      className="ht-scope !relative !block !border-neutral-200/90 !bg-transparent !py-5 sm:!py-16 !text-[#0A0A0B] !overflow-x-clip"
    >
      <style dangerouslySetInnerHTML={{ __html: sectionStyles }} />

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        <div className="!grid !grid-cols-1 !items-start !gap-12 lg:!grid-cols-12 lg:!gap-14">
          {/* Left Sticky Concierge Column */}
          <div className="lg:!col-span-5 lg:!sticky lg:!top-24">
            <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.9rem] !font-light !leading-[1.01] !tracking-[-0.035em] !text-[#0A0A0B]">
              Tell us about your{" "}
              <span className="wa-text-gradient !mt-1 !block !tracking-[-0.015em]">
                project.
              </span>
            </h2>

            <p className="!mt-5 !max-w-md !text-base sm:!text-lg !leading-relaxed !text-neutral-600">
              Two minutes now, a clear quote within a day.
            </p>

            {/* Primary WhatsApp Action */}
            <div className="!mt-8">
              <a
                href={buildWhatsAppUrl(form)}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-gradient group !inline-flex !items-center !gap-3 !rounded-2xl !px-6 !py-4 !text-sm !font-bold !text-white !shadow-[0_14px_34px_rgba(240,68,35,0.28)] !transition-all !duration-200 hover:!-translate-y-0.5 hover:!brightness-110"
              >
                <MessageCircle className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!scale-110" />
                <span>Message us on WhatsApp</span>
                <ArrowUpRight className="!h-4 !w-4" />
              </a>
            </div>

            {/* Direct Phone & Email Rows with Copy */}
            <div className="!mt-8 !max-w-sm !divide-y !divide-neutral-200 !rounded-2xl !border !border-neutral-200/90 !bg-neutral-50/80 !px-4">
              <div className="!flex !items-center !justify-between !gap-3 !py-3.5">
                <a
                  href={PHONE_TEL}
                  className="!inline-flex !items-center !gap-2.5 !text-sm !text-neutral-600 !transition hover:!text-[#0A0A0B]"
                >
                  <Phone className="!h-4 !w-4 !text-[#F04423]" />
                  <span>
                    or call{" "}
                    <strong className="!font-extrabold !text-[#0A0A0B]">
                      {PHONE_DISPLAY}
                    </strong>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("phone", PHONE_DISPLAY)}
                  aria-label="Copy phone number"
                  className="!inline-flex !h-8 !w-8 !cursor-pointer !items-center !justify-center !rounded-lg !border !border-neutral-200 !bg-white !text-neutral-700 !transition hover:!border-[#0A0A0B] hover:!text-[#0A0A0B]"
                >
                  {copiedKey === "phone" ? (
                    <Check className="!h-3.5 !w-3.5 !text-emerald-600" />
                  ) : (
                    <Copy className="!h-3.5 !w-3.5" />
                  )}
                </button>
              </div>

              <div className="!flex !items-center !justify-between !gap-3 !py-3.5">
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="!inline-flex !items-center !gap-2.5 !text-sm !text-neutral-600 !transition hover:!text-[#0A0A0B]"
                >
                  <Mail className="!h-4 !w-4 !text-[#E61C6D]" />
                  <span>
                    or email{" "}
                    <strong className="!font-extrabold !text-[#0A0A0B]">
                      {EMAIL_ADDRESS}
                    </strong>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue("email", EMAIL_ADDRESS)}
                  aria-label="Copy email address"
                  className="!inline-flex !h-8 !w-8 !cursor-pointer !items-center !justify-center !rounded-lg !border !border-neutral-200 !bg-white !text-neutral-700 !transition hover:!border-[#0A0A0B] hover:!text-[#0A0A0B]"
                >
                  {copiedKey === "email" ? (
                    <Check className="!h-3.5 !w-3.5 !text-emerald-600" />
                  ) : (
                    <Copy className="!h-3.5 !w-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Architectural Enquiry Card */}
          <div className="lg:!col-span-7">
            <div className="!relative !overflow-hidden !rounded-sm !border !border-neutral-200/90 !bg-neutral-50/75 !p-6 sm:!p-9 !shadow-[0_28px_80px_rgba(10,10,11,0.09)]">
              {submitted ? (
                <div className="!rounded-[1.75rem] !border !border-neutral-200 !bg-white !p-8 !text-center !shadow-xs">
                  <div className="!mx-auto !mb-4 !flex !h-14 !w-14 !items-center !justify-center !rounded-full !bg-[#0A0A0B] wa-text-gradient">
                    <Check className="!h-6 !w-6" />
                  </div>
                  <h3 className="!text-2xl !font-black !tracking-tight !text-[#0A0A0B]">
                    Enquiry sent
                  </h3>
                  <p className="!mx-auto !mt-2 !max-w-md !text-sm !leading-relaxed !text-neutral-600">
                    Thanks{form.name ? `, ${form.name}` : ""}. We&apos;ve received your
                    brief for{" "}
                    <strong className="!text-[#0A0A0B]">
                      {form.business || "your brand"}
                    </strong>{" "}
                    and will reply within a day.
                  </p>

                  <div className="!mt-7 !flex !flex-wrap !items-center !justify-center !gap-3">
                    <a
                      href={buildWhatsAppUrl(form)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wa-gradient !inline-flex !items-center !gap-2 !rounded-xl !px-5 !py-3 !text-sm !font-bold !text-white !transition hover:!brightness-110"
                    >
                      <MessageCircle className="!h-4 !w-4" />
                      <span>Open on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="!cursor-pointer !rounded-xl !border !border-neutral-300 !bg-white !px-5 !py-3 !text-sm !font-bold !text-[#0A0A0B] !transition hover:!border-[#0A0A0B]"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="!flex !flex-col !gap-5">
                  <div className="!grid !grid-cols-1 sm:!grid-cols-2 !gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="!mb-2 !block !text-xs !font-bold !text-neutral-800"
                      >
                        Your name
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, name: e.target.value }))
                        }
                        placeholder="Aarav Mehta"
                        className="!w-full !rounded-xl !border !border-neutral-200 !bg-white !px-4 !py-3.5 !text-sm !text-[#0A0A0B] !placeholder:text-neutral-400 !transition focus:!border-[#0A0A0B] focus:!outline-none focus:!ring-2 focus:!ring-[#0A0A0B]/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="!mb-2 !block !text-xs !font-bold !text-neutral-800"
                      >
                        WhatsApp or phone
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, phone: e.target.value }))
                        }
                        placeholder="+91 98XXX XXXXX"
                        className="!w-full !rounded-xl !border !border-neutral-200 !bg-white !px-4 !py-3.5 !text-sm !text-[#0A0A0B] !placeholder:text-neutral-400 !transition focus:!border-[#0A0A0B] focus:!outline-none focus:!ring-2 focus:!ring-[#0A0A0B]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-business"
                      className="!mb-2 !block !text-xs !font-bold !text-neutral-800"
                    >
                      Business name
                    </label>
                    <input
                      id="enquiry-business"
                      type="text"
                      value={form.business}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, business: e.target.value }))
                      }
                      placeholder="Your brand"
                      className="!w-full !rounded-xl !border !border-neutral-200 !bg-white !px-4 !py-3.5 !text-sm !text-[#0A0A0B] !placeholder:text-neutral-400 !transition focus:!border-[#0A0A0B] focus:!outline-none focus:!ring-2 focus:!ring-[#0A0A0B]/10"
                    />
                  </div>

                  <div>
                    <div className="!mb-2.5 !flex !items-center !justify-between">
                      <span className="!text-xs !font-bold !text-neutral-800">
                        What do you need?{" "}
                        <span className="!font-normal !text-neutral-400">
                          (select one or more)
                        </span>
                      </span>
                      {form.need.length > 0 && (
                        <span className="!text-[11px] !font-semibold !text-neutral-500">
                          {form.need.length} selected
                        </span>
                      )}
                    </div>

                    {/* Multi-Select Service Pills */}
                    <div className="!flex !flex-wrap !gap-2">
                      {serviceOptions.map((opt) => {
                        const active = form.need.includes(opt);
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => toggleService(opt)}
                            aria-pressed={active}
                            className={`!inline-flex !cursor-pointer !items-center !gap-1.5 !rounded-full !px-4 !py-2.5 !text-xs sm:!text-sm !font-semibold !transition-all !duration-200 ${
                              active
                                ? "!border !border-[#0A0A0B] !bg-[#0A0A0B] !text-white !shadow-[0_8px_20px_rgba(10,10,11,0.14)]"
                                : "!border !border-neutral-200 !bg-white !text-neutral-700 hover:!-translate-y-0.5 hover:!border-[#0A0A0B] hover:!text-[#0A0A0B]"
                            }`}
                          >
                            {active && <Check className="!h-3.5 !w-3.5" />}
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-notes"
                      className="!mb-2 !block !text-xs !font-bold !text-neutral-800"
                    >
                      Anything else?{" "}
                      <span className="!font-normal !text-neutral-400">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="enquiry-notes"
                      rows={4}
                      value={form.notes}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, notes: e.target.value }))
                      }
                      placeholder="Your business, what you need, a deadline..."
                      className="!w-full !resize-none !rounded-xl !border !border-neutral-200 !bg-white !px-4 !py-3.5 !text-sm !text-[#0A0A0B] !placeholder:text-neutral-400 !transition focus:!border-[#0A0A0B] focus:!outline-none focus:!ring-2 focus:!ring-[#0A0A0B]/10"
                    />
                  </div>

                  {submitError && (
                    <div className="!flex !items-start !gap-2 !rounded-xl !border !border-red-200 !bg-red-50 !px-4 !py-3 !text-xs !font-medium !text-red-700">
                      <AlertCircle className="!mt-0.5 !h-4 !w-4 !shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="wa-gradient group !inline-flex !w-full !cursor-pointer !items-center !justify-center !gap-2.5 !rounded-2xl !px-6 !py-4 !text-sm sm:!text-base !font-bold !text-white !shadow-[0_14px_34px_rgba(240,68,35,0.28)] !transition-all !duration-200 hover:!-translate-y-0.5 hover:!brightness-110 disabled:!cursor-not-allowed disabled:!opacity-70"
                  >
                    <Send className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!translate-x-0.5 group-hover:!-translate-y-0.5" />
                    <span>{sending ? "Sending..." : "Send enquiry"}</span>
                  </button>

                  {/* <p className="!text-center !text-xs !text-neutral-500">
                    We only use your details to reply to you.{" "}
                    <Link
                      href="/privacy-policy"
                      className="!font-semibold !text-neutral-800 !underline !underline-offset-4 hover:!text-[#F04423]"
                    >
                      Privacy policy
                    </Link>
                  </p> */}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}