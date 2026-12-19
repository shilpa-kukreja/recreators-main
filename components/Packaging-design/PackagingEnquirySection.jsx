"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  MessageCircle,
  Phone,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Send,
  Sparkles,
  RotateCcw,
} from "lucide-react";

const PHONE_DISPLAY = "+91 73409 06729";
const PHONE_TEL = "tel:+917340906729";
const WHATSAPP_NUMBER = "917340906729";
const EMAIL_ADDRESS = "info@desigyn.com";

const serviceOptions = [
  "Packaging & dielines",
  "Brand identity",
  "3D product visuals",
  "Social & reels",
  "Brand film",
  "Website or app",
];

function buildWhatsAppUrl(values) {
  const parts = [
    "Hi Desigyn, I'd like to share a quick project brief.",
    values.name ? `Name: ${values.name}` : "",
    values.business ? `Brand: ${values.business}` : "",
    values.need ? `Scope: ${values.need}` : "",
    values.notes ? `Notes: ${values.notes}` : "",
  ].filter(Boolean);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(parts.join("\n"))}`;
}

export default function PackagingEnquirySection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    business: "",
    need: "",
    notes: "",
  });
  const [copiedKey, setCopiedKey] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const filledCount = useMemo(() => {
    return [form.name, form.phone, form.business, form.need].filter(
      (v) => v.trim().length > 0
    ).length;
  }, [form]);

  const completionPct = Math.round((filledCount / 4) * 100);

  const copyValue = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(""), 1600);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      name: "",
      phone: "",
      business: "",
      need: "",
      notes: "",
    });
    setSubmitted(false);
  };

  return (
    <section
      id="enquiry"
      className="!relative !block !border-t !border-neutral-200/90 !bg-white !py-12 sm:!py-16 !text-[#0A0A0B] !overflow-x-clip"
    >
      {/* Subtle White Studio Grid & Soft Brand Halos */}
      {/* <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !inset-0 !bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] !bg-[length:28px_28px] !opacity-40"
      />
      <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !-left-36 !top-20 !h-[420px] !w-[420px] !rounded-full !bg-[#F04423]/8 !blur-3xl"
      />
      <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !-right-36 !bottom-16 !h-[420px] !w-[420px] !rounded-full !bg-[#C5F021]/14 !blur-3xl"
      /> */}

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        <div className="!grid !grid-cols-1 !items-start !gap-12 lg:!grid-cols-12 lg:!gap-14">
          {/* Left Sticky Concierge Column */}
          <div className="lg:!col-span-5 lg:!sticky lg:!top-24">
            {/* <div className="!mb-4 !inline-flex !items-center !gap-2 !rounded-full !border !border-neutral-200 !bg-white !px-3.5 !py-1.5 !text-xs !font-bold !text-neutral-800 !shadow-2xs">
              <Sparkles className="!h-3.5 !w-3.5 !text-[#E61C6D]" />
              <span>Project Concierge · Clear Quote</span>
            </div> */}

            <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.9rem] !font-black !leading-[1.01] !tracking-[-0.035em] !text-[#0A0A0B]">
              Tell us about your{" "}
              <span className="!mt-1 !block !font-serif !font-medium !italic !tracking-[-0.015em] !text-[#F04423]">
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
                className="group !inline-flex !items-center !gap-3 !rounded-2xl !bg-[#F04423] !px-6 !py-4 !text-sm !font-bold !text-white !shadow-[0_14px_34px_rgba(240,68,35,0.28)] !transition-all !duration-200 hover:!-translate-y-0.5 hover:!bg-[#d93819]"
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
            <div className="!relative !overflow-hidden !rounded-[2.25rem] !border !border-neutral-200/90 !bg-neutral-50/75 !p-6 sm:!p-9 !shadow-[0_28px_80px_rgba(10,10,11,0.09)]">
              {/* Top Completion Meter */}
              {/* <div className="!mb-6 !flex !items-center !justify-between !gap-4">
                <div className="!flex !items-center !gap-2">
                  <span className="!h-2.5 !w-2.5 !rounded-full !bg-[#C5F021] !ring-4 !ring-[#C5F021]/25" />
                  <span className="!text-[11px] !font-extrabold !uppercase !tracking-[0.18em] !text-neutral-700">
                    Brief Readiness · {completionPct}%
                  </span>
                </div>

                {filledCount > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="!inline-flex !cursor-pointer !items-center !gap-1 !text-xs !font-semibold !text-neutral-500 !transition hover:!text-[#0A0A0B]"
                  >
                    <RotateCcw className="!h-3.5 !w-3.5" />
                    <span>Clear</span>
                  </button>
                )}
              </div> */}

              {/* <div className="!mb-7 !h-1.5 !w-full !overflow-hidden !rounded-full !bg-neutral-200">
                <div
                  style={{ width: `${Math.max(12, completionPct)}%` }}
                  className="!h-full !rounded-full !bg-gradient-to-r !from-[#F04423] !via-[#E61C6D] !to-[#C5F021] !transition-[width] !duration-300"
                />
              </div> */}

              {submitted ? (
                <div className="!rounded-[1.75rem] !border !border-neutral-200 !bg-white !p-8 !text-center !shadow-xs">
                  <div className="!mx-auto !mb-4 !flex !h-14 !w-14 !items-center !justify-center !rounded-full !bg-[#0A0A0B] !text-[#C5F021]">
                    <Check className="!h-6 !w-6" />
                  </div>
                  <h3 className="!text-2xl !font-black !tracking-tight !text-[#0A0A0B]">
                    Enquiry ready for review
                  </h3>
                  <p className="!mx-auto !mt-2 !max-w-md !text-sm !leading-relaxed !text-neutral-600">
                    Thanks{form.name ? `, ${form.name}` : ""}. We&apos;ve logged your
                    brief for{" "}
                    <strong className="!text-[#0A0A0B]">
                      {form.business || "your brand"}
                    </strong>{" "}
                    and can also jump straight into WhatsApp for a faster reply.
                  </p>

                  <div className="!mt-7 !flex !flex-wrap !items-center !justify-center !gap-3">
                    <a
                      href={buildWhatsAppUrl(form)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="!inline-flex !items-center !gap-2 !rounded-xl !bg-[#F04423] !px-5 !py-3 !text-sm !font-bold !text-white !transition hover:!bg-[#d93819]"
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
                      placeholder="Suncomb / Rajwada / Your brand"
                      className="!w-full !rounded-xl !border !border-neutral-200 !bg-white !px-4 !py-3.5 !text-sm !text-[#0A0A0B] !placeholder:text-neutral-400 !transition focus:!border-[#0A0A0B] focus:!outline-none focus:!ring-2 focus:!ring-[#0A0A0B]/10"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-need"
                      className="!mb-2 !block !text-xs !font-bold !text-neutral-800"
                    >
                      What do you need?
                    </label>
                    <select
                      id="enquiry-need"
                      required
                      value={form.need}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, need: e.target.value }))
                      }
                      className="!w-full !cursor-pointer !rounded-xl !border !border-neutral-200 !bg-white !px-4 !py-3.5 !text-sm !font-medium !text-[#0A0A0B] !transition focus:!border-[#0A0A0B] focus:!outline-none focus:!ring-2 focus:!ring-[#0A0A0B]/10"
                    >
                      <option value="">Choose one</option>
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>

                    {/* Quick Scope Pills */}
                    <div className="!mt-2.5 !flex !flex-wrap !gap-1.5">
                      {serviceOptions.map((opt) => {
                        const active = form.need === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setForm((p) => ({
                                ...p,
                                need: p.need === opt ? "" : opt,
                              }))
                            }
                            className={`!cursor-pointer !rounded-full !px-3 !py-1 !text-[11px] !font-semibold !transition ${
                              active
                                ? "!bg-[#0A0A0B] !text-[#C5F021]"
                                : "!border !border-neutral-200 !bg-white !text-neutral-600 hover:!border-[#0A0A0B] hover:!text-[#0A0A0B]"
                            }`}
                          >
                            {opt}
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

                  <button
                    type="submit"
                    className="group !inline-flex !w-full !cursor-pointer !items-center !justify-center !gap-2.5 !rounded-2xl !bg-[#F04423] !px-6 !py-4 !text-sm sm:!text-base !font-bold !text-white !shadow-[0_14px_34px_rgba(240,68,35,0.28)] !transition-all !duration-200 hover:!-translate-y-0.5 hover:!bg-[#d93819]"
                  >
                    <Send className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!translate-x-0.5 group-hover:!-translate-y-0.5" />
                    <span>Send enquiry</span>
                  </button>

                  <p className="!text-center !text-xs !text-neutral-500">
                    We only use your details to reply to you.{" "}
                    <Link
                      href="/privacy-policy"
                      className="!font-semibold !text-neutral-800 !underline !underline-offset-4 hover:!text-[#F04423]"
                    >
                      Privacy policy
                    </Link>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}