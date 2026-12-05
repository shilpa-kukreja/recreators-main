"use client";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiPhone } from "react-icons/fi";

const WHATSAPP_NUMBER = "919999999999";
const PHONE_NUMBER = "+919999999999";

const WA_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi! I'd like to know more about your services."
)}`;
const CALL_HREF = `tel:${PHONE_NUMBER}`;

const FloatingContact = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollableHeight <= 0) {
        setVisible(false);
        return;
      }
      const scrollPercent = (window.scrollY / scrollableHeight) * 100;
      setVisible(scrollPercent >= 50);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      {/* ============ Floating Stack — RIGHT SIDE, above chat ============ */}
      <div
        className={`!fixed !bottom-24 sm:!bottom-28 !right-4 sm:!right-7 !z-[9999] !flex !flex-col !items-end !gap-3 !transition-all !duration-[900ms] ${
          visible
            ? "!opacity-100 !translate-y-0 !visible !pointer-events-auto"
            : "!opacity-0 !translate-y-10 !invisible !pointer-events-none"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        <ContactButton
          href={WA_HREF}
          external
          label="WhatsApp"
          subtitle="Typically replies within minutes"
          icon={<FaWhatsapp size={24} />}
          accent="whatsapp"
          delay="0ms"
        />
        <ContactButton
          href={CALL_HREF}
          label="Call Now"
          subtitle="Mon–Sat · 10 AM – 7 PM"
          icon={<FiPhone size={20} />}
          accent="call"
          delay="120ms"
        />
      </div>

      <style jsx global>{`
        @keyframes fcRipple {
          0% { transform: scale(1); opacity: 0.5; }
          80% { transform: scale(2.2); opacity: 0; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes fcFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        .fc-ripple {
          animation: fcRipple 2.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite;
        }
        .fc-float {
          animation: fcFloat 3.6s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default FloatingContact;

const ContactButton = ({
  href,
  external,
  label,
  subtitle,
  icon,
  accent,
  delay = "0ms",
}) => {
  const isWA = accent === "whatsapp";
  const tokens = isWA
    ? {
        ripple: "!bg-[#25D366]",
        btn: "!bg-[linear-gradient(145deg,#2be574_0%,#25D366_45%,#128C7E_100%)]",
        ring: "!ring-[#25D366]/40",
        hoverRing: "group-hover:!ring-[#25D366]/70",
        label: "!text-[#25D366]",
        glow:
          "!shadow-[0_14px_40px_-12px_rgba(37,211,102,0.9),0_6px_18px_-6px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.35)]",
        glowHover:
          "group-hover:!shadow-[0_24px_60px_-14px_rgba(37,211,102,1),0_10px_26px_-8px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.45)]",
      }
    : {
        ripple: "!bg-orange-500",
        btn: "!bg-[#FF5F1F]",
        ring: "!ring-orange-400/40",
        hoverRing: "group-hover:!ring-orange-400/70",
        label: "!text-orange-300",
        glow:
          "!shadow-[0_14px_40px_-12px_rgba(249,115,22,0.75),0_6px_18px_-6px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.12)]",
        glowHover:
          "group-hover:!shadow-[0_24px_60px_-14px_rgba(249,115,22,1),0_10px_26px_-8px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.2)]",
      };

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={(e) => {
        e.stopPropagation();
      }}
      aria-label={label}
      className="!group !relative !z-[10000] !flex !items-center !justify-end !pointer-events-auto !cursor-pointer"
    >
      {/* ===================== Tooltip Card — opens LEFT ===================== */}
      <span
        className="!pointer-events-none !absolute !right-[calc(100%+16px)] !top-1/2 !-translate-y-1/2 !hidden sm:!block !opacity-0 !translate-x-4 !transition-all !duration-500 group-hover:!opacity-100 group-hover:!translate-x-0"
        style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        <span className="!relative !flex !flex-col !gap-0.5 !whitespace-nowrap !rounded-2xl !border !border-white/[0.08] !bg-[linear-gradient(180deg,rgba(20,20,24,0.92)_0%,rgba(8,8,10,0.96)_100%)] !px-4 !py-3 !backdrop-blur-2xl !shadow-[0_20px_60px_-15px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.08)]">
          <span className="!pointer-events-none !absolute !inset-x-3 !top-0 !h-px !bg-gradient-to-r !from-transparent !via-white/25 !to-transparent" />
          {/* arrow — pointing RIGHT (towards button) */}
          <span className="!absolute !-right-[5px] !top-1/2 !h-2.5 !w-2.5 !-translate-y-1/2 !rotate-45 !border-r !border-t !border-white/[0.08] !bg-[#08080a]" />
          <span
            className={`!flex !items-center !gap-2 !text-[13px] !font-semibold !tracking-wide ${tokens.label}`}
          >
            <span className="!text-[8px] !leading-none">●</span>
            {label}
          </span>
          {subtitle && (
            <span className="!text-[11px] !font-medium !text-white/45 !tracking-wide">
              {subtitle}
            </span>
          )}
        </span>
      </span>

      {/* ===================== Ripple ring ===================== */}
      <span
        className={`!pointer-events-none !absolute !inset-0 !rounded-full ${tokens.ripple} fc-ripple`}
        style={{ animationDelay: delay }}
      />

      {/* ===================== The Button ===================== */}
      <span
        className={`fc-float !relative !flex !h-13 !w-13 sm:!h-14 sm:!w-14 !items-center !justify-center !rounded-full !ring-1 ${tokens.ring} ${tokens.hoverRing} ${tokens.btn} !text-white ${tokens.glow} ${tokens.glowHover} !transition-all !duration-500 !ease-out group-hover:!-translate-y-2 group-hover:!scale-[1.07] group-active:!scale-[0.96] group-active:!-translate-y-0.5 !pointer-events-auto`}
        style={{
          animationDelay: `calc(${delay} + 0.6s)`,
          transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <span className="!pointer-events-none !absolute !inset-0 !rounded-full !bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.28),transparent_55%)]" />
        <span className="!pointer-events-none !absolute !inset-[1px] !rounded-full !ring-1 !ring-inset !ring-white/10" />
        <span className="!pointer-events-none !absolute !inset-0 !overflow-hidden !rounded-full">
          <span className="!absolute !inset-0 !-translate-x-full !bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,0.55)_50%,transparent_70%)] !transition-transform !duration-[900ms] !ease-out group-hover:!translate-x-full" />
        </span>
        <span className="!pointer-events-none !relative !text-[22px] sm:!text-[23px] !drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)] !transition-transform !duration-500 group-hover:!scale-110">
          {icon}
        </span>
      </span>
    </a>
  );
};