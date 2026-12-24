// "use client";

// import React, { useEffect, useState } from "react";
// import { MessageCircle, ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";

// const WHATSAPP_NUMBER = "919811247795";

// const brandingPills = [
//   "Name and logo",
//   "Colours and type",
//   "Brand guidelines",
//   "Characters and illustration",
//   "Stationery and signs",
// ];

// const brandCards = [
//   {
//     id: "cobalt",
//     title: "Cobalt",
//     tag: "Name and logo",
//     image: "/assets/images/landing-page/M.png",
//     summary: "Distinctive wordmark, card system, and digital-first visual hierarchy built for instant trust.",
//     deliverables: ["Identity Audit", "Wordmark & Icon", "Card System"],
//     accent: "#E61C6D",
//   },
//   {
//     id: "mg-cafe",
//     title: "MG Café",
//     tag: "Stationery and signs",
//     image: "/assets/images/landing-page/b-store.webp",
//     summary: "Storefront signage, menu architecture, and warm tactile print touchpoints across locations.",
//     deliverables: ["Fascia & Wayfinding", "Cups & Sleeves", "In-Store Print"],
//     accent: "#F04423",
//   },
//   {
//     id: "burgon",
//     title: "Burgon",
//     tag: "Characters and illustration",
//     image: "/assets/images/landing-page/b-stickers.webp",
//     summary: "Expressive mascot cast, sticker packs, and playful campaign graphics engineered for high recall.",
//     deliverables: ["Character Library", "Sticker System", "Social Kit"],
//     accent: "#C5F021",
//   },
//   {
//     id: "mythra",
//     title: "MYTHRA",
//     tag: "Brand guidelines",
//     image: "/assets/images/landing-page/b-bonefire.webp",
//     summary: "Comprehensive typography rules, spacing grids, and print-to-web usage standards.",
//     deliverables: ["Design Manual", "Grid Specs", "Asset Tokens"],
//     accent: "#164E54",
//   },
//   {
//     id: "bonefire",
//     title: "Bonefire",
//     tag: "Colours and type",
//     image: "/assets/images/landing-page/b-stationery.webp",
//     summary: "High-contrast palette engineering and editorial stationery built to command attention.",
//     deliverables: ["Color System", "Type Pairing", "Executive Kit"],
//     accent: "#F04423",
//   },
// ];

// function buildWhatsAppUrl(topic) {
//   const text = encodeURIComponent(
//     `Hi Recreators, I'd like to discuss branding for ${topic}.`
//   );
//   return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
// }

// function BrandMedia({ src, alt, className = "" }) {
//   const [failed, setFailed] = useState(false);

//   if (failed) {
//     return (
//       <div className="!flex !h-full !w-full !flex-col !items-center !justify-center !gap-2 !bg-[#0A0A0B] !p-6 !text-center !text-neutral-200">
//         <span className="!rounded-full !border !border-white/15 !bg-white/10 !px-3 !py-1 !text-[11px] !font-semibold !uppercase !tracking-wider">
//           Missing asset
//         </span>
//         <p className="!max-w-[240px] !break-all !font-mono !text-[11px] !text-neutral-400">
//           public{src}
//         </p>
//       </div>
//     );
//   }

//   return (
//     <img
//       src={src}
//       alt={alt}
//       loading="lazy"
//       decoding="async"
//       onError={() => setFailed(true)}
//       className={className}
//     />
//   );
// }

// export default function PackagingBrandingSection() {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [selectedIndex, setSelectedIndex] = useState(null);

//   useEffect(() => {
//     if (selectedIndex === null) return;
//     const onKeyDown = (e) => {
//       if (e.key === "Escape") setSelectedIndex(null);
//       if (e.key === "ArrowRight") {
//         setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % brandCards.length));
//       }
//       if (e.key === "ArrowLeft") {
//         setSelectedIndex((prev) =>
//           prev === null ? 0 : (prev - 1 + brandCards.length) % brandCards.length
//         );
//       }
//     };
//     window.addEventListener("keydown", onKeyDown);
//     return () => window.removeEventListener("keydown", onKeyDown);
//   }, [selectedIndex]);

//   const activeBrand = brandCards[activeIndex] || brandCards[0];
//   const selectedBrand = selectedIndex !== null ? brandCards[selectedIndex] : null;

//   const goPrev = () =>
//     setActiveIndex((prev) => (prev - 1 + brandCards.length) % brandCards.length);
//   const goNext = () =>
//     setActiveIndex((prev) => (prev + 1) % brandCards.length);

//   return (
//     <section
//       id="branding"
//       className="!relative !block !overflow-x-clip !border-t !border-neutral-200/80 !bg-white !py-12 sm:!py-16 !text-neutral-950"
//     >
//       <style>{`
//         @keyframes brandFade {
//           from { opacity: 0; transform: scale(1.04); }
//           to { opacity: 1; transform: scale(1); }
//         }
//         .brand-fade { animation: brandFade 0.65s cubic-bezier(0.16, 1, 0.3, 1) both; }
//       `}</style>

//       <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
//         <div className="!grid !grid-cols-1 !items-start !gap-10 lg:!grid-cols-12 lg:!gap-10">
//           {/* Left Sticky Column — narrowed slightly to give the image more room */}
//           <div className="lg:!col-span-4 lg:!sticky lg:!top-24">
//             <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.6rem] !font-black !leading-[0.99] !tracking-[-0.035em] !text-neutral-950">
//               A brand people
//               <span className="!mt-1 !block !font-serif !font-medium !italic !tracking-[-0.01em] !text-[#E61C6D]">
//                 recognise.
//               </span>
//             </h2>

//             <p className="!mt-6 !max-w-md !text-base sm:!text-lg !leading-relaxed !text-neutral-600">
//               We work out what makes you different, then turn it into a name, a logo
//               and a look that holds up everywhere, from a bank card to a shop front.
//             </p>

//             {/* Capability Pills */}
//             <div className="!mt-7 !flex !flex-wrap !gap-2">
//               {brandingPills.map((pill) => {
//                 const highlighted = activeBrand.tag === pill;
//                 return (
//                   <button
//                     key={pill}
//                     type="button"
//                     onClick={() => {
//                       const idx = brandCards.findIndex((c) => c.tag === pill);
//                       if (idx !== -1) setActiveIndex(idx);
//                     }}
//                     className={`!cursor-pointer !rounded-full !px-3.5 !py-2 !text-xs sm:!text-sm !font-semibold !transition-all !duration-300 ${
//                       highlighted
//                         ? "!bg-[#0A0A0B] !text-[#C5F021] !shadow-md !shadow-black/15"
//                         : "!border !border-neutral-200 !bg-white !text-neutral-700 hover:!border-neutral-400"
//                     }`}
//                   >
//                     {pill}
//                   </button>
//                 );
//               })}
//             </div>

//             {/* CTAs */}
//             <div className="!mt-8 !flex !flex-wrap !items-center !gap-5">
//               <a
//                 href={buildWhatsAppUrl("Branding & Identity")}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="group !inline-flex !items-center !gap-2.5 !rounded-xl !bg-[#F04423] !px-6 !py-3.5 !text-sm !font-bold !text-white !shadow-[0_12px_28px_rgba(240,68,35,0.25)] !transition-all !duration-200 hover:!-translate-y-0.5 hover:!bg-[#d93819]"
//               >
//                 <MessageCircle className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!scale-110" />
//                 <span>Ask about branding</span>
//               </a>

//               <button
//                 type="button"
//                 onClick={() => setSelectedIndex(activeIndex)}
//                 className="!inline-flex !cursor-pointer !items-center !gap-1.5 !text-sm !font-bold !text-neutral-900 !underline !decoration-[#E61C6D]/60 !underline-offset-4 !transition hover:!text-[#E61C6D]"
//               >
//                 <span>See how we made {activeBrand.title}</span>
//                 <ArrowUpRight className="!h-4 !w-4" />
//               </button>
//             </div>
//           </div>

//           {/* Right — Single Large Showcase Image (now wider + taller) */}
//           <div className="lg:!col-span-8">
//             <article
//               onClick={() => setSelectedIndex(activeIndex)}
//               className="group !relative !h-[520px] sm:!h-[680px] lg:!h-[980px] !w-full !cursor-pointer !overflow-hidden !rounded-sm !border !border-neutral-200/90 !bg-[#0A0A0B] !shadow-[0_28px_75px_rgba(10,10,11,0.16)] !transition-[box-shadow,border-color] !duration-300 hover:!border-neutral-950/30"
//             >
//               {/* Image (re-animates on switch) */}
//               <div key={activeBrand.id} className="brand-fade !absolute !inset-0">
//                 <BrandMedia
//                   src={activeBrand.image}
//                   alt={activeBrand.title}
//                   className="!h-full !w-full !object-cover !transition-transform !duration-700 !ease-out group-hover:!scale-[1.04]"
//                 />
//               </div>

//               {/* Editorial Gradient */}
//               {/* <div className="!pointer-events-none !absolute !inset-0 !bg-gradient-to-t !from-[#0A0A0B]/90 !via-[#0A0A0B]/25 !to-transparent" /> */}

//               {/* Top Bar: Discipline Tag + Counter */}
//               {/* <div className="!absolute !top-5 !left-5 !right-5 !flex !items-center !justify-between !gap-3">
//                 <span className="!rounded-full !border !border-white/20 !bg-[#0A0A0B]/60 !px-3.5 !py-1.5 !text-[11px] !font-bold !uppercase !tracking-[0.14em] !text-white !backdrop-blur-md">
//                   {activeBrand.tag}
//                 </span>
//                 <span className="!rounded-full !border !border-white/20 !bg-[#0A0A0B]/60 !px-3 !py-1.5 !text-[11px] !font-bold !tracking-wider !text-white !backdrop-blur-md !tabular-nums">
//                   0{activeIndex + 1} / 0{brandCards.length}
//                 </span>
//               </div> */}

//               {/* Bottom Bar: Caption + Prev / Next */}
//               {/* <div className="!absolute !bottom-5 !left-5 !right-5 !flex !items-end !justify-between !gap-4">
//                 <div className="!max-w-lg">
//                   <div className="!flex !items-center !gap-2.5">
//                     <span
//                       style={{ backgroundColor: activeBrand.accent }}
//                       className="!h-2.5 !w-2.5 !shrink-0 !rounded-full"
//                     />
//                     <h3 className="!text-2xl sm:!text-3xl !font-black !tracking-tight !text-white">
//                       {activeBrand.title}
//                     </h3>
//                   </div>
//                   <p className="!mt-2 !text-sm !leading-relaxed !text-neutral-200 !line-clamp-2">
//                     {activeBrand.summary}
//                   </p>
//                 </div>

//                 <div className="!flex !shrink-0 !items-center !gap-2">
//                   <button
//                     type="button"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       goPrev();
//                     }}
//                     aria-label="Previous brand"
//                     className="!flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/25 !bg-[#0A0A0B]/70 !text-white !backdrop-blur-md !transition-all !duration-300 hover:!border-[#C5F021] hover:!bg-[#C5F021] hover:!text-neutral-950"
//                   >
//                     <ChevronLeft className="!h-4 !w-4" />
//                   </button>
//                   <button
//                     type="button"
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       goNext();
//                     }}
//                     aria-label="Next brand"
//                     className="!flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/25 !bg-[#0A0A0B]/70 !text-white !backdrop-blur-md !transition-all !duration-300 hover:!border-[#C5F021] hover:!bg-[#C5F021] hover:!text-neutral-950"
//                   >
//                     <ChevronRight className="!h-4 !w-4" />
//                   </button>
//                 </div>
//               </div> */}
//             </article>
//           </div>
//         </div>
//       </div>

//       {/* Case Preview Modal */}
//       {selectedBrand && (
//         <div
//           onClick={() => setSelectedIndex(null)}
//           className="!fixed !inset-0 !z-50 !flex !items-center !justify-center !bg-black/70 !p-4 !backdrop-blur-sm"
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="!relative !grid !w-full !max-w-4xl !grid-cols-1 md:!grid-cols-12 !overflow-hidden !rounded-[2rem] !border !border-white/15 !bg-white !shadow-2xl"
//           >
//             <div className="!relative !h-72 md:!col-span-7 md:!h-[460px] !bg-[#0A0A0B]">
//               <BrandMedia
//                 src={selectedBrand.image}
//                 alt={selectedBrand.title}
//                 className="!h-full !w-full !object-cover"
//               />
//             </div>

//             <div className="!flex !flex-col !justify-between md:!col-span-5 !p-6 sm:!p-8">
//               <div>
//                 <div className="!flex !items-center !justify-between">
//                   <span className="!rounded-full !bg-neutral-100 !px-3 !py-1 !text-xs !font-bold !text-neutral-800">
//                     {selectedBrand.tag}
//                   </span>
//                   <button
//                     type="button"
//                     onClick={() => setSelectedIndex(null)}
//                     aria-label="Close case study preview"
//                     className="!flex !h-9 !w-9 !cursor-pointer !items-center !justify-center !rounded-full !border !border-neutral-200 !text-neutral-700 !transition hover:!bg-neutral-950 hover:!text-white"
//                   >
//                     <X className="!h-4 !w-4" />
//                   </button>
//                 </div>

//                 <h3 className="!mt-5 !text-3xl !font-black !tracking-tight !text-neutral-950">
//                   {selectedBrand.title}
//                 </h3>
//                 <p className="!mt-3 !text-sm !leading-relaxed !text-neutral-600">
//                   {selectedBrand.summary}
//                 </p>

//                 <div className="!mt-6 !flex !flex-wrap !gap-2">
//                   {selectedBrand.deliverables.map((item) => (
//                     <span
//                       key={item}
//                       className="!rounded-full !border !border-neutral-200 !bg-neutral-50 !px-3 !py-1 !text-xs !font-semibold !text-neutral-800"
//                     >
//                       {item}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               <div className="!mt-8 !flex !items-center !justify-between !gap-3">
//                 <a
//                   href={buildWhatsAppUrl(selectedBrand.title)}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="!inline-flex !flex-1 !items-center !justify-center !gap-2 !rounded-xl !bg-[#F04423] !px-4 !py-3 !text-sm !font-bold !text-white !transition hover:!bg-[#d93819]"
//                 >
//                   <MessageCircle className="!h-4 !w-4" />
//                   <span>Inquire on WhatsApp</span>
//                 </a>

//                 <div className="!flex !items-center !gap-1.5">
//                   <button
//                     type="button"
//                     onClick={() =>
//                       setSelectedIndex((prev) =>
//                         prev === null ? 0 : (prev - 1 + brandCards.length) % brandCards.length
//                       )
//                     }
//                     aria-label="Previous brand"
//                     className="!flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-neutral-200 !text-neutral-900 !transition hover:!bg-neutral-950 hover:!text-white"
//                   >
//                     <ChevronLeft className="!h-4 !w-4" />
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() =>
//                       setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % brandCards.length))
//                     }
//                     aria-label="Next brand"
//                     className="!flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-neutral-200 !text-neutral-900 !transition hover:!bg-neutral-950 hover:!text-white"
//                   >
//                     <ChevronRight className="!h-4 !w-4" />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// }



"use client";

import React, { useEffect, useRef, useState } from "react";
import { MessageCircle, ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";

const WHATSAPP_NUMBER = "919811247795";

const brandingPills = [
  "Name and logo",
  "Colours and type",
  "Brand guidelines",
  "Characters and illustration",
  "Stationery and signs",
];

const brandCards = [
  {
    id: "cobalt",
    title: "Cobalt",
    tag: "Name and logo",
    layout: "half",
    image: "/assets/images/landing-page/01(6).png",
    summary: "Distinctive wordmark, card system, and digital-first visual hierarchy built for instant trust.",
    deliverables: ["Identity Audit", "Wordmark & Icon", "Card System"],
    accent: "#E61C6D",
  },
  {
    id: "mg-cafe",
    title: "MG Café",
    tag: "Stationery and signs",
    layout: "half",
    image: "/assets/images/landing-page/02(3).png",
    summary: "Storefront signage, menu architecture, and warm tactile print touchpoints across locations.",
    deliverables: ["Fascia & Wayfinding", "Cups & Sleeves", "In-Store Print"],
    accent: "#F04423",
  },
  {
    id: "burgon",
    title: "Burgon",
    tag: "Characters and illustration",
    layout: "full",
    image: "/assets/images/landing-page/03(3).png",
    summary: "Expressive mascot cast, sticker packs, and playful campaign graphics engineered for high recall.",
    deliverables: ["Character Library", "Sticker System", "Social Kit"],
    accent: "#C5F021",
  },
  {
    id: "mythra",
    title: "MYTHRA",
    tag: "Brand guidelines",
    layout: "half",
    image: "/assets/images/landing-page/04(3).png",
    summary: "Comprehensive typography rules, spacing grids, and print-to-web usage standards.",
    deliverables: ["Design Manual", "Grid Specs", "Asset Tokens"],
    accent: "#164E54",
  },
  {
    id: "bonefire",
    title: "Bonefire",
    tag: "Colours and type",
    layout: "half",
    image: "/assets/images/landing-page/05(2).png",
    summary: "High-contrast palette engineering and editorial stationery built to command attention.",
    deliverables: ["Color System", "Type Pairing", "Executive Kit"],
    accent: "#F04423",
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

// Brand cards: bottom-right cut (same 8% as packaging, 3D reel & social cards)
const CARD_SHAPE = "polygon(0 0, 100% 0, 100% 92%, 92% 100%, 0 100%)";
const CARD_POINTS = "0,0 100,0 100,92 92,100 0,100";

function buildWhatsAppUrl(topic) {
  const text = encodeURIComponent(
    `Hi Recreators, I'd like to discuss branding for ${topic}.`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

function BrandMedia({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="!flex !h-full !w-full !flex-col !items-center !justify-center !gap-2 !bg-[#0A0A0B] !p-6 !text-center !text-neutral-200">
        <span className="!rounded-full !border !border-white/15 !bg-white/10 !px-3 !py-1 !text-[11px] !font-semibold !uppercase !tracking-wider">
          Missing asset
        </span>
        <p className="!max-w-[240px] !break-all !font-mono !text-[11px] !text-neutral-400">
          public{src}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function PackagingBrandingSection() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardProgress, setCardProgress] = useState(() => brandCards.map(() => 0));
  const [sectionProgress, setSectionProgress] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    let rafId = null;

    const updateScrollState = () => {
      const vh = window.innerHeight || 900;
      const center = vh * 0.52;
      let closestIdx = 0;
      let closestDist = Infinity;

      const nextProgress = cardRefs.current.map((el) => {
        if (!el) return 0;
        const rect = el.getBoundingClientRect();
        const mid = rect.top + rect.height * 0.5;
        const dist = Math.abs(mid - center);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = cardRefs.current.indexOf(el);
        }
        const raw = 1 - dist / (vh * 0.75);
        return Math.max(0, Math.min(1, raw));
      });

      setActiveIndex(closestIdx >= 0 ? closestIdx : 0);
      setCardProgress(nextProgress);

      if (sectionRef.current) {
        const sRect = sectionRef.current.getBoundingClientRect();
        const total = Math.max(1, sRect.height - vh * 0.6);
        const passed = Math.min(Math.max(-sRect.top + vh * 0.15, 0), total);
        setSectionProgress(passed / total);
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateScrollState();
        rafId = null;
      });
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateScrollState);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % brandCards.length));
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + brandCards.length) % brandCards.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex]);

  const activeBrand = brandCards[activeIndex] || brandCards[0];
  const selectedBrand = selectedIndex !== null ? brandCards[selectedIndex] : null;
  const firstPair = brandCards.slice(0, 2);
  const featureCard = brandCards[2];
  const secondPair = brandCards.slice(3, 5);

  const renderCard = (card, globalIndex, isFull = false) => {
    const p = cardProgress[globalIndex] || 0;
    const isActive = activeIndex === globalIndex;
    const translateY = (1 - p) * 22;
    const scale = 0.975 + p * 0.025;

    return (
      <article
        key={card.id}
        ref={(node) => {
          cardRefs.current[globalIndex] = node;
        }}
        onClick={() => setSelectedIndex(globalIndex)}
        style={{
          transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
          filter: isActive
            ? "drop-shadow(0 24px 44px rgba(10,10,11,0.18))"
            : "drop-shadow(0 14px 30px rgba(15,23,42,0.09))",
        }}
        className={`group !relative !w-full !cursor-pointer !transition-[filter] !duration-300 ${
          isFull ? "!h-auto sm:!h-[395px]" : "!h-auto sm:!h-[450px]"
        }`}
      >
        <div
          style={{ clipPath: CARD_SHAPE, WebkitClipPath: CARD_SHAPE }}
          className="!relative !w-full !overflow-hidden !bg-[#0A0A0B] sm:!h-full"
        >
          <BrandMedia
            src={card.image}
            alt={card.title}
            className="!block !h-auto !w-full !object-contain sm:!h-full sm:!object-cover !transition-transform !duration-700 !ease-out group-hover:!scale-[1.04]"
          />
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
            stroke={isActive ? "rgba(10,10,11,0.35)" : "#e5e7eb"}
            strokeWidth="1.5"
            strokeLinejoin="miter"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </article>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="branding"
      data-section-progress={sectionProgress.toFixed(2)}
      className="ht-scope !relative !block !overflow-x-clip !border-neutral-200/80 !bg-transparent !py-5 sm:!py-16 !text-neutral-950"
    >
      <style dangerouslySetInnerHTML={{ __html: sectionStyles }} />

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        <div className="!grid !grid-cols-1 !items-start !gap-12 lg:!grid-cols-12 lg:!gap-14">
          {/* Left Sticky Column */}
          <div className="lg:!col-span-5 lg:!sticky lg:!top-24">
            <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.9rem] !font-light !leading-[0.99] !tracking-[-0.035em] !text-neutral-950">
              Real packs
              <span className="wa-text-gradient !mt-1 !block !tracking-[-0.01em]">
                real journeys.
              </span>
            </h2>

            <p className="!mt-6 !max-w-md !text-base sm:!text-lg !leading-relaxed !text-neutral-600">
              We work out what makes you different, then turn it into a name, a logo
              and a look that holds up everywhere, from a bank card to a shop front.
            </p>

            {/* Synced Capability Pills */}
            <div className="!mt-7 !flex !flex-wrap !gap-2">
              {brandingPills.map((pill) => {
                const highlighted = activeBrand.tag === pill;
                return (
                  <span
                    key={pill}
                    className={`!rounded-full !px-3.5 !py-2 !text-xs sm:!text-sm !font-semibold !transition-all !duration-300 ${
                      highlighted
                        ? "!bg-[#0A0A0B] !text-white !shadow-md !shadow-black/15"
                        : "!border !border-neutral-200 !bg-white !text-neutral-700"
                    }`}
                  >
                    {pill}
                  </span>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="!mt-8 !flex !flex-wrap !items-center !gap-5">
              <a
                href={buildWhatsAppUrl("Branding & Identity")}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-gradient group !inline-flex !items-center !gap-2.5 !rounded-xl !px-6 !py-3.5 !text-sm !font-bold !text-white !shadow-[0_12px_28px_rgba(240,68,35,0.25)] !transition-all !duration-200 hover:!-translate-y-0.5 hover:!brightness-110"
              >
                <MessageCircle className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!scale-110" />
                <span>Ask about branding</span>
              </a>

              {/* <button
                type="button"
                onClick={() => setSelectedIndex(0)}
                className="!inline-flex !cursor-pointer !items-center !gap-1.5 !text-sm !font-bold !text-neutral-900 !underline !decoration-[#E61C6D]/60 !underline-offset-4 !transition hover:!text-[#E61C6D]"
              >
                <span>See how we made Cobalt</span>
                <ArrowUpRight className="!h-4 !w-4" />
              </button> */}
            </div>
          </div>

          {/* Right Staggered Editorial Stack */}
          <div className="lg:!col-span-7 !flex !flex-col !gap-5">
            <div className="!grid !grid-cols-1 sm:!grid-cols-2 !gap-5">
              {firstPair.map((card, idx) => renderCard(card, idx, false))}
            </div>

            {renderCard(featureCard, 2, true)}

            <div className="!grid !grid-cols-1 sm:!grid-cols-2 !gap-5">
              {secondPair.map((card, idx) => renderCard(card, idx + 3, false))}
            </div>
          </div>
        </div>
      </div>

      {/* Case Preview Modal */}
      {selectedBrand && (
        <div
          onClick={() => setSelectedIndex(null)}
          className="!fixed !inset-0 !z-50 !flex !items-center !justify-center !bg-black/70 !p-4 !backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="!relative !grid !w-full !max-w-4xl !grid-cols-1 md:!grid-cols-12 !overflow-hidden !rounded-[2rem] !border !border-white/15 !bg-white !shadow-2xl"
          >
            <div className="!relative !h-auto !w-full md:!col-span-7 md:!h-[460px] !bg-[#0A0A0B]">
              <BrandMedia
                src={selectedBrand.image}
                alt={selectedBrand.title}
                className="!block !h-auto !w-full !object-contain md:!h-full md:!object-cover"
              />
            </div>

            <div className="!flex !flex-col !justify-between md:!col-span-5 !p-6 sm:!p-8">
              <div>
                <div className="!flex !items-center !justify-between">
                  <span className="!rounded-full !bg-neutral-100 !px-3 !py-1 !text-xs !font-bold !text-neutral-800">
                    {selectedBrand.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close case study preview"
                    className="!flex !h-9 !w-9 !cursor-pointer !items-center !justify-center !rounded-full !border !border-neutral-200 !text-neutral-700 !transition hover:!bg-neutral-950 hover:!text-white"
                  >
                    <X className="!h-4 !w-4" />
                  </button>
                </div>

                <h3 className="!mt-5 !text-3xl !font-black !tracking-tight !text-neutral-950">
                  {selectedBrand.title}
                </h3>
                <p className="!mt-3 !text-sm !leading-relaxed !text-neutral-600">
                  {selectedBrand.summary}
                </p>

                <div className="!mt-6 !flex !flex-wrap !gap-2">
                  {selectedBrand.deliverables.map((item) => (
                    <span
                      key={item}
                      className="!rounded-full !border !border-neutral-200 !bg-neutral-50 !px-3 !py-1 !text-xs !font-semibold !text-neutral-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="!mt-8 !flex !items-center !justify-between !gap-3">
                <a
                  href={buildWhatsAppUrl(selectedBrand.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wa-gradient !inline-flex !flex-1 !items-center !justify-center !gap-2 !rounded-xl !px-4 !py-3 !text-sm !font-bold !text-white !transition hover:!brightness-110"
                >
                  <MessageCircle className="!h-4 !w-4" />
                  <span>Inquire on WhatsApp</span>
                </a>

                <div className="!flex !items-center !gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((prev) =>
                        prev === null ? 0 : (prev - 1 + brandCards.length) % brandCards.length
                      )
                    }
                    aria-label="Previous brand"
                    className="!flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-neutral-200 !text-neutral-900 !transition hover:!bg-neutral-950 hover:!text-white"
                  >
                    <ChevronLeft className="!h-4 !w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % brandCards.length))
                    }
                    aria-label="Next brand"
                    className="!flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-neutral-200 !text-neutral-900 !transition hover:!bg-neutral-950 hover:!text-white"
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