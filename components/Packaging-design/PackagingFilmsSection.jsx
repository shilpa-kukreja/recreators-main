"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  MessageCircle,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  X,
  Film,
  ArrowUpRight,
} from "lucide-react";

const WHATSAPP_NUMBER = "919811247795";

const filmItems = [
  {
    id: "gna-explainer",
    title: "GNA University explainer",
    meta: "4 min · with sound",
    format: "Explainer Film",
    layout: "hero",
    video: "/assets/images/landing-page/v-gna.mp4",
    poster: "/assets/images/landing-page/films/gna-explainer.webp",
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
    video: "/assets/images/landing-page/v-laurier.mp4",
    poster: "/assets/images/landing-page/films/mythra-necklace.webp",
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
    video: "/assets/images/landing-page/v-stones.mp4",
    poster: "/assets/images/landing-page/films/mythra-stones.webp",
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
    video: "/assets/images/landing-page/v-fame.mp4",
    poster: "/assets/images/landing-page/films/famestar-intro.webp",
    summary:
      "Punchy kinetic opener engineered for immediate retention in the first two seconds.",
    deliverables: ["Kinetic Type", "Identity Reveal", "Audio Sting"],
  },
];

function buildWhatsAppUrl(topic = "Brand & Product Films") {
  const text = encodeURIComponent(
    `Hi Recreators, I'd like to discuss a film project (${topic}).`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

function FilmCard({ item, paused, onOpen, className = "" }) {
  const videoRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || videoFailed) return;

    if (paused) {
      el.pause();
    } else {
      el.play().catch(() => {});
    }
  }, [paused, videoFailed]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || videoFailed || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !paused) {
          el.play().catch(() => {});
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [paused, videoFailed]);

  return (
    <article
      onClick={() => onOpen(item)}
      className={`group !relative !cursor-pointer !overflow-hidden !rounded-[2rem] !border !border-neutral-200/90 !bg-[#0A0A0B] !shadow-[0_20px_58px_rgba(10,10,11,0.1)] !transition-all !duration-300 hover:!-translate-y-1 hover:!border-neutral-950/35 hover:!shadow-[0_30px_80px_rgba(10,10,11,0.18)] ${className}`}
    >
      {!videoFailed ? (
        <video
          ref={videoRef}
          src={item.video}
          poster={!posterFailed ? item.poster : undefined}
          autoPlay={!paused}
          muted
          loop
          playsInline
          preload="auto"
          onError={() => setVideoFailed(true)}
          className="!h-full !w-full !object-cover !transition-transform !duration-700 !ease-out group-hover:!scale-[1.03]"
        />
      ) : !posterFailed ? (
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
            public{item.video}
          </p>
        </div>
      )}

      {/* Subtle Cinema Vignette */}
      <div className="!pointer-events-none !absolute !inset-0 !bg-gradient-to-t !from-[#0A0A0B]/75 !via-transparent !to-[#0A0A0B]/15" />

      {/* Top Format Pill + Hover Expand Badge */}
      <div className="!pointer-events-none !absolute !top-4 !left-4 !right-4 !z-10 !flex !items-center !justify-between !gap-2">
        {/* <span className="!inline-flex !items-center !gap-2 !rounded-full !border !border-white/15 !bg-[#0A0A0B]/72 !px-3 !py-1 !text-[11px] !font-semibold !text-white !backdrop-blur-md">
          <span className="!h-1.5 !w-1.5 !rounded-full !bg-[#C5F021]" />
          {item.format}
        </span> */}

        <span className="!inline-flex !items-center !gap-1 !rounded-full !border !border-white/25 !bg-white/95 !px-3 !py-1 !text-[11px] !font-bold !text-neutral-950 !opacity-0 !backdrop-blur-md !transition-all !duration-300 group-hover:!opacity-100">
          <span>Watch full</span>
          <ArrowUpRight className="!h-3.5 !w-3.5" />
        </span>
      </div>

      {/* Bottom Caption Bar */}
      <div className="!pointer-events-none !absolute !bottom-4 !left-4 !right-4 !z-10 !flex !items-center !justify-between !gap-2">
        <div className="!rounded-full !border !border-white/10 !bg-[#0A0A0B]/88 !px-4 !py-1.5 !text-xs !font-semibold !text-white !backdrop-blur-md">
          {item.title} · {item.meta}
        </div>
      </div>
    </article>
  );
}

export default function PackagingFilmsSection() {
  const [filmsPaused, setFilmsPaused] = useState(false);
  const [activeFilm, setActiveFilm] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const modalVideoRef = useRef(null);

  useEffect(() => {
    if (!activeFilm) return;
    setIsPlaying(true);
    setIsMuted(false);

    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveFilm(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeFilm]);

  useEffect(() => {
    const el = modalVideoRef.current;
    if (!el) return;
    el.muted = isMuted;
    if (isPlaying) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [isPlaying, isMuted, activeFilm]);

  const heroFilm = filmItems[0];
  const tallFilm = filmItems[1];
  const bottomLeftFilm = filmItems[2];
  const bottomRightFilm = filmItems[3];

  return (
    <section
      id="films"
      className="!relative !block !border-t !border-neutral-200/80 !bg-white !py-12 sm:!py-16 !text-neutral-950 !overflow-x-clip"
    >
      {/* Clean White Studio Grid & Cohesive Accents */}
      {/* <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !inset-0 !bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] !bg-[length:28px_28px] !opacity-40"
      />
      <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !-left-36 !top-20 !h-[420px] !w-[420px] !rounded-full !bg-[#E61C6D]/9 !blur-3xl"
      />
      <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !-right-36 !bottom-16 !h-[420px] !w-[420px] !rounded-full !bg-[#C5F021]/14 !blur-3xl"
      /> */}

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        {/* Header Row */}
        <div className="!mb-12 !flex !flex-col !items-start !justify-between !gap-6 md:!flex-row md:!items-end">
          <div className="!max-w-2xl">
            {/* <div className="!mb-4 !inline-flex !items-center !gap-2 !rounded-full !border !border-neutral-200 !bg-white !px-3.5 !py-1.5 !text-xs !font-bold !text-neutral-800 !shadow-2xs">
              <Sparkles className="!h-3.5 !w-3.5 !text-[#E61C6D]" />
              <span>Motion &amp; Brand Cinema</span>
            </div> */}

            <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.85rem] !font-black !leading-[1.01] !tracking-[-0.035em] !text-neutral-950">
              Films people{" "}
              <span className="!font-serif !font-medium !italic !tracking-[-0.01em] !text-[#F04423]">
                watch to the end.
              </span>
            </h2>

            <p className="!mt-4 !max-w-xl !text-base sm:!text-lg !leading-relaxed !text-neutral-600">
              Explainers that make a hard idea simple, brand films, product films and
              logo animations. We write the script, design the frames, animate and add
              the sound.
            </p>
          </div>

          <div className="!flex !flex-wrap !items-center !gap-3">
            <button
              type="button"
              onClick={() => setFilmsPaused((p) => !p)}
              className="!inline-flex !cursor-pointer !items-center !gap-2 !rounded-xl !border !border-neutral-200 !bg-white !px-4 !py-3.5 !text-xs !font-bold !text-neutral-900 !transition hover:!border-neutral-950 hover:!bg-neutral-950 hover:!text-white"
            >
              {filmsPaused ? <Play className="!h-4 !w-4" /> : <Pause className="!h-4 !w-4" />}
              <span>{filmsPaused ? "Play films" : "Pause films"}</span>
            </button>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group !inline-flex !shrink-0 !items-center !gap-2.5 !rounded-xl !bg-[#F04423] !px-6 !py-3.5 !text-sm !font-bold !text-white !shadow-[0_12px_30px_rgba(240,68,35,0.28)] !transition-all !duration-200 hover:!-translate-y-0.5 hover:!bg-[#d93819]"
            >
              <MessageCircle className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!scale-110" />
              <span>Ask about a film</span>
            </a>
          </div>
        </div>

        {/* Asymmetric Cinema Grid */}
        <div className="!grid !grid-cols-1 !gap-5 lg:!grid-cols-12">
          <FilmCard
            item={heroFilm}
            paused={filmsPaused}
            onOpen={setActiveFilm}
            className="!h-[340px] sm:!h-[440px] lg:!col-span-8"
          />

          <FilmCard
            item={tallFilm}
            paused={filmsPaused}
            onOpen={setActiveFilm}
            className="!h-[380px] sm:!h-[440px] lg:!col-span-4"
          />

          <FilmCard
            item={bottomLeftFilm}
            paused={filmsPaused}
            onOpen={setActiveFilm}
            className="!h-[290px] sm:!h-[340px] lg:!col-span-6"
          />

          <FilmCard
            item={bottomRightFilm}
            paused={filmsPaused}
            onOpen={setActiveFilm}
            className="!h-[290px] sm:!h-[340px] lg:!col-span-6"
          />
        </div>
      </div>

      {/* Screening Modal */}
      {activeFilm && (
        <div
          onClick={() => setActiveFilm(null)}
          className="!fixed !inset-0 !z-50 !flex !items-center !justify-center !bg-black/80 !p-4 !backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="!grid !w-full !max-w-5xl !grid-cols-1 lg:!grid-cols-12 !overflow-hidden !rounded-[2rem] !border !border-white/15 !bg-[#0A0A0B] !text-white !shadow-2xl"
          >
            <div className="!relative !min-h-[300px] sm:!min-h-[420px] lg:!col-span-8 !bg-black">
              <video
                ref={modalVideoRef}
                src={activeFilm.video}
                poster={activeFilm.poster}
                autoPlay
                loop
                playsInline
                controls
                className="!h-full !w-full !object-cover"
              />

              <div className="!absolute !bottom-4 !left-4 !flex !items-center !gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="!flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/20 !bg-black/70 !text-white !backdrop-blur-md !transition hover:!bg-white hover:!text-neutral-950"
                  aria-label={isPlaying ? "Pause film" : "Play film"}
                >
                  {isPlaying ? <Pause className="!h-4 !w-4" /> : <Play className="!h-4 !w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  className="!flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/20 !bg-black/70 !text-white !backdrop-blur-md !transition hover:!bg-white hover:!text-neutral-950"
                  aria-label={isMuted ? "Unmute film" : "Mute film"}
                >
                  {isMuted ? (
                    <VolumeX className="!h-4 !w-4" />
                  ) : (
                    <Volume2 className="!h-4 !w-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="!flex !flex-col !justify-between lg:!col-span-4 !p-6 sm:!p-7">
              <div>
                <div className="!flex !items-center !justify-between !gap-2">
                  <span className="!rounded-full !bg-white/10 !px-3 !py-1 !text-[11px] !font-bold !text-[#C5F021]">
                    {activeFilm.format}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveFilm(null)}
                    aria-label="Close screening modal"
                    className="!flex !h-9 !w-9 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/15 !text-white !transition hover:!bg-white hover:!text-neutral-950"
                  >
                    <X className="!h-4 !w-4" />
                  </button>
                </div>

                <h3 className="!mt-5 !text-2xl !font-black !tracking-tight">
                  {activeFilm.title}
                </h3>
                <p className="!mt-1 !text-xs !font-semibold !text-neutral-400">
                  {activeFilm.meta}
                </p>
                <p className="!mt-4 !text-sm !leading-relaxed !text-neutral-300">
                  {activeFilm.summary}
                </p>

                <div className="!mt-5 !flex !flex-wrap !gap-2">
                  {activeFilm.deliverables.map((d) => (
                    <span
                      key={d}
                      className="!rounded-full !border !border-white/15 !bg-white/5 !px-3 !py-1 !text-xs !font-medium !text-neutral-200"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              <div className="!mt-8 !flex !flex-col !gap-3">
                <a
                  href={buildWhatsAppUrl(activeFilm.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="!inline-flex !w-full !items-center !justify-center !gap-2 !rounded-xl !bg-[#F04423] !px-4 !py-3 !text-sm !font-bold !text-white !transition hover:!bg-[#d93819]"
                >
                  <MessageCircle className="!h-4 !w-4" />
                  <span>Book a similar film</span>
                </a>

                <div className="!grid !grid-cols-2 !gap-2">
                  {filmItems.map((film, idx) => (
                    <button
                      key={film.id}
                      type="button"
                      onClick={() => setActiveFilm(film)}
                      className={`!cursor-pointer !truncate !rounded-lg !px-2.5 !py-1.5 !text-[11px] !font-semibold !transition ${
                        activeFilm.id === film.id
                          ? "!bg-white !text-neutral-950"
                          : "!bg-white/10 !text-neutral-300 hover:!bg-white/20"
                      }`}
                    >
                      0{idx + 1} · {film.title.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}