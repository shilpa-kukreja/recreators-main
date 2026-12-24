// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import {
//   MessageCircle,
//   Sparkles,
//   Pause,
//   Play,
//   Volume2,
//   VolumeX,
// } from "lucide-react";

// const WHATSAPP_NUMBER = "919811247795";

// const socialPills = [
//   "Monthly posts",
//   "Reels",
//   "Ad creatives",
//   "Carousels",
//   "Emailers",
// ];

// const leftColumnItems = [
//   {
//     id: "route-365",
//     title: "365 Days of Data",
//     tag: "Ad creative",
//     image: "/assets/images/landing-page/A.png",
//   },
//   {
//     id: "mythra-myth",
//     title: "Born of Ancient Myth",
//     tag: "Editorial post",
//     image: "/assets/images/landing-page/B.png",
//   },
//   {
//     id: "mg-espresso",
//     title: "Espresso Yourself",
//     tag: "Carousel",
//     image: "/assets/images/landing-page/C.png",
//   },
//   {
//     id: "sunset-grid",
//     title: "Campaign Frame",
//     tag: "Launch feed",
//     image: "/assets/images/landing-page/D.png",
//   },
// ];

// const rightColumnItems = [
//   {
//     id: "cobalt-card",
//     title: "Cobalt Limits",
//     tag: "Paid social",
//     image: "/assets/images/landing-page/E.png",
//   },
//   {
//     id: "violet-ring",
//     title: "Fine Jewelry Reel",
//     tag: "Story frame",
//     image: "/assets/images/landing-page/F.png",
//   },
//   {
//     id: "sharjah-business",
//     title: "Sharjah Publishing",
//     tag: "Lead ad",
//     image: "/assets/images/landing-page/G.png",
//   },
//   {
//     id: "wheels-track",
//     title: "Track Your Wheels",
//     tag: "Performance",
//     image: "/assets/images/landing-page/H.png",
//   },
// ];

// const centerReel = {
//   title: "Kokumba Reel",
//   tag: "Auto-playing 3D Reel",
//   video: "/assets/images/landing-page/v-kok.mp4",
//   poster: "/assets/images/landing-page/social/kokumba-poster.webp",
// };

// function buildWhatsAppUrl() {
//   const text = encodeURIComponent(
//     "Hi Recreators, I want to ask about social media feeds, reels, and ad creatives."
//   );
//   return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
// }

// function FeedCard({ item }) {
//   const [failed, setFailed] = useState(false);

//   return (
//     <article className="group !relative !overflow-hidden !rounded-sm !border !border-neutral-200/90 !bg-neutral-950 !shadow-[0_14px_34px_rgba(10,10,11,0.09)]">
//       {!failed ? (
//         <img
//           src={item.image}
//           alt={item.title}
//           loading="lazy"
//           decoding="async"
//           onError={() => setFailed(true)}
//           className="!aspect-[4/5] !w-full !object-cover !transition-transform !duration-700 !ease-out group-hover:!scale-105"
//         />
//       ) : (
//         <div className="!flex !aspect-[4/5] !w-full !flex-col !items-center !justify-center !gap-1.5 !bg-neutral-900 !p-4 !text-center !text-neutral-300">
//           {/* <span className="!rounded-full !border !border-white/15 !bg-white/10 !px-2.5 !py-0.5 !text-[10px] !font-bold !uppercase !tracking-wider">
//             {item.tag}
//           </span> */}
//           <p className="!break-all !font-mono !text-[10px] !text-neutral-400">
//             public{item.image}
//           </p>
//         </div>
//       )}

//       {/* <div className="!pointer-events-none !absolute !inset-0 !bg-gradient-to-t !from-black/65 !via-transparent !to-transparent" /> */}
//       {/* <div className="!absolute !bottom-3 !left-3 !rounded-full !bg-neutral-950/80 !px-3 !py-1 !text-[11px] !font-semibold !text-white !backdrop-blur-md">
//         {item.title}
//       </div> */}
//     </article>
//   );
// }

// function VerticalMarqueeColumn({ items, direction = "up", paused = false, speed = 0.45 }) {
//   const trackRef = useRef(null);
//   const offsetRef = useRef(0);
//   const [translateY, setTranslateY] = useState(0);

//   useEffect(() => {
//     let rafId = 0;
//     let lastTime = performance.now();

//     const step = (now) => {
//       const dt = Math.min(48, now - lastTime);
//       lastTime = now;

//       const track = trackRef.current;
//       if (track && !paused) {
//         const halfHeight = track.scrollHeight / 2;
//         if (halfHeight > 0) {
//           const delta = (dt * speed) / 16.67;
//           if (direction === "up") {
//             offsetRef.current -= delta;
//             if (Math.abs(offsetRef.current) >= halfHeight) {
//               offsetRef.current = 0;
//             }
//           } else {
//             offsetRef.current += delta;
//             if (offsetRef.current >= 0) {
//               offsetRef.current = -halfHeight;
//             }
//           }
//           setTranslateY(offsetRef.current);
//         }
//       }

//       rafId = window.requestAnimationFrame(step);
//     };

//     rafId = window.requestAnimationFrame(step);
//     return () => window.cancelAnimationFrame(rafId);
//   }, [direction, paused, speed]);

//   const duplicated = [...items, ...items];

//   return (
//     <div className="!relative !h-[540px] sm:!h-[620px] !overflow-hidden !rounded-[1.75rem]">
//       <div
//         ref={trackRef}
//         style={{ transform: `translate3d(0, ${translateY.toFixed(2)}px, 0)` }}
//         className="!flex !flex-col !gap-4 !will-change-transform"
//       >
//         {duplicated.map((item, idx) => (
//           <FeedCard key={`${item.id}-${idx}`} item={item} />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default function PackagingSocialFeedSection() {
//   const videoRef = useRef(null);
//   const [paused, setPaused] = useState(false);
//   const [muted, setMuted] = useState(true);
//   const [videoFailed, setVideoFailed] = useState(false);
//   const [posterFailed, setPosterFailed] = useState(false);

//   useEffect(() => {
//     const el = videoRef.current;
//     if (!el || videoFailed) return;
//     if (paused) {
//       el.pause();
//     } else {
//       el.play().catch(() => {});
//     }
//   }, [paused, videoFailed]);

//   return (
//     <section
//       id="social-media"
//       className="!relative !block !border-t !border-neutral-200/80 !bg-white !py-24 sm:!py-32 !text-neutral-950 !overflow-x-clip"
//     >
//       {/* Matching White Studio Grid & Soft Ambient Glows */}
//       {/* <div
//         aria-hidden="true"
//         className="!pointer-events-none !absolute !inset-0 !bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] !bg-[length:28px_28px] !opacity-40"
//       /> */}
//       {/* <div
//         aria-hidden="true"
//         className="!pointer-events-none !absolute !-right-32 !top-24 !h-[420px] !w-[420px] !rounded-full !bg-[#E61C6D]/9 !blur-3xl"
//       /> */}
//       {/* <div
//         aria-hidden="true"
//         className="!pointer-events-none !absolute !-left-32 !bottom-20 !h-[400px] !w-[400px] !rounded-full !bg-[#C5F021]/14 !blur-3xl"
//       /> */}

//       <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
//         <div className="!grid !grid-cols-1 !items-center !gap-12 lg:!grid-cols-12 lg:!gap-10">
//           {/* Left Editorial Column */}
//           <div className="lg:!col-span-5">
//             {/* <div className="!mb-5 !inline-flex !items-center !gap-2 !rounded-full !border !border-neutral-200 !bg-white !px-3.5 !py-1.5 !text-xs !font-bold !text-neutral-800 !shadow-2xs">
//               <Sparkles className="!h-3.5 !w-3.5 !text-[#E61C6D]" />
//               <span>Always-On Content Engine</span>
//             </div> */}

//             <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.85rem] !font-black !leading-[1.01] !tracking-[-0.035em] !text-neutral-950">
//               A feed that looks
//               <span className="!mt-1 !block !font-serif !font-medium !italic !tracking-[-0.01em] !text-[#F04423]">
//                 like one brand.
//               </span>
//             </h2>

//             <p className="!mt-6 !max-w-md !text-base sm:!text-lg !leading-relaxed !text-neutral-600">
//               We plan, design and edit your posts, reels and ad creatives. Same
//               colours, same voice, every time, with 3D when a photo won&apos;t do.
//             </p>

//             {/* Capability Pills */}
//             <div className="!mt-7 !flex !flex-wrap !gap-2">
//               {socialPills.map((pill) => (
//                 <span
//                   key={pill}
//                   className="!rounded-full !border !border-neutral-200 !bg-white !px-3.5 !py-2 !text-xs sm:!text-sm !font-semibold !text-neutral-800 !shadow-2xs !transition hover:!border-neutral-950 hover:!bg-neutral-950 hover:!text-white"
//                 >
//                   {pill}
//                 </span>
//               ))}
//             </div>

//             {/* CTA + Motion Toggle */}
//             <div className="!mt-8 !flex !flex-wrap !items-center !gap-3.5">
//               <a
//                 href={buildWhatsAppUrl()}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="group !inline-flex !items-center !gap-2.5 !rounded-xl !bg-[#F04423] !px-6 !py-3.5 !text-sm !font-bold !text-white !shadow-[0_12px_30px_rgba(240,68,35,0.28)] !transition-all !duration-200 hover:!-translate-y-0.5 hover:!bg-[#d93819]"
//               >
//                 <MessageCircle className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!scale-110" />
//                 <span>Ask about social media</span>
//               </a>

//               <button
//                 type="button"
//                 onClick={() => setPaused((p) => !p)}
//                 className="!inline-flex !cursor-pointer !items-center !gap-2 !rounded-xl !border !border-neutral-200 !bg-white !px-4 !py-3.5 !text-xs !font-bold !text-neutral-900 !transition hover:!border-neutral-950 hover:!bg-neutral-950 hover:!text-white"
//               >
//                 {paused ? <Play className="!h-4 !w-4" /> : <Pause className="!h-4 !w-4" />}
//                 <span>{paused ? "Resume feed" : "Pause feed"}</span>
//               </button>
//             </div>
//           </div>

//           {/* Right 3-Column Counter-Scrolling Feed + Center Phone Reel */}
//           <div
//             onMouseEnter={() => setPaused(true)}
//             onMouseLeave={() => setPaused(false)}
//             className="lg:!col-span-7 !relative"
//           >
//             {/* Top & Bottom White Edge Fades */}
//             <div
//               aria-hidden="true"
//               className="!pointer-events-none !absolute !top-0 !left-0 !right-0 !z-20 !h-20 !bg-gradient-to-b !from-white !to-transparent"
//             />
//             <div
//               aria-hidden="true"
//               className="!pointer-events-none !absolute !bottom-0 !left-0 !right-0 !z-20 !h-20 !bg-gradient-to-t !from-white !to-transparent"
//             />

//             <div className="!grid !grid-cols-1 sm:!grid-cols-12 !gap-4 !items-center">
//               {/* Left Column: Running UP */}
//               <div className="sm:!col-span-4">
//                 <VerticalMarqueeColumn
//                   items={leftColumnItems}
//                   direction="up"
//                   paused={paused}
//                   speed={0.48}
//                 />
//               </div>

//               {/* Middle Column: Centered Phone Video Reel */}
//               <div className="sm:!col-span-4 !flex !items-center !justify-center">
//                 <div className="!relative !h-[470px] sm:!h-[520px] !w-[255px] sm:!w-full !overflow-hidden !rounded-[2.6rem] !border-[7px] !border-[#0A0A0B] !bg-[#0A0A0B] !shadow-[0_32px_85px_rgba(10,10,11,0.24)] !ring-1 !ring-black/10">
//                   {/* Top Speaker Notch */}
//                   <div
//                     aria-hidden="true"
//                     className="!pointer-events-none !absolute !top-2.5 !left-1/2 !z-30 !h-4 !w-24 !-translate-x-1/2 !rounded-full !bg-[#0A0A0B]"
//                   />

//                   {!videoFailed ? (
//                     <video
//                       ref={videoRef}
//                       src={centerReel.video}
//                       poster={!posterFailed ? centerReel.poster : undefined}
//                       autoPlay={!paused}
//                       loop
//                       muted={muted}
//                       playsInline
//                       preload="metadata"
//                       onError={() => setVideoFailed(true)}
//                       className="!h-full !w-full !object-cover"
//                     />
//                   ) : !posterFailed ? (
//                     <img
//                       src={centerReel.poster}
//                       alt={centerReel.title}
//                       onError={() => setPosterFailed(true)}
//                       className="!h-full !w-full !object-cover"
//                     />
//                   ) : (
//                     <div className="!flex !h-full !w-full !flex-col !items-center !justify-center !gap-2 !bg-gradient-to-b !from-[#F5B700] !to-[#D98200] !p-5 !text-center !text-neutral-950">
//                       <span className="!rounded-full !bg-black/15 !px-3 !py-1 !text-[10px] !font-extrabold !uppercase !tracking-wider">
//                         Reel Video
//                       </span>
//                       <p className="!break-all !font-mono !text-[10px] !opacity-80">
//                         public{centerReel.video}
//                       </p>
//                     </div>
//                   )}

//                   {/* Reel Controls */}
//                   <div className="!absolute !bottom-4 !left-3.5 !right-3.5 !z-20 !flex !items-center !justify-between !gap-2">
//                     {/* <span className="!rounded-full !bg-black/65 !px-3 !py-1 !text-[11px] !font-semibold !text-white !backdrop-blur-md">
//                       {centerReel.title}
//                     </span> */}

//                     {!videoFailed && (
//                       <button
//                         type="button"
//                         onClick={() => setMuted((m) => !m)}
//                         aria-label={muted ? "Unmute reel video" : "Mute reel video"}
//                         className="!flex !h-8 !w-8 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/20 !bg-black/65 !text-white !backdrop-blur-md !transition hover:!bg-white hover:!text-neutral-950"
//                       >
//                         {muted ? (
//                           <VolumeX className="!h-3.5 !w-3.5" />
//                         ) : (
//                           <Volume2 className="!h-3.5 !w-3.5" />
//                         )}
//                       </button>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               {/* Right Column: Running DOWN */}
//               <div className="sm:!col-span-4">
//                 <VerticalMarqueeColumn
//                   items={rightColumnItems}
//                   direction="down"
//                   paused={paused}
//                   speed={0.48}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  MessageCircle,
  Sparkles,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";

const WHATSAPP_NUMBER = "919811247795";

const socialPills = [
  "Monthly posts",
  "Reels",
  "Ad creatives",
  "Carousels",
  "Emailers",
];

const leftColumnItems = [
  {
    id: "route-365",
    title: "365 Days of Data",
    tag: "Ad creative",
    image: "/assets/images/landing-page/A.png",
  },
  {
    id: "mythra-myth",
    title: "Born of Ancient Myth",
    tag: "Editorial post",
    image: "/assets/images/landing-page/B.png",
  },
  {
    id: "mg-espresso",
    title: "Espresso Yourself",
    tag: "Carousel",
    image: "/assets/images/landing-page/012.png",
  },
  {
    id: "sunset-grid",
    title: "Campaign Frame",
    tag: "Launch feed",
    image: "/assets/images/landing-page/D.png",
  },
];

const rightColumnItems = [
  {
    id: "cobalt-card",
    title: "Cobalt Limits",
    tag: "Paid social",
    image: "/assets/images/landing-page/E.png",
  },
  {
    id: "violet-ring",
    title: "Fine Jewelry Reel",
    tag: "Story frame",
    image: "/assets/images/landing-page/F.png",
  },
  {
    id: "sharjah-business",
    title: "Sharjah Publishing",
    tag: "Lead ad",
    image: "/assets/images/landing-page/G.png",
  },
  {
    id: "wheels-track",
    title: "Track Your Wheels",
    tag: "Performance",
    image: "/assets/images/landing-page/H.png",
  },
];

const centerReel = {
  title: "Kokumba Reel",
  tag: "Auto-playing 3D Reel",
  video: "/assets/images/landing-page/recreatorsmobilevideo.mp4",
  poster: "/assets/images/landing-page/social/kokumba-poster.webp",
};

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

const CARD_SHAPE = "polygon(0 0, 100% 0, 100% 92%, 92% 100%, 0 100%)";
const CARD_POINTS = "0,0 100,0 100,92 92,100 0,100";

function buildWhatsAppUrl() {
  const text = encodeURIComponent(
    "Hi Recreators, I want to ask about social media feeds, reels, and ad creatives."
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

function FeedCard({ item }) {
  const [failed, setFailed] = useState(false);

  return (
    <article className="group !relative !w-full !shrink-0">
      <div
        style={{ clipPath: CARD_SHAPE, WebkitClipPath: CARD_SHAPE }}
        className="!relative !aspect-[4/5] !w-full !overflow-hidden !bg-neutral-950"
      >
        {!failed ? (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="!h-full !w-full !object-cover !transition-transform !duration-700 !ease-out group-hover:!scale-105"
          />
        ) : (
          <div className="!flex !h-full !w-full !flex-col !items-center !justify-center !gap-1.5 !bg-neutral-900 !p-4 !text-center !text-neutral-300">
            <p className="!break-all !font-mono !text-[10px] !text-neutral-400">
              public{item.image}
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

function VerticalMarqueeColumn({
  items,
  direction = "up",
  paused = false,
  speed = 0.45,
  isMobile = false,
}) {
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const [translateY, setTranslateY] = useState(0);

  useEffect(() => {
    // ✅ Skip the animation entirely on mobile — column is static stacked cards
    if (isMobile) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      const track = trackRef.current;
      if (track && !paused) {
        const halfHeight = track.scrollHeight / 2;
        if (halfHeight > 0) {
          const delta = (dt * speed) / 16.67;
          if (direction === "up") {
            offsetRef.current -= delta;
            if (Math.abs(offsetRef.current) >= halfHeight) {
              offsetRef.current = 0;
            }
          } else {
            offsetRef.current += delta;
            if (offsetRef.current >= 0) {
              offsetRef.current = -halfHeight;
            }
          }
          setTranslateY(offsetRef.current);
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [direction, paused, speed, isMobile]);

  // ✅ MOBILE: Show ALL items stacked vertically, static, one after another
  if (isMobile) {
    return (
      <div className="!relative !flex !flex-col !gap-4">
        {items.map((item) => (
          <FeedCard key={item.id} item={item} />
        ))}
      </div>
    );
  }

  // ✅ DESKTOP: Original marquee (duplicated items, fixed height, animated)
  const duplicated = [...items, ...items];

  return (
    <div className="!relative !h-[620px] !overflow-hidden !rounded-sm">
      <div
        ref={trackRef}
        style={{ transform: `translate3d(0, ${translateY.toFixed(2)}px, 0)` }}
        className="!flex !flex-col !gap-4 !will-change-transform"
      >
        {duplicated.map((item, idx) => (
          <FeedCard key={`${item.id}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function PackagingSocialFeedSection() {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const handler = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || videoFailed) return;
    if (paused) {
      el.pause();
    } else {
      el.play().catch(() => {});
    }
  }, [paused, videoFailed]);

  return (
    <section
      id="social-media"
      className="ht-scope !relative !block !border-neutral-200/80 !bg-transparent !py-8 sm:!py-16 !text-neutral-950 !overflow-x-clip"
    >
      <style dangerouslySetInnerHTML={{ __html: sectionStyles }} />

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        <div className="!grid !grid-cols-1 !items-center !gap-12 lg:!grid-cols-12 lg:!gap-10">
          {/* Left Editorial Column */}
          <div className="lg:!col-span-5">
            <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.85rem] !font-light !leading-[1.01] !tracking-[-0.035em] !text-neutral-950">
              What you get
              <span className="wa-text-gradient !mt-1 !block !tracking-[-0.01em]">
                with every project
              </span>
            </h2>

            <div className="!mt-6 !max-w-md !space-y-1">
              {[
                "Original packaging concept, made for your brand",
                "Structural dieline with cut, fold and glue lines",
                "Master artwork files with all layers, colours and finishes",
                "Print-ready PDFs to your printer’s specs",
                "3D previews of the final pack",
                "3D-printed sample (on request)",
                "E-commerce and social media renders",
                "Artwork for every SKU and size in the range",
              ].map((point, index) => (
                <div key={index} className="!flex !items-start !gap-3">
                  <span className="!mt-2 !h-2 !w-2 !shrink-0 !rounded-full !bg-orange-500" />
                  <p className="!text-sm sm:!text-base !leading-relaxed !text-neutral-600">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA + Motion Toggle */}
            <div className="!mt-8 !flex !flex-wrap !items-center !gap-3.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-gradient group !inline-flex !items-center !gap-2.5 !rounded-xl !px-6 !py-3.5 !text-sm !font-bold !text-white !shadow-[0_12px_30px_rgba(240,68,35,0.28)] !transition-all !duration-200 hover:!-translate-y-0.5 hover:!brightness-110"
              >
                <MessageCircle className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!scale-110" />
                <span>Ask about your pack </span>
              </a>

              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="!inline-flex !cursor-pointer !items-center !gap-2 !rounded-xl !border !border-neutral-200 !bg-white !px-4 !py-3.5 !text-xs !font-bold !text-neutral-900 !transition hover:!border-neutral-950 hover:!bg-neutral-950 hover:!text-white"
              >
                {paused ? <Play className="!h-4 !w-4" /> : <Pause className="!h-4 !w-4" />}
                <span>
                  {paused
                    ? isMobile
                      ? "Play video"
                      : "Resume feed"
                    : isMobile
                      ? "Pause video"
                      : "Pause feed"}
                </span>
              </button>
            </div>
          </div>

          {/* Right Column */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="lg:!col-span-7 !relative"
          >
            {/* ✅ Hide fade overlays on mobile — they'd cover the first/last stacked card */}
            <div
              aria-hidden="true"
              className="!hidden sm:!block !pointer-events-none !absolute !top-0 !left-0 !right-0 !z-20 !h-20 !bg-gradient-to-b !from-white !to-transparent"
            />
            <div
              aria-hidden="true"
              className="!hidden sm:!block !pointer-events-none !absolute !bottom-0 !left-0 !right-0 !z-20 !h-20 !bg-gradient-to-t !from-white !to-transparent"
            />

            <div className="!grid !grid-cols-1 sm:!grid-cols-12 !gap-4 !items-center">
              {/* Left Column */}
              <div className="sm:!col-span-4">
                <VerticalMarqueeColumn
                  items={leftColumnItems}
                  direction="up"
                  paused={paused}
                  speed={0.48}
                  isMobile={isMobile}
                />
              </div>

              {/* Middle Column: Phone Video Reel */}
              <div className="sm:!col-span-4 !flex !items-center !justify-center">
                <div className="!relative !h-[470px] sm:!h-[520px] !w-[255px] sm:!w-full !overflow-hidden !rounded-[2.6rem] !border-[7px] !border-[#0A0A0B] !bg-[#0A0A0B] !shadow-[0_32px_85px_rgba(10,10,11,0.24)] !ring-1 !ring-black/10">
                  <div
                    aria-hidden="true"
                    className="!pointer-events-none !absolute !top-2.5 !left-1/2 !z-30 !h-4 !w-24 !-translate-x-1/2 !rounded-full !bg-[#0A0A0B]"
                  />

                  {!videoFailed ? (
                    <video
                      ref={videoRef}
                      src={centerReel.video}
                      poster={!posterFailed ? centerReel.poster : undefined}
                      autoPlay={!paused}
                      loop
                      muted={muted}
                      playsInline
                      preload="metadata"
                      onError={() => setVideoFailed(true)}
                      className="!h-full !w-full !object-cover"
                    />
                  ) : !posterFailed ? (
                    <img
                      src={centerReel.poster}
                      alt={centerReel.title}
                      onError={() => setPosterFailed(true)}
                      className="!h-full !w-full !object-cover"
                    />
                  ) : (
                    <div className="!flex !h-full !w-full !flex-col !items-center !justify-center !gap-2 !bg-gradient-to-b !from-[#F5B700] !to-[#D98200] !p-5 !text-center !text-neutral-950">
                      <span className="!rounded-full !bg-black/15 !px-3 !py-1 !text-[10px] !font-extrabold !uppercase !tracking-wider">
                        Reel Video
                      </span>
                      <p className="!break-all !font-mono !text-[10px] !opacity-80">
                        public{centerReel.video}
                      </p>
                    </div>
                  )}

                  <div className="!absolute !bottom-4 !left-3.5 !right-3.5 !z-20 !flex !items-center !justify-between !gap-2">
                    {!videoFailed && (
                      <button
                        type="button"
                        onClick={() => setMuted((m) => !m)}
                        aria-label={muted ? "Unmute reel video" : "Mute reel video"}
                        className="!flex !h-8 !w-8 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/20 !bg-black/65 !text-white !backdrop-blur-md !transition hover:!bg-white hover:!text-neutral-950"
                      >
                        {muted ? (
                          <VolumeX className="!h-3.5 !w-3.5" />
                        ) : (
                          <Volume2 className="!h-3.5 !w-3.5" />
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="sm:!col-span-4">
                <VerticalMarqueeColumn
                  items={rightColumnItems}
                  direction="down"
                  paused={paused}
                  speed={0.48}
                  isMobile={isMobile}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}