"use client";

import React, { useEffect, useRef, useState } from "react";
import { MessageCircle, ArrowUpRight, Sparkles, X, ChevronLeft, ChevronRight } from "lucide-react";

const WHATSAPP_NUMBER = "919811247795";

const brandingPills = [
  "Name and logo",
  "Colours and type",
  "Brand guidelines",
  "Characters and illustration",
  "Stationery and signs",
];

const brandCards = [
  {
    id: "cobalt",
    title: "Cobalt",
    tag: "Name and logo",
    layout: "half",
    image: "/assets/images/landing-page/b-cobalt.webp",
    summary: "Distinctive wordmark, card system, and digital-first visual hierarchy built for instant trust.",
    deliverables: ["Identity Audit", "Wordmark & Icon", "Card System"],
    accent: "#E61C6D",
  },
  {
    id: "mg-cafe",
    title: "MG Café",
    tag: "Stationery and signs",
    layout: "half",
    image: "/assets/images/landing-page/b-store.webp",
    summary: "Storefront signage, menu architecture, and warm tactile print touchpoints across locations.",
    deliverables: ["Fascia & Wayfinding", "Cups & Sleeves", "In-Store Print"],
    accent: "#F04423",
  },
  {
    id: "burgon",
    title: "Burgon",
    tag: "Characters and illustration",
    layout: "full",
    image: "/assets/images/landing-page/b-stickers.webp",
    summary: "Expressive mascot cast, sticker packs, and playful campaign graphics engineered for high recall.",
    deliverables: ["Character Library", "Sticker System", "Social Kit"],
    accent: "#C5F021",
  },
  {
    id: "mythra",
    title: "MYTHRA",
    tag: "Brand guidelines",
    layout: "half",
    image: "/assets/images/landing-page/b-bonefire.webp",
    summary: "Comprehensive typography rules, spacing grids, and print-to-web usage standards.",
    deliverables: ["Design Manual", "Grid Specs", "Asset Tokens"],
    accent: "#164E54",
  },
  {
    id: "bonefire",
    title: "Bonefire",
    tag: "Colours and type",
    layout: "half",
    image: "/assets/images/landing-page/b-stationery.webp",
    summary: "High-contrast palette engineering and editorial stationery built to command attention.",
    deliverables: ["Color System", "Type Pairing", "Executive Kit"],
    accent: "#F04423",
  },
];

function buildWhatsAppUrl(topic) {
  const text = encodeURIComponent(
    `Hi Recreators, I'd like to discuss branding for ${topic}.`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

function BrandMedia({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="!flex !h-full !w-full !flex-col !items-center !justify-center !gap-2 !bg-[#0A0A0B] !p-6 !text-center !text-neutral-200">
        <span className="!rounded-full !border !border-white/15 !bg-white/10 !px-3 !py-1 !text-[11px] !font-semibold !uppercase !tracking-wider">
          Missing asset
        </span>
        <p className="!max-w-[240px] !break-all !font-mono !text-[11px] !text-neutral-400">
          public{src}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function PackagingBrandingSection() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardProgress, setCardProgress] = useState(() => brandCards.map(() => 0));
  const [sectionProgress, setSectionProgress] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    let rafId = null;

    const updateScrollState = () => {
      const vh = window.innerHeight || 900;
      const center = vh * 0.52;
      let closestIdx = 0;
      let closestDist = Infinity;

      const nextProgress = cardRefs.current.map((el, idx) => {
        if (!el) return 0;
        const rect = el.getBoundingClientRect();
        const mid = rect.top + rect.height * 0.5;
        const dist = Math.abs(mid - center);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
        const raw = 1 - dist / (vh * 0.75);
        return Math.max(0, Math.min(1, raw));
      });

      setActiveIndex(closestIdx);
      setCardProgress(nextProgress);

      if (sectionRef.current) {
        const sRect = sectionRef.current.getBoundingClientRect();
        const total = Math.max(1, sRect.height - vh * 0.6);
        const passed = Math.min(Math.max(-sRect.top + vh * 0.15, 0), total);
        setSectionProgress(passed / total);
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateScrollState();
        rafId = null;
      });
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateScrollState);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % brandCards.length));
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + brandCards.length) % brandCards.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex]);

  const activeBrand = brandCards[activeIndex] || brandCards[0];
  const selectedBrand = selectedIndex !== null ? brandCards[selectedIndex] : null;
  const firstPair = brandCards.slice(0, 2);
  const featureCard = brandCards[2];
  const secondPair = brandCards.slice(3, 5);

  const renderCard = (card, globalIndex, isFull = false) => {
    const p = cardProgress[globalIndex] || 0;
    const isActive = activeIndex === globalIndex;
    const translateY = (1 - p) * 22;
    const scale = 0.975 + p * 0.025;

    return (
      <article
        key={card.id}
        ref={(node) => {
          cardRefs.current[globalIndex] = node;
        }}
        onClick={() => setSelectedIndex(globalIndex)}
        style={{
          transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
        }}
        className={`group !relative !cursor-pointer !overflow-hidden !rounded-[2rem] !border !bg-[#0A0A0B] !transition-[box-shadow,border-color] !duration-300 ${
          isFull ? "!h-[330px] sm:!h-[395px] !w-full" : "!h-[370px] sm:!h-[450px] !w-full"
        } ${
          isActive
            ? "!border-neutral-950/30 !shadow-[0_28px_75px_rgba(10,10,11,0.16)]"
            : "!border-neutral-200/90 !shadow-[0_16px_40px_rgba(15,23,42,0.07)]"
        }`}
      >
        <BrandMedia
          src={card.image}
          alt={card.title}
          className="!h-full !w-full !object-cover !transition-transform !duration-700 !ease-out group-hover:!scale-[1.04]"
        />

        {/* Subtle Inner Frame Rim */}
        {/* <div className="!pointer-events-none !absolute !inset-0 !rounded-[2rem] !ring-1 !ring-inset !ring-white/15" /> */}

        {/* Editorial Bottom Gradient */}
        {/* <div className="!pointer-events-none !absolute !inset-0 !bg-gradient-to-t !from-[#0A0A0B]/85 !via-[#0A0A0B]/15 !to-transparent" /> */}

        {/* Top Bar: Discipline Tag + Action Button */}
        <div className="!absolute !top-4 !left-4 !right-4 !flex !items-center !justify-between !gap-2">
          {/* <span className="!rounded-full !border !border-white/15 !bg-[#0A0A0B]/65 !px-3.5 !py-1 !text-[11px] !font-semibold !tracking-wide !text-white !backdrop-blur-md">
            {card.tag}
          </span> */}

          {/* <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(globalIndex);
            }}
            aria-label={`Inspect ${card.title} case study`}
            className="!flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/25 !bg-[#0A0A0B]/70 !text-white !backdrop-blur-md !transition-all !duration-300 group-hover:!border-[#C5F021] group-hover:!bg-[#C5F021] group-hover:!text-neutral-950"
          >
            <ArrowUpRight className="!h-4 !w-4" />
          </button> */}
        </div>

        {/* Bottom Editorial Caption + Hover Summary */}
        {/* <div className="!absolute !bottom-4 !left-4 !right-4">
          <div className="!flex !items-end !justify-between !gap-3">
            <div className="!rounded-2xl !border !border-white/10 !bg-[#0A0A0B]/85 !px-4 !py-2.5 !backdrop-blur-md !transition-all !duration-300 group-hover:!bg-[#0A0A0B]/95">
              <div className="!flex !items-center !gap-2">
                <span
                  style={{ backgroundColor: isActive ? "#C5F021" : card.accent }}
                  className="!h-2 !w-2 !rounded-full !transition-colors !duration-300"
                />
                <h3 className="!text-sm !font-extrabold !tracking-tight !text-white">
                  {card.title}
                </h3>
              </div>
              <p className="!mt-1 !max-w-xs !text-xs !leading-snug !text-neutral-300 !line-clamp-2">
                {card.summary}
              </p>
            </div>

            <span className="!shrink-0 !rounded-full !border !border-white/15 !bg-[#0A0A0B]/75 !px-3 !py-1.5 !text-[11px] !font-bold !tracking-wider !text-white/90 !backdrop-blur-md !tabular-nums">
              0{globalIndex + 1}
            </span>
          </div>
        </div> */}
      </article>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="branding"
      className="!relative !block !border-t !overflow-x-clip !border-neutral-200/80 !bg-white !py-12 sm:!py-16 !text-neutral-950"
    >
      {/* Subtle White Studio Grid + Cohesive Accent Halos */}
      {/* <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !inset-0 !bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] !bg-[length:28px_28px] !opacity-40"
      />
      <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !-left-36 !top-24 !h-[420px] !w-[420px] !rounded-full !bg-[#E61C6D]/9 !blur-3xl"
      /> */}
      {/* <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !-right-36 !bottom-24 !h-[420px] !w-[420px] !rounded-full !bg-[#C5F021]/14 !blur-3xl"
      /> */}

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        <div className="!grid !grid-cols-1 !items-start !gap-12 lg:!grid-cols-12 lg:!gap-14">
          {/* Left Sticky Column */}
          <div className="lg:!col-span-5 lg:!sticky lg:!top-24">
            {/* <div className="!mb-5 !inline-flex !items-center !gap-2 !rounded-full !border !border-neutral-200 !bg-white !px-3.5 !py-1.5 !text-xs !font-bold !tracking-wide !text-neutral-800 !shadow-2xs">
              <Sparkles className="!h-3.5 !w-3.5 !text-[#E61C6D]" />
              <span>Brand Identity · Selected Work</span>
            </div> */}

            <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.9rem] !font-black !leading-[0.99] !tracking-[-0.035em] !text-neutral-950">
              A brand people
              <span className="!mt-1 !block !font-serif !font-medium !italic !tracking-[-0.01em] !text-[#E61C6D]">
                recognise.
              </span>
            </h2>

            <p className="!mt-6 !max-w-md !text-base sm:!text-lg !leading-relaxed !text-neutral-600">
              We work out what makes you different, then turn it into a name, a logo
              and a look that holds up everywhere, from a bank card to a shop front.
            </p>

            {/* Synced Capability Pills */}
            <div className="!mt-7 !flex !flex-wrap !gap-2">
              {brandingPills.map((pill) => {
                const highlighted = activeBrand.tag === pill;
                return (
                  <span
                    key={pill}
                    className={`!rounded-full !px-3.5 !py-2 !text-xs sm:!text-sm !font-semibold !transition-all !duration-300 ${
                      highlighted
                        ? "!bg-[#0A0A0B] !text-[#C5F021] !shadow-md !shadow-black/15"
                        : "!border !border-neutral-200 !bg-white !text-neutral-700"
                    }`}
                  >
                    {pill}
                  </span>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="!mt-8 !flex !flex-wrap !items-center !gap-5">
              <a
                href={buildWhatsAppUrl("Branding & Identity")}
                target="_blank"
                rel="noopener noreferrer"
                className="group !inline-flex !items-center !gap-2.5 !rounded-xl !bg-[#F04423] !px-6 !py-3.5 !text-sm !font-bold !text-white !shadow-[0_12px_28px_rgba(240,68,35,0.25)] !transition-all !duration-200 hover:!-translate-y-0.5 hover:!bg-[#d93819]"
              >
                <MessageCircle className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!scale-110" />
                <span>Ask about branding</span>
              </a>

              <button
                type="button"
                onClick={() => setSelectedIndex(0)}
                className="!inline-flex !cursor-pointer !items-center !gap-1.5 !text-sm !font-bold !text-neutral-900 !underline !decoration-[#E61C6D]/60 !underline-offset-4 !transition hover:!text-[#E61C6D]"
              >
                <span>See how we made Cobalt</span>
                <ArrowUpRight className="!h-4 !w-4" />
              </button>
            </div>

            {/* Sticky Editorial Progress Rail */}
            {/* <div className="!mt-10 !max-w-sm !rounded-2xl !border !border-neutral-200/80 !bg-neutral-50/80 !p-4 !backdrop-blur-xs">
              <div className="!mb-2.5 !flex !items-center !justify-between !text-[11px] !font-bold !uppercase !tracking-[0.16em] !text-neutral-500">
                <span className="!flex !items-center !gap-2 !text-neutral-900">
                  <span
                    style={{ backgroundColor: activeBrand.accent }}
                    className="!h-2 !w-2 !rounded-full"
                  />
                  {activeBrand.title}
                </span>
                <span className="!tabular-nums !text-neutral-700">
                  0{activeIndex + 1} / 0{brandCards.length}
                </span>
              </div>

              <div className="!h-1.5 !w-full !overflow-hidden !rounded-full !bg-neutral-200">
                <div
                  style={{ width: `${Math.max(12, Math.round(sectionProgress * 100))}%` }}
                  className="!h-full !rounded-full !bg-gradient-to-r !from-[#E61C6D] !via-[#F04423] !to-[#C5F021] !transition-[width] !duration-150"
                />
              </div>

              <div className="!mt-3.5 !flex !items-center !gap-2">
                {brandCards.map((card, idx) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() =>
                      cardRefs.current[idx]?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                      })
                    }
                    aria-label={`Jump to ${card.title}`}
                    className={`!h-1.5 !cursor-pointer !rounded-full !transition-all !duration-300 ${
                      idx === activeIndex
                        ? "!w-8 !bg-[#0A0A0B]"
                        : "!w-2.5 !bg-neutral-300 hover:!bg-[#E61C6D]"
                    }`}
                  />
                ))}
              </div>
            </div> */}
          </div>

          {/* Right Staggered Editorial Stack */}
          <div className="lg:!col-span-7 !flex !flex-col !gap-5">
            <div className="!grid !grid-cols-1 sm:!grid-cols-2 !gap-5">
              {firstPair.map((card, idx) => renderCard(card, idx, false))}
            </div>

            {renderCard(featureCard, 2, true)}

            <div className="!grid !grid-cols-1 sm:!grid-cols-2 !gap-5">
              {secondPair.map((card, idx) => renderCard(card, idx + 3, false))}
            </div>
          </div>
        </div>
      </div>

      {/* Case Preview Modal */}
      {selectedBrand && (
        <div
          onClick={() => setSelectedIndex(null)}
          className="!fixed !inset-0 !z-50 !flex !items-center !justify-center !bg-black/70 !p-4 !backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="!relative !grid !w-full !max-w-4xl !grid-cols-1 md:!grid-cols-12 !overflow-hidden !rounded-[2rem] !border !border-white/15 !bg-white !shadow-2xl"
          >
            <div className="!relative !h-72 md:!col-span-7 md:!h-[460px] !bg-[#0A0A0B]">
              <BrandMedia
                src={selectedBrand.image}
                alt={selectedBrand.title}
                className="!h-full !w-full !object-cover"
              />
            </div>

            <div className="!flex !flex-col !justify-between md:!col-span-5 !p-6 sm:!p-8">
              <div>
                <div className="!flex !items-center !justify-between">
                  <span className="!rounded-full !bg-neutral-100 !px-3 !py-1 !text-xs !font-bold !text-neutral-800">
                    {selectedBrand.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close case study preview"
                    className="!flex !h-9 !w-9 !cursor-pointer !items-center !justify-center !rounded-full !border !border-neutral-200 !text-neutral-700 !transition hover:!bg-neutral-950 hover:!text-white"
                  >
                    <X className="!h-4 !w-4" />
                  </button>
                </div>

                <h3 className="!mt-5 !text-3xl !font-black !tracking-tight !text-neutral-950">
                  {selectedBrand.title}
                </h3>
                <p className="!mt-3 !text-sm !leading-relaxed !text-neutral-600">
                  {selectedBrand.summary}
                </p>

                <div className="!mt-6 !flex !flex-wrap !gap-2">
                  {selectedBrand.deliverables.map((item) => (
                    <span
                      key={item}
                      className="!rounded-full !border !border-neutral-200 !bg-neutral-50 !px-3 !py-1 !text-xs !font-semibold !text-neutral-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="!mt-8 !flex !items-center !justify-between !gap-3">
                <a
                  href={buildWhatsAppUrl(selectedBrand.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="!inline-flex !flex-1 !items-center !justify-center !gap-2 !rounded-xl !bg-[#F04423] !px-4 !py-3 !text-sm !font-bold !text-white !transition hover:!bg-[#d93819]"
                >
                  <MessageCircle className="!h-4 !w-4" />
                  <span>Inquire on WhatsApp</span>
                </a>

                <div className="!flex !items-center !gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null ? 0 : (prev - 1 + brandCards.length) % brandCards.length
                      )
                    }
                    aria-label="Previous brand"
                    className="!flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-neutral-200 !text-neutral-900 !transition hover:!bg-neutral-950 hover:!text-white"
                  >
                    <ChevronLeft className="!h-4 !w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % brandCards.length))
                    }
                    aria-label="Next brand"
                    className="!flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-neutral-200 !text-neutral-900 !transition hover:!bg-neutral-950 hover:!text-white"
                  >
                    <ChevronRight className="!h-4 !w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}