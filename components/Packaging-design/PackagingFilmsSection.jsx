"use client";

import React, { useState } from "react";
import { MessageCircle, Film } from "lucide-react";

const WHATSAPP_NUMBER = "919811247795";

const filmItems = [
  {
    id: "gna-explainer",
    title: "GNA University explainer",
    meta: "4 min · with sound",
    format: "Explainer Film",
    layout: "hero",
    poster: "/assets/images/landing-page/W.png",
    summary:
      "Scripted, storyboarded, and animated to turn a complex academic journey into a clear, engaging story.",
    deliverables: ["Script & VO", "Motion Design", "Sound Mix"],
  },
  {
    id: "mythra-necklace",
    title: "MYTHRA necklace film",
    meta: "Vertical · macro CGI",
    format: "Luxury Product Film",
    layout: "tall",
    poster: "/assets/images/landing-page/X.png",
    summary:
      "Specular lighting studies and slow-push camera moves crafted for high-jewellery launches.",
    deliverables: ["3D Lighting", "Camera Moves", "Color Grade"],
  },
  {
    id: "mythra-stones",
    title: "MYTHRA stones film",
    meta: "Editorial · 4K",
    format: "Brand Film",
    layout: "wide",
    poster: "/assets/images/landing-page/Y.png",
    summary:
      "Raw mineral textures paired with warm directional shadows to build tactile brand authority.",
    deliverables: ["Lookdev", "Texture Comp", "Sound Design"],
  },
  {
    id: "famestar-intro",
    title: "Famestar channel intro",
    meta: "Sonic · loop",
    format: "Logo Animation",
    layout: "wide",
    poster: "/assets/images/landing-page/Z.png",
    summary:
      "Punchy kinetic opener engineered for immediate retention in the first two seconds.",
    deliverables: ["Kinetic Type", "Identity Reveal", "Audio Sting"],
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

// Film cards: bottom-right cut (same 8% as the packaging, branding, social & 3D reel cards)
const CARD_SHAPE = "polygon(0 0, 100% 0, 100% 92%, 92% 100%, 0 100%)";
const CARD_POINTS = "0,0 100,0 100,92 92,100 0,100";

function buildWhatsAppUrl(topic = "Brand & Product Films") {
  const text = encodeURIComponent(
    `Hi Recreators, I'd like to discuss a film project (${topic}).`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

function FilmCard({ item, className = "" }) {
  const [posterFailed, setPosterFailed] = useState(false);

  return (
    <article
      style={{ filter: "drop-shadow(0 18px 40px rgba(10,10,11,0.14))" }}
      className={`group !relative !w-full !transition-transform !duration-300 ${className}`}
    >
      <div
        style={{ clipPath: CARD_SHAPE, WebkitClipPath: CARD_SHAPE }}
        className="!relative !h-full !w-full !overflow-hidden !bg-[#0A0A0B]"
      >
        {!posterFailed ? (
          <img
            src={item.poster}
            alt={item.title}
            loading="lazy"
            decoding="async"
            onError={() => setPosterFailed(true)}
            className="!h-full !w-full !object-cover !transition-transform !duration-700 !ease-out group-hover:!scale-[1.03]"
          />
        ) : (
          <div className="!flex !h-full !w-full !flex-col !items-center !justify-center !gap-2 !bg-gradient-to-br !from-[#121318] !via-[#0A0A0B] !to-[#1B1220] !p-6 !text-center !text-neutral-200">
            <span className="!inline-flex !items-center !gap-1.5 !rounded-full !border !border-white/15 !bg-white/10 !px-3 !py-1 !text-[10px] !font-bold !uppercase !tracking-wider !text-[#C5F021]">
              <Film className="!h-3 !w-3" />
              {item.format}
            </span>
            <p className="!text-sm !font-bold !text-white">{item.title}</p>
            <p className="!max-w-[260px] !break-all !font-mono !text-[10px] !text-neutral-400">
              public{item.poster}
            </p>
          </div>
        )}
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="!pointer-events-none !absolute !inset-0 !h-full !w-full"
      >
        <polygon
          points={CARD_POINTS}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="1.5"
          strokeLinejoin="miter"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </article>
  );
}

export default function PackagingFilmsSection() {
  const heroFilm = filmItems[0];
  const tallFilm = filmItems[1];
  const bottomLeftFilm = filmItems[2];
  const bottomRightFilm = filmItems[3];

  return (
    <section
      id="films"
      className="ht-scope !relative !block !overflow-x-clip !border-neutral-200/80 !bg-transparent !py-5 !text-neutral-950 sm:!py-16"
    >
      <style dangerouslySetInnerHTML={{ __html: sectionStyles }} />

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        {/* Header Row */}
        <div className="!mb-12 !flex !flex-col !items-start !justify-between !gap-6 md:!flex-row md:!items-end">
          <div className="!max-w-2xl">
            <h2 className="!text-4xl !font-light !leading-[1.01] !tracking-[-0.035em] !text-neutral-950 sm:!text-5xl lg:!text-[3.85rem]">
              The journey:{" "}
              <span className="wa-text-gradient !tracking-[-0.01em]">
                from blank page to master artwork.
              </span>
            </h2>

            <p className="!mt-4 !max-w-xl !text-base !leading-relaxed !text-neutral-600 sm:!text-lg">
              Every Recreators pack goes through eight stages. Here is what happens
              at each one, and what you hold at the end of it.
            </p>

            {/* Gradient Quote Rows */}
            <div className="!mt-7 !space-y-3">
              {[
                [
                  "We listen before we draw.",
                  "What must your pack say in three seconds?",
                ],
                [
                  "Sketches, moodboards and a few wild ideas.",
                  "See it on the shelf before it exists.",
                ],
                [
                  "Your feedback, our craft.",
                  "From our screen to your production line.",
                ],
              ].map((row, rowIndex) => (
                <div
                  key={rowIndex}
                  className="!flex !flex-col !gap-y-1 sm:!flex-row sm:!flex-wrap sm:!items-center sm:!gap-y-2"
                >
                  {row.map((quote, index) => (
                    <React.Fragment key={quote}>
                      {index !== 0 && (
                        <span
                          aria-hidden="true"
                          className="!hidden !h-5 !w-px !shrink-0 !bg-neutral-800 sm:!mx-4 sm:!inline-block"
                        />
                      )}

                      <span className="!text-sm !font-semibold !leading-relaxed !text-neutral-800 !transition-colors hover:!text-orange-600 sm:!text-base">
                        {quote}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="!flex !flex-wrap !items-center !gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="wa-gradient group !inline-flex !shrink-0 !items-center !gap-2.5 !rounded-xl !px-6 !py-3.5 !text-sm !font-bold !text-white !shadow-[0_12px_30px_rgba(240,68,35,0.28)] !transition-all !duration-200 hover:!-translate-y-0.5 hover:!brightness-110"
            >
              <MessageCircle className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!scale-110" />
              <span>Send my brief</span>
            </a>
          </div>
        </div>

        {/* Asymmetric Cinema Grid — aspect ratios on mobile, fixed heights on desktop */}
        <div className="!grid !grid-cols-1 !gap-5 lg:!grid-cols-12">
          <FilmCard
            item={heroFilm}
            className="!aspect-[16/9] sm:!aspect-auto sm:!h-[440px] lg:!col-span-8"
          />

          <FilmCard
            item={tallFilm}
            className="!aspect-[4/5] sm:!aspect-auto sm:!h-[440px] lg:!col-span-4"
          />

          <FilmCard
            item={bottomLeftFilm}
            className="!aspect-[5/3] sm:!aspect-auto sm:!h-[340px] lg:!col-span-6"
          />

          <FilmCard
            item={bottomRightFilm}
            className="!aspect-[5/3] sm:!aspect-auto sm:!h-[340px] lg:!col-span-6"
          />
        </div>
      </div>
    </section>
  );
}