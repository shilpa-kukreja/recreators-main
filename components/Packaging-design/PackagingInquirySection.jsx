"use client";

import React, { useMemo, useState } from "react";
import {
  MessageCircle,
  Check,
  RotateCcw,
  FileText,
  ArrowUpRight,
  Send,
  AlertCircle,
} from "lucide-react";

const WHATSAPP_NUMBER = "919811247795";

const helpOptions = [
  "Packaging",
  "Branding",
  "3D product visuals",
  "Social media",
  "Film",
  "Website or app",
];

const stageOptions = [
  "Starting a new brand",
  "Launching a product",
  "Refreshing my brand",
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

function buildDraftMessage(selectedHelp, selectedStage) {
  const servicesLine =
    selectedHelp.length > 0
      ? `I need help with ${selectedHelp.join(", ")}.`
      : "I'd like to talk about my brand.";
  const stageLine = selectedStage ? ` Stage: ${selectedStage}.` : "";
  return `Hi Recreators, ${servicesLine}${stageLine} Can you send me a quote?`;
}

export default function PackagingInquirySection() {
  const [selectedHelp, setSelectedHelp] = useState([]);
  const [selectedStage, setSelectedStage] = useState("");
  const [customMessage, setCustomMessage] = useState("");
  const [isCustomEdited, setIsCustomEdited] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    timeline: "2–4 weeks",
    notes: "",
  });

  const draftMessage = useMemo(
    () => buildDraftMessage(selectedHelp, selectedStage),
    [selectedHelp, selectedStage]
  );

  const messageValue = isCustomEdited ? customMessage : draftMessage;

  const whatsappUrl = useMemo(() => {
    const encoded = encodeURIComponent(messageValue.trim() || draftMessage);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  }, [messageValue, draftMessage]);

  const toggleHelp = (item) => {
    setIsCustomEdited(false);
    setSubmitted(false);
    setSubmitError("");
    setSelectedHelp((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const selectStage = (stage) => {
    setIsCustomEdited(false);
    setSubmitted(false);
    setSubmitError("");
    setSelectedStage((prev) => (prev === stage ? "" : stage));
  };

  const handleReset = () => {
    setSelectedHelp([]);
    setSelectedStage("");
    setCustomMessage("");
    setIsCustomEdited(false);
    setSubmitted(false);
    setSubmitError("");
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setSending(true);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          contact: formData.contact,
          timeline: formData.timeline,
          services: selectedHelp.join(", ") || "Not specified",
          stage: selectedStage || "Not specified",
          message: formData.notes || messageValue,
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

  return (
    <section
      id="inquiry"
      className="ht-scope !relative !block !border-neutral-200/80 !bg-transparent !py-12 sm:!py-16 !text-neutral-950 !overflow-x-clip"
    >
      <style dangerouslySetInnerHTML={{ __html: sectionStyles }} />

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        <div className="!grid !grid-cols-1 !items-start !gap-12 lg:!grid-cols-12 lg:!gap-14">
          {/* Left Column: Selector Chips */}
          <div className="lg:!col-span-7">
            <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.9rem] !font-light !leading-[1.01] !tracking-[-0.035em] !text-neutral-950">
              Tell us what{" "}
              <span className="wa-text-gradient !tracking-[-0.01em]">
                you need.
              </span>
            </h2>

            <p className="!mt-4 !max-w-xl !text-base sm:!text-lg !leading-relaxed !text-neutral-600">
              Tap what fits and we&apos;ll write the message for you. A real person
              replies within a day.
            </p>

            {/* Group 1: Services */}
            <div className="!mt-9">
              <div className="!mb-3.5 !flex !items-center !justify-between">
                <p className="!text-xs !font-extrabold !uppercase !tracking-[0.16em] !text-neutral-500">
                  I need help with
                </p>
                {(selectedHelp.length > 0 || selectedStage || isCustomEdited) && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="!inline-flex !cursor-pointer !items-center !gap-1 !text-xs !font-semibold !text-neutral-500 !transition hover:!text-neutral-950"
                  >
                    <RotateCcw className="!h-3.5 !w-3.5" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              <div className="!flex !flex-wrap !gap-2.5">
                {helpOptions.map((option) => {
                  const active = selectedHelp.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => toggleHelp(option)}
                      aria-pressed={active}
                      className={`!inline-flex !cursor-pointer !items-center !gap-2 !rounded-full !px-4.5 !py-2.5 !text-sm !font-semibold !transition-all !duration-200 ${
                        active
                          ? "!border !border-[#0A0A0B] !bg-[#0A0A0B] !text-[#C5F021] !shadow-[0_10px_24px_rgba(10,10,11,0.16)]"
                          : "!border !border-neutral-200 !bg-white !text-neutral-800 !shadow-2xs hover:!-translate-y-0.5 hover:!border-neutral-950"
                      }`}
                    >
                      {active && <Check className="!h-3.5 !w-3.5" />}
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Group 2: Current Stage */}
            <div className="!mt-8">
              <p className="!mb-3.5 !text-xs !font-extrabold !uppercase !tracking-[0.16em] !text-neutral-500">
                Where are you now?
              </p>

              <div className="!flex !flex-wrap !gap-2.5">
                {stageOptions.map((stage) => {
                  const active = selectedStage === stage;
                  return (
                    <button
                      key={stage}
                      type="button"
                      onClick={() => selectStage(stage)}
                      aria-pressed={active}
                      className={`!inline-flex !cursor-pointer !items-center !gap-2 !rounded-full !px-4.5 !py-2.5 !text-sm !font-semibold !transition-all !duration-200 ${
                        active
                          ? "!border !border-[#F04423] !bg-[#F04423] !text-white !shadow-[0_10px_24px_rgba(240,68,35,0.24)]"
                          : "!border !border-neutral-200 !bg-white !text-neutral-800 !shadow-2xs hover:!-translate-y-0.5 hover:!border-neutral-950"
                      }`}
                    >
                      <span
                        className={`!h-2 !w-2 !rounded-full ${
                          active ? "!bg-[#C5F021]" : "!bg-neutral-300"
                        }`}
                      />
                      <span>{stage}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Concierge Preview Card / Inline Form */}
          <div className="lg:!col-span-5">
            <div className="!relative !overflow-hidden !rounded-sm !border !border-neutral-200/90 !bg-neutral-50 !p-5 sm:!p-7 !shadow-[0_28px_75px_rgba(10,10,11,0.09)]">
              {!showForm ? (
                <>
                  {/* Editable Message Box */}
                  <div className="!rounded-[1.45rem] !border !border-neutral-200/90 !bg-white !p-4 !shadow-inner">
                    <textarea
                      value={messageValue}
                      onChange={(e) => {
                        setCustomMessage(e.target.value);
                        setIsCustomEdited(true);
                      }}
                      rows={5}
                      aria-label="Draft inquiry message"
                      className="!w-full !resize-none !border-0 !bg-transparent !text-sm sm:!text-[15px] !leading-relaxed !text-neutral-900 focus:!outline-none"
                    />
                  </div>

                  {/* Selected Chips Summary */}
                  <div className="!mt-3.5 !flex !flex-wrap !items-center !gap-1.5 !min-h-[24px]">
                    {selectedHelp.length === 0 && !selectedStage ? (
                      <span className="!text-xs !text-neutral-500">
                        Tip: select pills on the left to tailor your quote.
                      </span>
                    ) : (
                      <>
                        {selectedHelp.map((h) => (
                          <span
                            key={h}
                            className="!rounded-full !bg-[#0A0A0B] !px-2.5 !py-0.5 !text-[11px] !font-semibold !text-white"
                          >
                            {h}
                          </span>
                        ))}
                        {selectedStage && (
                          <span className="!rounded-full !bg-[#E61C6D]/12 !px-2.5 !py-0.5 !text-[11px] !font-bold !text-[#E61C6D]">
                            {selectedStage}
                          </span>
                        )}
                      </>
                    )}
                  </div>

                  {/* Primary & Secondary Actions */}
                  <div className="!mt-5 !flex !flex-col !gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wa-gradient group !inline-flex !w-full !items-center !justify-center !gap-2.5 !rounded-2xl !px-6 !py-4 !text-sm !font-bold !text-white !shadow-[0_14px_34px_rgba(240,68,35,0.3)] !transition-all !duration-200 hover:!-translate-y-0.5 hover:!brightness-110"
                    >
                      <MessageCircle className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!scale-110" />
                      <span>Send on WhatsApp</span>
                      <ArrowUpRight className="!h-4 !w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setShowForm(true);
                        setSubmitted(false);
                        setSubmitError("");
                      }}
                      className="!inline-flex !w-full !cursor-pointer !items-center !justify-center !gap-2 !rounded-2xl !border !border-neutral-300 !bg-white !px-6 !py-3.5 !text-sm !font-bold !text-neutral-900 !transition hover:!border-neutral-950 hover:!bg-neutral-950 hover:!text-white"
                    >
                      <FileText className="!h-4 !w-4" />
                      <span>Use the form instead</span>
                    </button>
                  </div>
                </>
              ) : (
                <form onSubmit={handleFormSubmit} className="!flex !flex-col !gap-3.5">
                  {submitted ? (
                    <div className="!rounded-2xl !border !border-neutral-200 !bg-white !p-6 !text-center">
                      <div className="!mx-auto !mb-3 !flex !h-11 !w-11 !items-center !justify-center !rounded-full !bg-[#C5F021]/30 !text-neutral-950">
                        <Check className="!h-5 !w-5" />
                      </div>
                      <h3 className="!text-lg !font-black !text-neutral-950">
                        Brief received
                      </h3>
                      <p className="!mt-1.5 !text-xs !leading-relaxed !text-neutral-600">
                        Thanks{formData.name ? `, ${formData.name}` : ""}. Our team will
                        reply with a scope and quote within 24 hours.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setShowForm(false);
                        }}
                        className="!mt-5 !cursor-pointer !rounded-xl !bg-[#0A0A0B] !px-4 !py-2.5 !text-xs !font-bold !text-white"
                      >
                        Back to WhatsApp draft
                      </button>
                    </div>
                  ) : (
                    <>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, name: e.target.value }))
                        }
                        className="!w-full !rounded-xl !border !border-neutral-200 !bg-white !px-4 !py-3 !text-sm !text-neutral-900 focus:!border-[#0A0A0B] focus:!outline-none"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Email or phone / WhatsApp"
                        value={formData.contact}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, contact: e.target.value }))
                        }
                        className="!w-full !rounded-xl !border !border-neutral-200 !bg-white !px-4 !py-3 !text-sm !text-neutral-900 focus:!border-[#0A0A0B] focus:!outline-none"
                      />
                      <select
                        value={formData.timeline}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, timeline: e.target.value }))
                        }
                        className="!w-full !rounded-xl !border !border-neutral-200 !bg-white !px-4 !py-3 !text-sm !text-neutral-900 focus:!border-[#0A0A0B] focus:!outline-none"
                      >
                        <option value="Urgent (under 2 weeks)">Urgent (under 2 weeks)</option>
                        <option value="2–4 weeks">2–4 weeks</option>
                        <option value="1–2 months">1–2 months</option>
                        <option value="Flexible">Flexible</option>
                      </select>
                      <textarea
                        rows={3}
                        placeholder="Tell us about your product or goals..."
                        value={formData.notes || messageValue}
                        onChange={(e) =>
                          setFormData((p) => ({ ...p, notes: e.target.value }))
                        }
                        className="!w-full !resize-none !rounded-xl !border !border-neutral-200 !bg-white !px-4 !py-3 !text-sm !text-neutral-900 focus:!border-[#0A0A0B] focus:!outline-none"
                      />

                      {submitError && (
                        <div className="!flex !items-start !gap-2 !rounded-xl !border !border-red-200 !bg-red-50 !px-4 !py-3 !text-xs !font-medium !text-red-700">
                          <AlertCircle className="!mt-0.5 !h-4 !w-4 !shrink-0" />
                          <span>{submitError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={sending}
                        className="wa-gradient !inline-flex !w-full !cursor-pointer !items-center !justify-center !gap-2 !rounded-2xl !px-6 !py-3.5 !text-sm !font-bold !text-white !transition hover:!brightness-110 disabled:!cursor-not-allowed disabled:!opacity-70"
                      >
                        <Send className="!h-4 !w-4" />
                        <span>{sending ? "Sending..." : "Send brief"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setShowForm(false);
                          setSubmitError("");
                        }}
                        className="!cursor-pointer !text-center !text-xs !font-semibold !text-neutral-500 !underline !underline-offset-4 hover:!text-neutral-950"
                      >
                        Back to WhatsApp draft
                      </button>
                    </>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}