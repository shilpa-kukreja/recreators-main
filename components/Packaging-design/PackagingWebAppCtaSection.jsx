"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Globe, Smartphone, Layers, Sparkles } from "lucide-react";

const scopes = [
  {
    id: "storefront",
    label: "D2C Storefront",
    meta: "Next.js · Checkout · Speed",
    href: "/websites-and-apps?scope=storefront",
    Icon: Globe,
  },
  {
    id: "webapp",
    label: "Web App",
    meta: "Dashboards · APIs · Auth",
    href: "/websites-and-apps?scope=webapp",
    Icon: Layers,
  },
  {
    id: "mobile",
    label: "Mobile App",
    meta: "iOS & Android · Smooth UI",
    href: "/websites-and-apps?scope=mobile",
    Icon: Smartphone,
  },
];

export default function PackagingWebAppCtaSection() {
  const cardRef = useRef(null);
  const [selectedScope, setSelectedScope] = useState(0);
  const [sheen, setSheen] = useState({ x: 75, y: 30, active: false });

  const currentScope = scopes[selectedScope];

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSheen({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setSheen((prev) => ({ ...prev, active: false }));
  };

  return (
    <section
      id="websites-and-apps"
      className="!relative !block !border-t !border-neutral-200/80 !bg-white !py-10 sm:!py-14 !text-neutral-950 !overflow-x-clip"
    >
      {/* Clean White Studio Grid */}
      <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !inset-0 !bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] !bg-[length:28px_28px] !opacity-40"
      />

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="!relative !overflow-hidden !rounded-[2.35rem] !border !border-neutral-800/90 !bg-[#0A0A0B] !px-6 !py-10 sm:!px-12 sm:!py-14 !text-white !shadow-[0_32px_90px_rgba(10,10,11,0.22)]"
        >
          {/* Ambient Brand Glows */}
          {/* <div
            aria-hidden="true"
            className="!pointer-events-none !absolute !-right-24 !-top-24 !h-72 !w-72 !rounded-full !bg-[#F04423]/22 !blur-3xl"
          />
          <div
            aria-hidden="true"
            className="!pointer-events-none !absolute !-left-24 !-bottom-28 !h-72 !w-72 !rounded-full !bg-[#E61C6D]/16 !blur-3xl"
          /> */}

          {/* Interactive Pointer Sheen */}
          {/* <div
            aria-hidden="true"
            style={{
              opacity: sheen.active ? 1 : 0,
              background: `radial-gradient(420px circle at ${sheen.x}% ${sheen.y}%, rgba(197, 240, 33, 0.14), transparent 65%)`,
            }}
            className="!pointer-events-none !absolute !inset-0 !transition-opacity !duration-300"
          /> */}

          <div className="!relative !z-10 !flex !flex-col !gap-8 lg:!flex-row lg:!items-center lg:!justify-between lg:!gap-12">
            {/* Left Copy & Scope Switcher */}
            <div className="!max-w-2xl">
              {/* <div className="!mb-4 !inline-flex !items-center !gap-2 !rounded-full !border !border-white/15 !bg-white/5 !px-3.5 !py-1.5 !text-[11px] !font-bold !uppercase !tracking-[0.16em] !text-neutral-200">
                <span className="!h-2 !w-2 !rounded-full !bg-[#C5F021]" />
                <span>In-House Engineering · 30s Planner</span>
              </div> */}

              <h2 className="!text-3xl sm:!text-4xl lg:!text-[3.1rem] !font-black !leading-[1.04] !tracking-[-0.03em] !text-white">
                Need a website or{" "}
                <span className="!font-serif !font-medium !italic !text-[#F04423]">
                  app too?
                </span>
              </h2>

              <p className="!mt-4 !max-w-xl !text-sm sm:!text-base !leading-relaxed !text-neutral-300">
                We design and build those in-house as well. They have their own page,
                with a planner that works out your project in 30 seconds[cite: 9].
              </p>

              {/* Interactive Scope Pills */}
              {/* <div className="!mt-6 !flex !flex-wrap !gap-2">
                {scopes.map((scope, idx) => {
                  const Icon = scope.Icon;
                  const active = idx === selectedScope;
                  return (
                    <button
                      key={scope.id}
                      type="button"
                      onClick={() => setSelectedScope(idx)}
                      className={`!inline-flex !cursor-pointer !items-center !gap-2 !rounded-full !px-4 !py-2 !text-xs !font-bold !transition-all !duration-200 ${
                        active
                          ? "!bg-white !text-[#0A0A0B] !shadow-md"
                          : "!border !border-white/15 !bg-white/5 !text-neutral-300 hover:!border-white/35 hover:!text-white"
                      }`}
                    >
                      <Icon className="!h-3.5 !w-3.5" />
                      <span>{scope.label}</span>
                    </button>
                  );
                })}
              </div> */}
            </div>

            {/* Right Action Cluster */}
            <div className="!flex !flex-col !items-start sm:!items-end !gap-3 !shrink-0">
              <Link
                href={currentScope.href}
                className="group !inline-flex !items-center !gap-3 !rounded-2xl !border !border-white/20 !bg-white/10 !px-7 !py-4 !text-sm sm:!text-base !font-bold !text-white !backdrop-blur-md !transition-all !duration-300 hover:!-translate-y-0.5 hover:!border-[#F04423] hover:!bg-[#F04423] hover:!shadow-[0_16px_40px_rgba(240,68,35,0.35)]"
              >
                <span>See websites and apps</span>
                <ArrowRight className="!h-4 !w-4 !transition-transform !duration-300 group-hover:!translate-x-1" />
              </Link>

              {/* <div className="!inline-flex !items-center !gap-1.5 !text-xs !font-medium !text-neutral-400">
                <Sparkles className="!h-3.5 !w-3.5 !text-[#C5F021]" />
                <span>{currentScope.meta}</span>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}