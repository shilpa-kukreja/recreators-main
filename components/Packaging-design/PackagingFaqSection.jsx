"use client";

import React, { useMemo, useState } from "react";
import {
  Plus,
  MessageCircle,
  ArrowUpRight,
  Search,
  X,
} from "lucide-react";

const WHATSAPP_NUMBER = "910000000000";

const faqCategories = [
  { id: "all", label: "All" },
  { id: "scope", label: "Scope & pricing" },
  { id: "process", label: "3D & process" },
];

const faqItems = [
  {
    id: "one-thing",
    category: "scope",
    question: "Can I hire you for just one thing?",
    answer:
      "Yes. Many clients start with a single SKU packaging refresh, a 3D product render pack, or a launch film before expanding into a full brand system.",
    meta: "Single-SKU or full system",
  },
  {
    id: "cost",
    category: "scope",
    question: "How much does it cost?",
    answer:
      "Pricing depends on SKU count, structural complexity, and whether you need 3D motion or social reels. After a quick chat, we send a clear, itemized quote with no surprise retainers.",
    meta: "Fixed quote before kickoff",
  },
  {
    id: "timeline",
    category: "process",
    question: "How long does it take?",
    answer:
      "A focused packaging concept or 3D visual set usually takes 1–2 weeks. Full identity systems, multi-SKU lines, and brand films typically run 3–6 weeks with clear review milestones.",
    meta: "1–6 weeks depending on scope",
  },
  {
    id: "3d-requirements",
    category: "process",
    question: "What do you need to make my product in 3D?",
    answer:
      "CAD files or dielines are ideal, but rough phone photos, dimensions, reference bottles or jars, and your label copy are enough for us to model the form and light it in 3D.",
    meta: "No physical sample required",
  },
  {
    id: "existing-logo",
    category: "scope",
    question: "I already have a logo. Can you work with it?",
    answer:
      "Absolutely. We can build packaging, 3D renders, and campaigns around your existing mark—or quietly refine spacing, contrast, and hierarchy so it holds up on shelf.",
    meta: "Keep or refine your mark",
  },
  {
    id: "studio-concepts",
    category: "process",
    question: "What are the studio concepts?",
    answer:
      "They are realistic, art-directed directions—like Suncomb honey or Mossdew serum—showing how typography, materials, and lighting shift perceived value in the real world.",
    meta: "Real-world shelf validation",
  },
  {
    id: "location-meetings",
    category: "scope",
    question: "Where are you? Do we need to meet?",
    answer:
      "No in-person meeting is required. Most clients collaborate smoothly over WhatsApp, shared review links, and quick calls, though local print or sample reviews can be coordinated when needed.",
    meta: "Remote-first · fast feedback",
  },
];

function buildWhatsAppUrl(questionText = "") {
  const base = questionText
    ? `Hi Recreators, I have a question about "${questionText}".`
    : "Hi Recreators, I have a question about packaging and branding.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(base)}`;
}

export default function PackagingFaqSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openId, setOpenId] = useState("one-thing");

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return faqItems.filter((item) => {
      const matchesCat =
        activeCategory === "all" || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="!relative !block !border-t !border-neutral-200/90 !bg-white !py-12 sm:!py-16 !text-[#0A0A0B]"
    >
      <div className="!mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        <div className="!grid !grid-cols-1 !items-start !gap-14 lg:!grid-cols-12 lg:!gap-16">
          {/* Left Sticky Editorial Column */}
          <div className="lg:!col-span-5 lg:!sticky lg:!top-24">
            {/* <p className="!mb-4 !flex !items-center !gap-2.5 !text-[11px] !font-extrabold !uppercase !tracking-[0.22em] !text-neutral-500">
              <span className="!h-2 !w-2 !rounded-full !bg-[#E61C6D]" />
              <span>Frequently Asked</span>
            </p> */}

            <h2 className="!text-5xl sm:!text-6xl lg:!text-[4.25rem] !font-black !leading-[0.96] !tracking-[-0.04em] !text-[#0A0A0B]">
              Good to{" "}
              <span className="!block !font-serif !font-medium !italic !tracking-[-0.015em] !text-[#F04423]">
                know.
              </span>
            </h2>

            <p className="!mt-6 !max-w-sm !text-base sm:!text-[17px] !leading-relaxed !text-neutral-600">
              Straight answers on pricing, timelines, 3D renders, and how we
              work together before you commit to anything.
            </p>

            {/* Minimal Obsidian Concierge Card */}
            <div className="!mt-10 !max-w-sm !overflow-hidden !rounded-[1.75rem] !bg-[#0A0A0B] !p-6 !text-white !shadow-[0_24px_60px_rgba(10,10,11,0.16)]">
              <div className="!flex !items-center !justify-between !gap-3">
                <div className="!flex !items-center !gap-2">
                  <span className="!h-2 !w-2 !rounded-full !bg-[#C5F021]" />
                  <span className="!text-[11px] !font-bold !uppercase !tracking-[0.16em] !text-neutral-300">
                    Replies within 24 hrs
                  </span>
                </div>
                <span className="!font-mono !text-[11px] !text-neutral-500">
                  IST
                </span>
              </div>

              <p className="!mt-4 !text-sm !leading-relaxed !text-neutral-300">
                Have a specific SKU, print spec, or launch deadline? Send us a
                quick note and a real designer will reply.
              </p>

              <div className="!mt-5 !flex !items-center !gap-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group !inline-flex !flex-1 !items-center !justify-center !gap-2 !rounded-xl !bg-[#F04423] !px-4 !py-3 !text-xs !font-bold !text-white !transition-all !duration-200 hover:!bg-[#d93819]"
                >
                  <MessageCircle className="!h-4 !w-4" />
                  <span>Ask on WhatsApp</span>
                </a>
                <a
                  href="#inquiry"
                  aria-label="Go to brief builder"
                  className="!inline-flex !h-[42px] !w-[42px] !shrink-0 !items-center !justify-center !rounded-xl !border !border-white/15 !bg-white/5 !text-white !transition hover:!border-[#C5F021] hover:!bg-[#C5F021] hover:!text-[#0A0A0B]"
                >
                  <ArrowUpRight className="!h-4 !w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Architectural Accordion Column */}
          <div className="lg:!col-span-7">
            {/* Clean Filter + Search Bar */}
            <div className="!mb-8 !flex !flex-col !gap-4 !border-b !border-neutral-200 !pb-6 sm:!flex-row sm:!items-center sm:!justify-between">
              {/* <div className="!flex !flex-wrap !items-center !gap-1.5">
                {faqCategories.map((cat) => {
                  const active = cat.id === activeCategory;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`!cursor-pointer !rounded-full !px-4 !py-2 !text-xs !font-bold !transition-all !duration-200 ${
                        active
                          ? "!bg-[#0A0A0B] !text-white"
                          : "!bg-neutral-100 !text-neutral-600 hover:!bg-neutral-200/80 hover:!text-[#0A0A0B]"
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div> */}

              {/* <div className="!relative !w-full sm:!w-56">
                <Search className="!pointer-events-none !absolute !left-3.5 !top-1/2 !h-3.5 !w-3.5 !-translate-y-1/2 !text-neutral-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions..."
                  aria-label="Search frequently asked questions"
                  className="!w-full !rounded-full !border !border-neutral-200 !bg-neutral-50 !py-2 !pl-9 !pr-8 !text-xs !font-medium !text-[#0A0A0B] !placeholder:text-neutral-400 !transition focus:!border-[#0A0A0B] focus:!bg-white focus:!outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="!absolute !right-2.5 !top-1/2 !-translate-y-1/2 !cursor-pointer !rounded-full !p-0.5 !text-neutral-400 hover:!text-[#0A0A0B]"
                  >
                    <X className="!h-3.5 !w-3.5" />
                  </button>
                )}
              </div> */}
            </div>

            {/* Hairline Accordion List */}
            {visibleItems.length === 0 ? (
              <div className="!rounded-2xl !border !border-dashed !border-neutral-300 !py-14 !text-center">
                <p className="!text-sm !font-bold !text-[#0A0A0B]">
                  No matching questions
                </p>
                <p className="!mt-1 !text-xs !text-neutral-500">
                  Try clearing your search or ask us directly on WhatsApp.
                </p>
              </div>
            ) : (
              <div className="!divide-y !divide-neutral-200 !border-b !border-neutral-200">
                {visibleItems.map((item, idx) => {
                  const isOpen = openId === item.id;
                  const num = String(idx + 1).padStart(2, "0");

                  return (
                    <div
                      key={item.id}
                      className={`!group !relative !transition-colors !duration-300 ${
                        isOpen ? "!bg-neutral-50/90" : "hover:!bg-neutral-50/50"
                      }`}
                    >
                      {/* Animated Left Brand Accent Bar */}
                      <span
                        aria-hidden="true"
                        className={`!pointer-events-none !absolute !left-0 !top-0 !bottom-0 !w-[3px] !transition-all !duration-300 ${
                          isOpen
                            ? "!bg-[#F04423] !opacity-100"
                            : "!bg-neutral-900 !opacity-0 group-hover:!opacity-15"
                        }`}
                      />

                      <button
                        type="button"
                        onClick={() => handleToggle(item.id)}
                        aria-expanded={isOpen}
                        className="!flex !w-full !cursor-pointer !items-center !justify-between !gap-6 !py-6 !pl-5 !pr-2 sm:!py-7 sm:!pl-7 sm:!pr-4 !text-left"
                      >
                        <div className="!flex !items-baseline !gap-5 sm:!gap-7">
                          {/* <span
                            className={`!shrink-0 !font-mono !text-xs !font-bold !tabular-nums !transition-colors !duration-200 ${
                              isOpen ? "!text-[#F04423]" : "!text-neutral-400"
                            }`}
                          >
                            {num}
                          </span> */}
                          <span
                            className={`!text-lg sm:!text-[1.3rem] !font-bold !tracking-[-0.02em] !transition-colors !duration-200 ${
                              isOpen
                                ? "!text-[#0A0A0B]"
                                : "!text-neutral-800 group-hover:!text-[#0A0A0B]"
                            }`}
                          >
                            {item.question}
                          </span>
                        </div>

                        <span
                          className={`!flex !h-10 !w-10 !shrink-0 !items-center !justify-center !rounded-full !border !transition-all !duration-300 ${
                            isOpen
                              ? "!rotate-45 !border-[#0A0A0B] !bg-[#0A0A0B] !text-[#C5F021]"
                              : "!border-neutral-200 !bg-white !text-[#0A0A0B] group-hover:!border-[#0A0A0B]"
                          }`}
                        >
                          <Plus className="!h-4 !w-4 !stroke-[2.25]" />
                        </span>
                      </button>

                      {/* Smooth Height Collapse */}
                      <div
                        className={`!grid !transition-[grid-template-rows,opacity] !duration-300 !ease-out ${
                          isOpen
                            ? "!grid-rows-[1fr] !opacity-100"
                            : "!grid-rows-[0fr] !opacity-0"
                        }`}
                      >
                        <div className="!overflow-hidden">
                          <div className="!pb-7 !pl-[3.25rem] !pr-4 sm:!pb-8 sm:!pl-[4.75rem] sm:!pr-10">
                            <p className="!max-w-xl !text-[15px] sm:!text-base !leading-[1.7] !text-neutral-600">
                              {item.answer}
                            </p>

                            <div className="!mt-5 !flex !flex-wrap !items-center !justify-between !gap-4">
                              <span className="!inline-flex !items-center !gap-2 !text-xs !font-bold !uppercase !tracking-[0.14em] !text-neutral-500">
                                <span className="!h-1.5 !w-1.5 !rounded-full !bg-[#E61C6D]" />
                                {item.meta}
                              </span>

                              <a
                                href={buildWhatsAppUrl(item.question)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="!inline-flex !items-center !gap-1.5 !text-xs !font-bold !text-[#0A0A0B] !underline !decoration-[#F04423] !decoration-2 !underline-offset-4 !transition hover:!text-[#F04423]"
                              >
                                <span>Ask about this</span>
                                <ArrowUpRight className="!h-3.5 !w-3.5" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}