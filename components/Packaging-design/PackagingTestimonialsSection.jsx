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
    name: "Ananya Sharma",
    role: "Founder & CEO, AURELIA Lifestyle",
    brand: "MYTHRA",
    metric: "3.1× saves on launch reels",
    quote:
      "ReCreators understood our brand from the very beginning. They transformed our ideas into packaging that feels premium, distinctive and truly reflects our identity. The attention to detail made the entire experience exceptional.",
    image: "/assets/images/landing-page/testimonial2.png",
    video: "/assets/videos/landing-page/testimonials/ella-bhatia.mp4",
    accent: "#E61C6D",
  },
  {
    id: "aviraj-cobalt",
    name: "Rahul Malhotra",
    role: "Chief Technology Officer, NOVEX Solutions",
    brand: "Cobalt",
    metric: "Launched in 4 weeks",
    quote:
      "From the initial concepts to realistic 3D previews and final print-ready artwork, everything was handled with creativity and precision. ReCreators made the entire packaging process smooth and helped us bring our product vision to life.",
    image: "/assets/images/landing-page/testimonial1.png",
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

function TestimonialCard({ item, isVisible, onPlay }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      className={`group !relative !grid !grid-cols-1 sm:!grid-cols-12 !overflow-hidden !rounded-sm !border !border-neutral-200/90 !bg-[#0A0A0B] !text-white !shadow-[0_24px_70px_rgba(10,10,11,0.12)] !transition-all !duration-500 hover:!-translate-y-1 hover:!border-neutral-950/40 hover:!shadow-[0_32px_85px_rgba(10,10,11,0.2)] ${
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
{/* 
        <div className="!pointer-events-none !absolute !inset-0 !bg-gradient-to-t !from-black/55 !via-transparent !to-transparent" /> */}

        {/* Play Trigger */}
        {/* <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPlay(item);
          }}
          aria-label={`Play video testimonial from ${item.name}`}
          className="!absolute !bottom-4 !left-4 !flex !h-12 !w-12 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/40 !bg-white !text-[#0A0A0B] !shadow-[0_12px_30px_rgba(0,0,0,0.4)] !transition-all !duration-300 group-hover:!scale-110 hover:!bg-[#F04423] hover:!text-white hover:!border-[#F04423]"
        >
          <Play className="!ml-0.5 !h-4 !w-4 !fill-current" />
        </button> */}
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
      className="ht-scope !relative !block !border-neutral-200/80 !bg-transparent !py-5 sm:!py-16 !text-neutral-950 !overflow-x-clip"
    >
      <style dangerouslySetInnerHTML={{ __html: sectionStyles }} />

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        {/* Header Row */}
        <div className="!mb-12 !flex !flex-col !items-start !justify-between !gap-6 md:!flex-row md:!items-end">
          <div>
            <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.9rem] !font-light !leading-[1.01] !tracking-[-0.035em] !text-neutral-950">
              Brands we&apos;ve{" "}
              <span className="wa-text-gradient !tracking-[-0.01em]">
                built for.
              </span>
            </h2>
          </div>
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
                  className="wa-gradient !inline-flex !flex-1 !items-center !justify-center !gap-2 !rounded-xl !px-4 !py-3 !text-sm !font-bold !text-white !transition hover:!brightness-110"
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