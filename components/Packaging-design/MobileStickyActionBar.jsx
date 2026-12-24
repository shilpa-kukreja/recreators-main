"use client";

import React from "react";
import { MessageCircle, Phone } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/917340906729?text=Hi%20ReCreators%2C%20I%27m%20interested%20in%20Packaging%20Design";

const PHONE_TEL = "tel:+917340906729";

export default function MobileStickyActionBar() {
  return (
    <>
      <style jsx>{`
        @keyframes waPreviousBlink {
          0%, 100% {
            box-shadow: 0 8px 22px rgba(240, 68, 35, 0.35),
              0 0 0 0 rgba(240, 68, 35, 0.65);
            filter: brightness(1);
            transform: scale(1);
          }
          50% {
            box-shadow: 0 12px 30px rgba(240, 68, 35, 0.65),
              0 0 0 10px rgba(240, 68, 35, 0);
            filter: brightness(1.12);
            transform: scale(1.03);
          }
        }

        @keyframes waShimmer {
          0% {
            transform: translateX(-120%) skewX(-20deg);
          }
          60%, 100% {
            transform: translateX(220%) skewX(-20deg);
          }
        }

        .wa-prev-blink {
          animation: waPreviousBlink 1.7s ease-in-out infinite;
        }

        .wa-shimmer-bar {
          animation: waShimmer 2.4s ease-in-out infinite;
        }
      `}</style>

      <div
        className="!pointer-events-auto !fixed !inset-x-0 !bottom-0 !z-40 !px-3.5 !pb-[calc(0.95rem+env(safe-area-inset-bottom))] !pt-2 !translate-y-0 !opacity-100 md:!hidden"
      >
        <div className="!mx-auto !flex !max-w-md !items-center !gap-3 !bg-transparent !p-0">
          {/* WhatsApp Button — keeps your original .wa-gradient color */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="wa-gradient wa-prev-blink group !relative !flex !flex-1 !scale-100 !items-center !justify-center !gap-2 !overflow-hidden !rounded-full !px-4 !py-3.5 !text-sm !font-extrabold !tracking-tight !text-white !transition-all !duration-300 active:!scale-[0.97]"
          >
            {/* Subtle glossy sweep */}
            <span
              aria-hidden="true"
              className="wa-shimmer-bar !pointer-events-none !absolute !inset-y-0 !left-0 !w-1/2 !bg-gradient-to-r !from-transparent !via-white/25 !to-transparent"
            />

            {/* Live indicator dot */}
            <span className="!relative !flex !h-2.5 !w-2.5">
              <span className="!absolute !inline-flex !h-full !w-full !animate-ping !rounded-full !bg-white !opacity-80" />
              <span className="!relative !inline-flex !h-2.5 !w-2.5 !rounded-full !bg-white" />
            </span>

            <MessageCircle className="!h-4 !w-4 !transition-transform !duration-300 group-hover:!scale-110" />
            <span>WhatsApp</span>
          </a>

          {/* Call Button */}
          <a
            href={PHONE_TEL}
            className="group !flex !flex-1 !scale-100 !items-center !justify-center !gap-2 !rounded-full !border !border-neutral-200 !bg-white !px-4 !py-3.5 !text-sm !font-extrabold !tracking-tight !text-neutral-950 !shadow-[0_10px_28px_rgba(0,0,0,0.18)] !transition-all !duration-300 hover:!bg-neutral-100 active:!scale-[0.97]"
          >
            <Phone className="!h-4 !w-4 !text-neutral-900 !transition-transform !duration-300 group-hover:!rotate-12" />
            <span>Call</span>
          </a>
        </div>
      </div>
    </>
  );
}