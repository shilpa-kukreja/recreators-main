"use client";

import React, { useMemo, useState } from "react";
import {
  MessageCircle,
  Sparkles,
  Check,
  RotateCcw,
  FileText,
  ArrowUpRight,
  Send,
} from "lucide-react";

const WHATSAPP_NUMBER = "910000000000";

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
  const [copied, setCopied] = useState(false);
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
    setSelectedHelp((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const selectStage = (stage) => {
    setIsCustomEdited(false);
    setSubmitted(false);
    setSelectedStage((prev) => (prev === stage ? "" : stage));
  };

  const handleReset = () => {
    setSelectedHelp([]);
    setSelectedStage("");
    setCustomMessage("");
    setIsCustomEdited(false);
    setSubmitted(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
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

    const data = await response.json();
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
      className="!relative !block !border-t !border-neutral-200/80 !bg-white !py-12 sm:!py-16 !text-neutral-950 !overflow-x-clip"
    >
      {/* Clean White Studio Grid & Subtle Ambient Glows */}
      {/* <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !inset-0 !bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] !bg-[length:28px_28px] !opacity-40"
      />
      <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !-left-32 !top-24 !h-[420px] !w-[420px] !rounded-full !bg-[#E61C6D]/8 !blur-3xl"
      />
      <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !-right-32 !bottom-20 !h-[420px] !w-[420px] !rounded-full !bg-[#C5F021]/14 !blur-3xl"
      /> */}

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        <div className="!grid !grid-cols-1 !items-start !gap-12 lg:!grid-cols-12 lg:!gap-14">
          {/* Left Column: Selector Chips */}
          <div className="lg:!col-span-7">
            {/* <div className="!mb-4 !inline-flex !items-center !gap-2 !rounded-full !border !border-neutral-200 !bg-white !px-3.5 !py-1.5 !text-xs !font-bold !text-neutral-800 !shadow-2xs">
              <Sparkles className="!h-3.5 !w-3.5 !text-[#E61C6D]" />
              <span>Instant Brief Builder</span>
            </div> */}

            <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.9rem] !font-black !leading-[1.01] !tracking-[-0.035em] !text-neutral-950">
              Tell us what{" "}
              <span className="!font-serif !font-medium !italic !tracking-[-0.01em] !text-[#F04423]">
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
            <div className="!relative !overflow-hidden !rounded-[2.25rem] !border !border-neutral-200/90 !bg-neutral-50 !p-5 sm:!p-7 !shadow-[0_28px_75px_rgba(10,10,11,0.09)]">
              {/* Top Status Bar */}
              <div className="!mb-4 !flex !items-center !justify-between !gap-2">
                {/* <div className="!flex !items-center !gap-2">
                  <span className="!h-2.5 !w-2.5 !rounded-full !bg-[#C5F021] !ring-4 !ring-[#C5F021]/25" />
                  <span className="!text-xs !font-extrabold !uppercase !tracking-[0.14em] !text-neutral-800">
                    {showForm ? "Direct Studio Form" : "Live WhatsApp Draft"}
                  </span>
                </div> */}

                {/* {!showForm && (
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="!cursor-pointer !rounded-full !border !border-neutral-200 !bg-white !px-3 !py-1 !text-[11px] !font-bold !text-neutral-700 !transition hover:!border-neutral-950 hover:!text-neutral-950"
                  >
                    {copied ? "Copied" : "Copy text"}
                  </button>
                )} */}
              </div>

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
                      className="group !inline-flex !w-full !items-center !justify-center !gap-2.5 !rounded-2xl !bg-[#F04423] !px-6 !py-4 !text-sm !font-bold !text-white !shadow-[0_14px_34px_rgba(240,68,35,0.3)] !transition-all !duration-200 hover:!-translate-y-0.5 hover:!bg-[#d93819]"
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

                      <button
                        type="submit"
                        className="!inline-flex !w-full !cursor-pointer !items-center !justify-center !gap-2 !rounded-2xl !bg-[#F04423] !px-6 !py-3.5 !text-sm !font-bold !text-white !transition hover:!bg-[#d93819]"
                      >
                        <Send className="!h-4 !w-4" />
                        <span>Send brief</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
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