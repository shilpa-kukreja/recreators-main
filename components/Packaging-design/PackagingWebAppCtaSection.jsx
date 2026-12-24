"use client";

import React, { useRef, useState } from "react";
import { MessageCircle, Globe, Smartphone, Layers } from "lucide-react";

const WHATSAPP_NUMBER = "919811247795";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Recreators, I'm interested in a website or app."
)}`;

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

export default function PackagingWebAppCtaSection() {
  const cardRef = useRef(null);
  const [selectedScope, setSelectedScope] = useState(0);
  const [sheen, setSheen] = useState({ x: 75, y: 30, active: false });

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
      className="ht-scope !relative !block !border-neutral-200/80 !bg-transparent !py-10 sm:!py-5 !text-neutral-950 !overflow-x-clip"
    >
      <style dangerouslySetInnerHTML={{ __html: sectionStyles }} />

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
          className="!relative !overflow-hidden !rounded-sm !border !border-neutral-800/90 !bg-[#0A0A0B] !px-6 !py-10 sm:!px-12 sm:!py-14 !text-white !shadow-[0_32px_90px_rgba(10,10,11,0.22)]"
        >
          <div className="!relative !z-10 !flex !flex-col !gap-8 lg:!flex-row lg:!items-center lg:!justify-between lg:!gap-12">
            {/* Left Copy & Scope Switcher */}
            <div className="!max-w-2xl">
              <h2 className="!text-3xl sm:!text-4xl lg:!text-[3.1rem] !font-light !leading-[1.04] !tracking-[-0.03em] !text-white">
                Need a website or{" "}
                <span className="wa-text-gradient">
                  app too?
                </span>
              </h2>

              <p className="!mt-4 !max-w-xl !text-sm sm:!text-base !leading-relaxed !text-neutral-300">
                We design and build those in-house as well. They have their own page,
                with a planner that works out your project in 30 seconds.
              </p>
            </div>

            {/* Right Action Cluster */}
            <div className="!flex !flex-col !items-start sm:!items-end !gap-3 !shrink-0">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-gradient group !inline-flex !items-center !gap-3 !rounded-2xl !px-7 !py-4 !text-sm sm:!text-base !font-bold !text-white !shadow-[0_16px_40px_rgba(240,68,35,0.35)] !transition-all !duration-300 hover:!-translate-y-0.5 hover:!brightness-110"
              >
                <MessageCircle className="!h-5 !w-5 !transition-transform !duration-300 group-hover:!scale-110" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}