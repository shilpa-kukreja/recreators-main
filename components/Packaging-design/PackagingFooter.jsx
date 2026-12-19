"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Copy, Check, ArrowUpRight, Mail, Phone } from "lucide-react";

const EMAIL = "shilpa@recreatorsdesign.com";
const PHONE_DISPLAY = "+91 98112 47795";
const PHONE_TEL = "tel:+919811247795";

const navLinks = [
  { label: "Main site", href: "/" },
  { label: "Websites and apps", href: "/websites-and-apps" },
  { label: "All work", href: "#packaging-showcase" },
  { label: "Privacy", href: "/privacy-policy" },
];

export default function PackagingFooter() {
  const [copiedKey, setCopiedKey] = useState("");
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(`${formatted.toUpperCase()} IST`);
      } catch {
        setIstTime("IST");
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(""), 1600);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="!relative !block !border-t !border-neutral-200/90 !bg-white !text-[#0A0A0B] !overflow-x-clip">
      {/* Subtle White Studio Grid & Soft Ambient Glows */}
      {/* <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !inset-0 !bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] !bg-[length:28px_28px] !opacity-35"
      />
      <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !-left-32 !bottom-0 !h-[320px] !w-[320px] !rounded-full !bg-[#F04423]/7 !blur-3xl"
      />
      <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !-right-32 !top-0 !h-[300px] !w-[300px] !rounded-full !bg-[#C5F021]/14 !blur-3xl"
      /> */}

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 !pt-10 !pb-10 sm:!px-6 sm:!pt-10 lg:!px-8">
        {/* Top Row: Signature Mark + Direct Contact Pills + Back to Top */}
        <div className="!flex !flex-col !gap-10 lg:!flex-row lg:!items-end lg:!justify-between !border-b !border-neutral-200/90 !pb-10">
          <div>
            {/* Brand Wordmark matching the reference red accent ticks */}
            <Link
              href="/"
              aria-label="Desigyn Agency Home"
              className="!inline-flex !items-center !gap-3 !group"
            >
                  <div className="!relative !flex !h-10 !items-center !overflow-hidden">
  <img
    src="/assets/images/landing-page/RCLogo.png"
    alt="Recreators"
    className="!h-8 !w-auto !object-contain !transition-transform !duration-300 group-hover:!scale-105"
    onError={(e) => {
      e.currentTarget.style.display = "none";
      const fallback = e.currentTarget.nextElementSibling;
      if (fallback) fallback.style.display = "inline-flex";
    }}
  />
  <span className="!hidden !items-center !text-xl !font-black !tracking-tighter !text-white">
    RE<span className="!text-[#F04423]">.</span>
  </span>
</div>
              {/* <div className="!flex !flex-col !border-l !border-neutral-200 !pl-4">
                <span className="!text-sm !font-extrabold !tracking-tight !text-[#0A0A0B]">
                  Desigyn Agency
                </span>
                <span className="!mt-0.5 !inline-flex !items-center !gap-2 !text-xs !font-semibold !text-neutral-500">
                  <span className="!h-2 !w-2 !rounded-full !bg-[#C5F021] !ring-4 !ring-[#C5F021]/25" />
                  <span>Studio open · {istTime || "IST"}</span>
                </span>
              </div> */}
            </Link>

            {/* <p className="!mt-5 !max-w-md !text-sm !leading-relaxed !text-neutral-600">
              Packaging, brand identity, 3D product visuals, motion films, and
              web experiences crafted under one roof.
            </p> */}
          </div>

          {/* Interactive Contact & Scroll-to-Top Cluster */}
          <div className="!flex !flex-wrap !items-center !gap-2.5">
            <div className="!inline-flex !items-center !gap-1.5 !rounded-full !border !border-neutral-200 !bg-neutral-50/90 !py-1.5 !pl-4 !pr-1.5">
              <a
                href={`mailto:${EMAIL}`}
                className="!inline-flex !items-center !gap-2 !text-xs sm:!text-sm !font-bold !text-[#0A0A0B] !transition hover:!text-[#F04423]"
              >
                <Mail className="!h-3.5 !w-3.5 !text-[#E61C6D]" />
                <span>{EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy("email", EMAIL)}
                aria-label="Copy email address"
                className="!flex !h-7 !w-7 !cursor-pointer !items-center !justify-center !rounded-full !bg-white !text-neutral-700 !shadow-2xs !transition hover:!bg-[#0A0A0B] hover:!text-white"
              >
                {copiedKey === "email" ? (
                  <Check className="!h-3.5 !w-3.5 !text-emerald-600" />
                ) : (
                  <Copy className="!h-3.5 !w-3.5" />
                )}
              </button>
            </div>

            <div className="!inline-flex !items-center !gap-1.5 !rounded-full !border !border-neutral-200 !bg-neutral-50/90 !py-1.5 !pl-4 !pr-1.5">
              <a
                href={PHONE_TEL}
                className="!inline-flex !items-center !gap-2 !text-xs sm:!text-sm !font-bold !text-[#0A0A0B] !transition hover:!text-[#F04423]"
              >
                <Phone className="!h-3.5 !w-3.5 !text-[#F04423]" />
                <span>{PHONE_DISPLAY}</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopy("phone", PHONE_DISPLAY)}
                aria-label="Copy phone number"
                className="!flex !h-7 !w-7 !cursor-pointer !items-center !justify-center !rounded-full !bg-white !text-neutral-700 !shadow-2xs !transition hover:!bg-[#0A0A0B] hover:!text-white"
              >
                {copiedKey === "phone" ? (
                  <Check className="!h-3.5 !w-3.5 !text-emerald-600" />
                ) : (
                  <Copy className="!h-3.5 !w-3.5" />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="group !inline-flex !cursor-pointer !items-center !gap-1.5 !rounded-full !bg-[#0A0A0B] !px-4 !py-2.5 !text-xs !font-bold !text-white !shadow-md !shadow-black/15 !transition-all !duration-200 hover:!-translate-y-0.5 hover:!bg-[#F04423]"
            >
              <ArrowUp className="!h-3.5 !w-3.5 !transition-transform !duration-200 group-hover:!-translate-y-0.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar: Copyright + Navigation Links */}
        <div className="!mt-8 !flex !flex-col-reverse !items-start !justify-between !gap-6 sm:!flex-row sm:!items-center">
          <p className="!text-xs sm:!text-sm !font-medium !text-neutral-500">
            © 2026{" "}
            <strong className="!font-bold !text-[#0A0A0B]">
              Recreators Design Agency
            </strong>{" "}
            · {EMAIL} · {PHONE_DISPLAY}
          </p>

          <nav
            aria-label="Footer navigation"
            className="!flex !flex-wrap !items-center !gap-x-6 !gap-y-2"
          >
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group !inline-flex !items-center !gap-1 !text-xs sm:!text-sm !font-bold !text-neutral-700 !transition hover:!text-[#F04423]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="!h-3.5 !w-3.5 !opacity-0 !-translate-x-1 !transition-all !duration-200 group-hover:!opacity-100 group-hover:!translate-x-0" />
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}