"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  MessageSquare,
  Eye,
  PackageCheck,
  Sparkles,
  ArrowUpRight,
  Clock,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "A short chat",
    badge: "Within 24 hrs",
    description:
      "Tell us about your business on WhatsApp or a quick call. We reply within a day with questions and a clear quote.",
    deliverables: ["Scope check", "Fixed quote", "Timeline lock"],
    accent: "#F04423",
    Icon: MessageSquare,
  },
  {
    number: "02",
    title: "The look first",
    badge: "3D & art direction",
    description:
      "We show you the direction early and refine it with you. Nothing gets rolled out until you're happy with it.",
    deliverables: ["Mood & type", "3D previews", "Feedback rounds"],
    accent: "#E61C6D",
    Icon: Eye,
  },
  {
    number: "03",
    title: "Made and handed over",
    badge: "Production ready",
    description:
      "We make everything and send you files that are ready for print, your website and your ads.",
    deliverables: ["Print dielines", "4K renders", "Source & ad kits"],
    accent: "#C5F021",
    Icon: PackageCheck,
  },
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

function StepCard({ step, index, isActive, onSelect, progress }) {
  const cardRef = useRef(null);
  const [sheen, setSheen] = useState({ x: 50, y: 25, visible: false });
  const Icon = step.Icon;

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSheen({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      visible: true,
    });
  };

  return (
    <article
      ref={cardRef}
      onMouseEnter={() => {
        onSelect(index);
        setSheen((prev) => ({ ...prev, visible: true }));
      }}
      onMouseLeave={() => setSheen((prev) => ({ ...prev, visible: false }))}
      onMouseMove={handleMouseMove}
      onClick={() => onSelect(index)}
      className={`group !relative !flex !cursor-pointer !flex-col !justify-between !overflow-hidden !rounded-sm !border !p-7 sm:!p-8 !transition-all !duration-300 ${
        isActive
          ? "!-translate-y-1.5 !border-[#0A0A0B] !bg-[#0A0A0B] !text-white !shadow-[0_30px_80px_rgba(10,10,11,0.2)]"
          : "!border-neutral-200/90 !bg-neutral-50/75 !text-neutral-950 !shadow-[0_14px_38px_rgba(15,23,42,0.06)] hover:!-translate-y-1 hover:!border-neutral-950/35 hover:!bg-white"
      }`}
    >
      {/* Subtle Cursor Sheen */}
      <div
        aria-hidden="true"
        style={{
          opacity: sheen.visible ? 1 : 0,
          background: isActive
            ? `radial-gradient(320px circle at ${sheen.x}% ${sheen.y}%, rgba(197, 240, 33, 0.14), transparent 70%)`
            : `radial-gradient(320px circle at ${sheen.x}% ${sheen.y}%, rgba(240, 68, 35, 0.08), transparent 70%)`,
        }}
        className="!pointer-events-none !absolute !inset-0 !transition-opacity !duration-300"
      />

      <div className="!relative !z-10">
        {/* Header Row: Number + Icon */}
        <div className="!flex !items-center !justify-between !gap-3">
          <div className="!flex !items-center !gap-2.5">
            <span
              className={`!rounded-full !px-3 !py-1 !text-[11px] !font-extrabold !tracking-[0.16em] !tabular-nums ${
                isActive
                  ? "!bg-white/12 !text-white"
                  : "!border !border-neutral-200 !bg-white !text-neutral-900"
              }`}
            >
              STEP {step.number}
            </span>
            <span
              className={`!inline-flex !items-center !gap-1 !text-[11px] !font-semibold ${
                isActive ? "!text-neutral-300" : "!text-neutral-500"
              }`}
            >
              <Clock className="!h-3 !w-3" />
              {step.badge}
            </span>
          </div>

          <div
            className={`!flex !h-11 !w-11 !items-center !justify-center !rounded-2xl !border !transition-all !duration-300 ${
              isActive
                ? "!border-white/15 !bg-white/10 !text-white"
                : "!border-neutral-200 !bg-white !text-neutral-900 group-hover:!border-[#F04423] group-hover:!text-[#F04423]"
            }`}
          >
            <Icon className="!h-5 !w-5" />
          </div>
        </div>

        {/* Title & Copy */}
        <h3
          className={`!mt-6 !text-2xl sm:!text-[1.65rem] !font-black !tracking-[-0.025em] ${
            isActive ? "!text-white" : "!text-neutral-950"
          }`}
        >
          {step.title}
        </h3>

        <p
          className={`!mt-3 !text-sm sm:!text-[15px] !leading-relaxed ${
            isActive ? "!text-neutral-300" : "!text-neutral-600"
          }`}
        >
          {step.description}
        </p>
      </div>

      {/* Bottom Deliverable Pills */}
      <div className="!relative !z-10 !mt-7 !flex !flex-wrap !items-center !gap-2">
        {step.deliverables.map((item) => (
          <span
            key={item}
            className={`!rounded-full !px-3 !py-1 !text-[11px] !font-semibold !transition-colors ${
              isActive
                ? "!border !border-white/15 !bg-white/8 !text-neutral-200"
                : "!border !border-neutral-200/90 !bg-white !text-neutral-700"
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function PackagingHowItWorksSection() {
  const sectionRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0.35);

  useEffect(() => {
    let rafId = null;

    const updateProgress = () => {
      const node = sectionRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const raw = (vh * 0.85 - rect.top) / (rect.height + vh * 0.35 || 1);
      const clamped = Math.min(Math.max(raw, 0), 1);
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateProgress();
        rafId = null;
      });
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const stepProgressValues = steps.map((_, idx) => {
    const start = idx / steps.length;
    const end = (idx + 1) / steps.length;
    const local = (scrollProgress - start) / (end - start || 1);
    return Math.min(Math.max(local, idx === activeStep ? 0.65 : 0.15), 1);
  });

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="ht-scope !relative !block !border-neutral-200/80 !bg-transparent !py-12 sm:!py-16 !text-neutral-950 !overflow-x-clip"
    >
      <style dangerouslySetInnerHTML={{ __html: sectionStyles }} />

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        {/* Header Row */}
        <div className="!mb-12 !flex !flex-col !items-start !justify-between !gap-6 md:!flex-row md:!items-end">
          <div>
            <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.9rem] !font-light !leading-[1.01] !tracking-[-0.035em] !text-neutral-950">
              How it{" "}
              <span className="wa-text-gradient !tracking-[-0.01em]">
                works.
              </span>
            </h2>
          </div>
        </div>

        {/* 3-Column Process Cards */}
        <div className="!grid !grid-cols-1 !gap-5 md:!grid-cols-3 !items-stretch">
          {steps.map((step, index) => (
            <StepCard
              key={step.number}
              step={step}
              index={index}
              isActive={index === activeStep}
              onSelect={setActiveStep}
              progress={stepProgressValues[index]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}