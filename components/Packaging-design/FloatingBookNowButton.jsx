"use client";

import React from "react";
import { CalendarCheck } from "lucide-react";

const styles = `
  @keyframes bookNowBlink {
    0%, 100% {
      box-shadow: 0 8px 24px rgba(240, 68, 35, 0.4),
        0 0 0 0 rgba(240, 68, 35, 0.7);
      filter: brightness(1);
    }
    50% {
      box-shadow: 0 12px 32px rgba(240, 68, 35, 0.75),
        0 0 0 10px rgba(240, 68, 35, 0);
      filter: brightness(1.14);
    }
  }

  .book-now-btn {
    background-image: linear-gradient(180deg, #FF9A2E 0%, #F04423 48%, #E61C6D 100%);
    animation: bookNowBlink 1.7s ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .book-now-btn {
      animation: none;
    }
  }
`;

export default function FloatingBookNowButton() {
  const scrollToEnquiry = () => {
    const el = document.getElementById("enquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.href = "/#enquiry";
    }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <button
        type="button"
        onClick={scrollToEnquiry}
        aria-label="Book Now - Go to Enquiry Form"
        style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
        className="book-now-btn group !fixed !right-0 !top-1/2 !z-50 !-translate-y-1/2 !flex !cursor-pointer !items-center !gap-2 !rounded-l-2xl !border !border-r-0 !border-white/25 !px-3 !py-5 !text-xs !font-bold !uppercase !tracking-[0.18em] !text-white !transition-all !duration-300 hover:!pr-4 sm:!px-3.5 sm:!py-6 sm:!text-[13px]"
      >
        <CalendarCheck className="!h-4 !w-4 !rotate-90 !transition-transform !duration-300 group-hover:!scale-110" />
        <span className="!rotate-180">Book Free Appointment</span>
      </button>
    </>
  );
}