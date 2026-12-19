"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  X,
  ChevronLeft,
  ChevronRight,
  Quote,
  ArrowUpRight,
} from "lucide-react";

const testimonials = [
  {
    id: "ella-mythra",
    name: "Ella Bhatia",
    role: "Marketing Head, MYTHRA Jewellery",
    brand: "MYTHRA",
    metric: "3.1× saves on launch reels",
    quote:
      "The campaign, the films and the website finally feel like one MYTHRA. People stop scrolling for our pieces now.",
    image: "/assets/images/landing-page/ella.jpg",
    video: "/assets/videos/landing-page/testimonials/ella-bhatia.mp4",
    accent: "#E61C6D",
  },
  {
    id: "aviraj-cobalt",
    name: "Aviraj Sethi",
    role: "Operations Head, Cobalt",
    brand: "Cobalt",
    metric: "Launched in 4 weeks",
    quote:
      "The characters, the card and the whole system were ready to grow with us. We launched without having to explain who we are.",
    image: "/assets/images/landing-page/aviraj.jpg",
    video: "/assets/videos/landing-page/testimonials/aviraj-sethi.mp4",
    accent: "#C5F021",
  },
  {
    id: "rohan-suncomb",
    name: "Rohan Kulkarni",
    role: "Founder, Suncomb Foods",
    brand: "Suncomb",
    metric: "2.4× shelf pickup",
    quote:
      "Seeing the jar and fold lines in 3D saved us two expensive print runs. Retail buyers asked for samples on the first call.",
    image: "/assets/images/landing-page/ella.jpg",
    video: "/assets/videos/landing-page/testimonials/rohan-kulkarni.mp4",
    accent: "#F04423",
  },
  {
    id: "meera-mgcafe",
    name: "Meera Nair",
    role: "Brand Lead, MG Café",
    brand: "MG Café",
    metric: "100% unified touchpoints",
    quote:
      "From cups and sleeves to our storefront signage and reels, every customer feels the exact same warmth.",
    image: "/assets/images/landing-page/aviraj.jpg",
    video: "/assets/videos/landing-page/testimonials/meera-nair.mp4",
    accent: "#164E54",
  },
];

function TestimonialCard({ item, isVisible, onPlay }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      className={`group !relative !grid !grid-cols-1 sm:!grid-cols-12 !overflow-hidden !rounded-[2.15rem] !border !border-neutral-200/90 !bg-[#0A0A0B] !text-white !shadow-[0_24px_70px_rgba(10,10,11,0.12)] !transition-all !duration-500 hover:!-translate-y-1 hover:!border-neutral-950/40 hover:!shadow-[0_32px_85px_rgba(10,10,11,0.2)] ${
        isVisible ? "!opacity-100 !translate-y-0" : "!opacity-0 !translate-y-6"
      }`}
    >
      {/* Left Portrait / Video Frame */}
      <div
        onClick={() => onPlay(item)}
        className="!relative !h-[290px] sm:!h-[350px] sm:!col-span-5 !cursor-pointer !overflow-hidden !bg-neutral-900"
      >
        {!imgFailed ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="!h-full !w-full !object-cover !transition-transform !duration-700 !ease-out group-hover:!scale-105"
          />
        ) : (
          <div className="!flex !h-full !w-full !flex-col !items-center !justify-center !gap-2 !bg-gradient-to-br !from-neutral-800 !to-neutral-950 !p-5 !text-center">
            <span className="!text-2xl !font-black !text-white">
              {item.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </span>
            <p className="!break-all !font-mono !text-[10px] !text-neutral-400">
              public{item.image}
            </p>
          </div>
        )}

        <div className="!pointer-events-none !absolute !inset-0 !bg-gradient-to-t !from-black/55 !via-transparent !to-transparent" />

        {/* Play Trigger */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPlay(item);
          }}
          aria-label={`Play video testimonial from ${item.name}`}
          className="!absolute !bottom-4 !left-4 !flex !h-12 !w-12 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/40 !bg-white !text-[#0A0A0B] !shadow-[0_12px_30px_rgba(0,0,0,0.4)] !transition-all !duration-300 group-hover:!scale-110 hover:!bg-[#F04423] hover:!text-white hover:!border-[#F04423]"
        >
          <Play className="!ml-0.5 !h-4 !w-4 !fill-current" />
        </button>
{/* 
        <span className="!pointer-events-none !absolute !top-4 !left-4 !rounded-full !border !border-white/15 !bg-black/60 !px-3 !py-1 !text-[10px] !font-bold !uppercase !tracking-wider !text-white !backdrop-blur-md">
          {item.brand}
        </span> */}
      </div>

      {/* Right Editorial Quote Panel */}
      <div className="!relative !flex !flex-col !justify-between sm:!col-span-7 !p-6 sm:!p-7">
        {/* Subtle Corner Accent Glow */}
        <div
          aria-hidden="true"
          style={{ backgroundColor: item.accent }}
          className="!pointer-events-none !absolute !-right-16 !-top-16 !h-40 !w-40 !rounded-full !opacity-15 !blur-3xl"
        />

        <div className="!relative !z-10">
          <div className="!flex !items-center !justify-between !gap-2">
            <Quote className="!h-6 !w-6 !text-[#F04423]" />
            {/* <span className="!rounded-full !border !border-white/12 !bg-white/8 !px-3 !py-1 !text-[11px] !font-bold !text-[#C5F021]">
              {item.metric}
            </span> */}
          </div>

          <p className="!mt-4 !text-base sm:!text-[1.08rem] !font-semibold !leading-snug !text-white">
            &ldquo;{item.quote}&rdquo;
          </p>
        </div>

        <div className="!relative !z-10 !mt-6 !flex !items-end !justify-between !gap-3 !border-t !border-white/10 !pt-4">
          <div>
            <p className="!text-sm !font-extrabold !text-white">{item.name}</p>
            <p className="!mt-0.5 !text-xs !text-neutral-400">{item.role}</p>
          </div>
{/* 
          <button
            type="button"
            onClick={() => onPlay(item)}
            className="!inline-flex !cursor-pointer !items-center !gap-1 !text-xs !font-bold !text-neutral-300 !transition hover:!text-[#C5F021]"
          >
            <span>Watch clip</span>
            <ArrowUpRight className="!h-3.5 !w-3.5" />
          </button> */}
        </div>
      </div>
    </article>
  );
}

export default function PackagingTestimonialsSection() {
  const sectionRef = useRef(null);
  const modalVideoRef = useRef(null);

  const [isVisible, setIsVisible] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [activeStory, setActiveStory] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const totalPages = Math.ceil(testimonials.length / 2);
  const visiblePair = testimonials.slice(pageIndex * 2, pageIndex * 2 + 2);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!activeStory) return;
    setIsPlaying(true);
    setIsMuted(false);
    setVideoFailed(false);

    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveStory(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeStory]);

  useEffect(() => {
    const el = modalVideoRef.current;
    if (!el || videoFailed) return;
    el.muted = isMuted;
    if (isPlaying) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [isPlaying, isMuted, activeStory, videoFailed]);

  return (
    <section
      ref={sectionRef}
      id="brands"
      className="!relative !block !border-t !border-neutral-200/80 !bg-white !py-12 sm:!py-16 !text-neutral-950 !overflow-x-clip"
    >
      {/* Clean White Studio Grid & Cohesive Ambient Glows */}
      {/* <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !inset-0 !bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] !bg-[length:28px_28px] !opacity-40"
      />
      <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !-left-36 !top-24 !h-[420px] !w-[420px] !rounded-full !bg-[#E61C6D]/8 !blur-3xl"
      />
      <div
        aria-hidden="true"
        className="!pointer-events-none !absolute !-right-36 !bottom-20 !h-[420px] !w-[420px] !rounded-full !bg-[#C5F021]/14 !blur-3xl"
      /> */}

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        {/* Header Row */}
        <div className="!mb-12 !flex !flex-col !items-start !justify-between !gap-6 md:!flex-row md:!items-end">
          <div>
            {/* <div className="!mb-4 !inline-flex !items-center !gap-2 !rounded-full !border !border-neutral-200 !bg-white !px-3.5 !py-1.5 !text-xs !font-bold !text-neutral-800 !shadow-2xs">
              <Sparkles className="!h-3.5 !w-3.5 !text-[#E61C6D]" />
              <span>Client Stories · Verified Launches</span>
            </div> */}

            <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.9rem] !font-black !leading-[1.01] !tracking-[-0.035em] !text-neutral-950">
              Brands we&apos;ve{" "}
              <span className="!font-serif !font-medium !italic !tracking-[-0.01em] !text-[#F04423]">
                built for.
              </span>
            </h2>
          </div>

          {/* Pagination Controls */}
          {/* <div className="!flex !items-center !gap-2.5">
            <button
              type="button"
              onClick={() => setPageIndex((p) => (p - 1 + totalPages) % totalPages)}
              aria-label="Previous client stories"
              className="!flex !h-11 !w-11 !cursor-pointer !items-center !justify-center !rounded-full !border !border-neutral-300 !bg-white !text-neutral-900 !transition hover:!border-[#0A0A0B] hover:!bg-[#0A0A0B] hover:!text-white"
            >
              <ChevronLeft className="!h-4 !w-4" />
            </button>
            <span className="!px-2 !text-xs !font-extrabold !text-neutral-700 !tabular-nums">
              0{pageIndex + 1} / 0{totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPageIndex((p) => (p + 1) % totalPages)}
              aria-label="Next client stories"
              className="!flex !h-11 !w-11 !cursor-pointer !items-center !justify-center !rounded-full !border !border-neutral-300 !bg-white !text-neutral-900 !transition hover:!border-[#0A0A0B] hover:!bg-[#0A0A0B] hover:!text-white"
            >
              <ChevronRight className="!h-4 !w-4" />
            </button>
          </div> */}
        </div>

        {/* 2-Card Editorial Grid */}
        <div className="!grid !grid-cols-1 !gap-6 xl:!grid-cols-2">
          {visiblePair.map((item) => (
            <TestimonialCard
              key={item.id}
              item={item}
              isVisible={isVisible}
              onPlay={setActiveStory}
            />
          ))}
        </div>

        {/* Subtle Brand Roster Bar */}
        {/* <div className="!mt-12 !flex !flex-wrap !items-center !justify-between !gap-4 !rounded-2xl !border !border-neutral-200/80 !bg-neutral-50/80 !px-6 !py-4">
          <span className="!text-[11px] !font-extrabold !uppercase !tracking-[0.18em] !text-neutral-500">
            Trusted across D2C, fintech &amp; editorial
          </span>
          <div className="!flex !flex-wrap !items-center !gap-x-7 !gap-y-2">
            {testimonials.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveStory(t)}
                className="!cursor-pointer !text-sm !font-black !tracking-tight !text-neutral-800 !transition hover:!text-[#F04423]"
              >
                {t.brand}
              </button>
            ))}
          </div>
        </div> */}
      </div>

      {/* Video Story Modal */}
      {activeStory && (
        <div
          onClick={() => setActiveStory(null)}
          className="!fixed !inset-0 !z-50 !flex !items-center !justify-center !bg-black/80 !p-4 !backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="!grid !w-full !max-w-4xl !grid-cols-1 md:!grid-cols-12 !overflow-hidden !rounded-[2rem] !border !border-white/15 !bg-[#0A0A0B] !text-white !shadow-2xl"
          >
            <div className="!relative !h-[380px] md:!col-span-6 md:!h-[480px] !bg-black">
              {!videoFailed ? (
                <video
                  ref={modalVideoRef}
                  src={activeStory.video}
                  poster={activeStory.image}
                  autoPlay
                  loop
                  playsInline
                  controls
                  onError={() => setVideoFailed(true)}
                  className="!h-full !w-full !object-cover"
                />
              ) : (
                <img
                  src={activeStory.image}
                  alt={activeStory.name}
                  className="!h-full !w-full !object-cover"
                />
              )}

              {!videoFailed && (
                <div className="!absolute !bottom-4 !left-4 !flex !items-center !gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? "Pause clip" : "Play clip"}
                    className="!flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/20 !bg-black/70 !text-white !backdrop-blur-md !transition hover:!bg-white hover:!text-neutral-950"
                  >
                    {isPlaying ? <Pause className="!h-4 !w-4" /> : <Play className="!h-4 !w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    aria-label={isMuted ? "Unmute clip" : "Mute clip"}
                    className="!flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/20 !bg-black/70 !text-white !backdrop-blur-md !transition hover:!bg-white hover:!text-neutral-950"
                  >
                    {isMuted ? (
                      <VolumeX className="!h-4 !w-4" />
                    ) : (
                      <Volume2 className="!h-4 !w-4" />
                    )}
                  </button>
                </div>
              )}
            </div>

            <div className="!flex !flex-col !justify-between md:!col-span-6 !p-6 sm:!p-8">
              <div>
                <div className="!flex !items-center !justify-between">
                  <span className="!rounded-full !bg-white/10 !px-3 !py-1 !text-xs !font-bold !text-[#C5F021]">
                    {activeStory.metric}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveStory(null)}
                    aria-label="Close testimonial modal"
                    className="!flex !h-9 !w-9 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/15 !text-white !transition hover:!bg-white hover:!text-neutral-950"
                  >
                    <X className="!h-4 !w-4" />
                  </button>
                </div>

                <p className="!mt-6 !text-xl !font-bold !leading-snug !text-white">
                  &ldquo;{activeStory.quote}&rdquo;
                </p>

                <div className="!mt-6">
                  <p className="!text-base !font-black !text-white">{activeStory.name}</p>
                  <p className="!text-xs !text-neutral-400">{activeStory.role}</p>
                </div>
              </div>

              <div className="!mt-8 !flex !items-center !justify-between !gap-3">
                <a
                  href="#inquiry"
                  onClick={() => setActiveStory(null)}
                  className="!inline-flex !flex-1 !items-center !justify-center !gap-2 !rounded-xl !bg-[#F04423] !px-4 !py-3 !text-sm !font-bold !text-white !transition hover:!bg-[#d93819]"
                >
                  <span>Build something like this</span>
                  <ArrowUpRight className="!h-4 !w-4" />
                </a>

                <div className="!flex !items-center !gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStory((prev) => {
                        const idx = testimonials.findIndex((t) => t.id === prev?.id);
                        return testimonials[(idx - 1 + testimonials.length) % testimonials.length];
                      })
                    }
                    aria-label="Previous client"
                    className="!flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/15 !text-white !transition hover:!bg-white hover:!text-neutral-950"
                  >
                    <ChevronLeft className="!h-4 !w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStory((prev) => {
                        const idx = testimonials.findIndex((t) => t.id === prev?.id);
                        return testimonials[(idx + 1) % testimonials.length];
                      })
                    }
                    aria-label="Next client"
                    className="!flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/15 !text-white !transition hover:!bg-white hover:!text-neutral-950"
                  >
                    <ChevronRight className="!h-4 !w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}