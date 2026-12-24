
"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/917340906729?text=Hi%20ReCreators%2C%20I%27m%20interested%20in%20Packaging%20Design";

const PHONE_TEL = "tel:+917340906729";

export default function MobileStickyActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = null;

    const updateVisibility = () => {
      rafId = null;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;

      if (scrollable <= 0) {
        setVisible(false);
        return;
      }

      const progress = window.scrollY / scrollable;
      setVisible(progress >= 0.1);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateVisibility);
    };

    updateVisibility();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`!fixed !inset-x-0 !bottom-0 !z-40 md:!hidden !px-3.5 !pb-[calc(0.85rem+env(safe-area-inset-bottom))] !pt-2 !transition-all !duration-500 !ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible
          ? "!pointer-events-auto !translate-y-0 !opacity-100"
          : "!pointer-events-none !translate-y-24 !opacity-0"
      }`}
    >
      <div className="!mx-auto !flex !max-w-md !items-center !gap-2 !rounded-[1.65rem] !border !border-white/15 !bg-[#0A0A0B]/95 !p-2 !shadow-[0_18px_48px_rgba(10,10,11,0.38)] !backdrop-blur-xl">

        {/* WhatsApp Button */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`wa-gradient group !flex !flex-1 !items-center !justify-center !gap-2 !rounded-[1.15rem] !px-4 !py-3.5 !text-sm !font-extrabold !tracking-tight !text-white !shadow-[0_8px_22px_rgba(240,68,35,0.25)] !transition-all !duration-300 active:!scale-[0.97] hover:!-translate-y-0.5 hover:!brightness-110 ${
            visible ? "!scale-100" : "!scale-95"
          }`}
        >
          <MessageCircle className="!h-4 !w-4 !transition-transform !duration-300 group-hover:!scale-110" />
          <span>WhatsApp</span>
        </a>

        {/* Call Button */}
        <a
          href={PHONE_TEL}
          className={`group !flex !flex-1 !items-center !justify-center !gap-2 !rounded-[1.15rem] !border !border-white/20 !bg-white !px-4 !py-3.5 !text-sm !font-extrabold !tracking-tight !text-neutral-950 !transition-all !duration-300 active:!scale-[0.97] hover:!bg-neutral-100 ${
            visible ? "!scale-100" : "!scale-95"
          }`}
        >
          <Phone className="!h-4 !w-4 !transition-transform !duration-300 group-hover:!rotate-12" />
          <span>Call</span>
        </a>

      </div>
    </div>
  );
}
