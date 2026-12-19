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
      className={`group !relative !flex !cursor-pointer !flex-col !justify-between !overflow-hidden !rounded-[2.1rem] !border !p-7 sm:!p-8 !transition-all !duration-300 ${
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

      {/* Top Step Micro-Progress Accent */}
      {/* <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !top-0 !left-0 !right-0 !h-1 !bg-black/5"
      >
        <div
          style={{
            width: `${Math.round(progress * 100)}%`,
            backgroundColor: isActive ? "#C5F021" : step.accent,
          }}
          className="!h-full !transition-[width] !duration-200"
        />
      </div> */}

      <div className="!relative !z-10">
        {/* Header Row: Number + Icon */}
        <div className="!flex !items-center !justify-between !gap-3">
          <div className="!flex !items-center !gap-2.5">
            <span
              className={`!rounded-full !px-3 !py-1 !text-[11px] !font-extrabold !tracking-[0.16em] !tabular-nums ${
                isActive
                  ? "!bg-white/12 !text-[#C5F021]"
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
                ? "!border-white/15 !bg-white/10 !text-[#C5F021]"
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
      className="!relative !block !border-t !border-neutral-200/80 !bg-white !py-12 sm:!py-16 !text-neutral-950 !overflow-x-clip"
    >
      {/* Clean White Studio Grid & Subtle Ambient Glows */}
      {/* <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !inset-0 !bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] !bg-[length:28px_28px] !opacity-40"
      />
      <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !-left-32 !top-20 !h-[400px] !w-[400px] !rounded-full !bg-[#F04423]/8 !blur-3xl"
      />
      <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !-right-32 !bottom-16 !h-[400px] !w-[400px] !rounded-full !bg-[#C5F021]/14 !blur-3xl"
      /> */}

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        {/* Header Row */}
        <div className="!mb-12 !flex !flex-col !items-start !justify-between !gap-6 md:!flex-row md:!items-end">
          <div>
            {/* <div className="!mb-4 !inline-flex !items-center !gap-2 !rounded-full !border !border-neutral-200 !bg-white !px-3.5 !py-1.5 !text-xs !font-bold !text-neutral-800 !shadow-2xs">
              <Sparkles className="!h-3.5 !w-3.5 !text-[#E61C6D]" />
              <span>Simple Studio Workflow</span>
            </div> */}

            <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.9rem] !font-black !leading-[1.01] !tracking-[-0.035em] !text-neutral-950">
              How it{" "}
              <span className="!font-serif !font-medium !italic !tracking-[-0.01em] !text-[#F04423]">
                works.
              </span>
            </h2>
          </div>
{/* 
          <a
            href="#inquiry"
            className="group !inline-flex !items-center !gap-2 !rounded-full !border !border-neutral-200 !bg-white !px-5 !py-2.5 !text-xs sm:!text-sm !font-bold !text-neutral-900 !shadow-2xs !transition hover:!border-[#0A0A0B] hover:!bg-[#0A0A0B] hover:!text-white"
          >
            <span>Start step 01</span>
            <ArrowUpRight className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!translate-x-0.5 group-hover:!-translate-y-0.5" />
          </a> */}
        </div>

        {/* Connected Scroll Progress Rail */}
        {/* <div className="!mb-8 !hidden !items-center !gap-4 sm:!flex">
          <span className="!text-[11px] !font-extrabold !uppercase !tracking-[0.16em] !text-neutral-500 !tabular-nums">
            0{activeStep + 1} / 0{steps.length}
          </span>
          <div className="!relative !h-1.5 !flex-1 !overflow-hidden !rounded-full !bg-neutral-200/80">
            <div
              style={{ width: `${Math.max(18, Math.round(scrollProgress * 100))}%` }}
              className="!h-full !rounded-full !bg-gradient-to-r !from-[#F04423] !via-[#E61C6D] !to-[#C5F021] !transition-[width] !duration-150"
            />
          </div>
          <span className="!text-xs !font-bold !text-neutral-900">
            {steps[activeStep]?.title}
          </span>
        </div> */}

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