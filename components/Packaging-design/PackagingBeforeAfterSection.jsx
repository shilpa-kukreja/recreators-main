// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import { ChevronsLeftRight, Sparkles, ArrowUpRight } from "lucide-react";

// const comparisons = [
//   {
//     id: "suncomb-honey",
//     label: "Suncomb honey",
//     caption: "Suncomb honey · studio concept",
//     headlineStart: "Same honey.",
//     headlineItalic: "Which one costs more?",
//     description:
//       "People decide what your product is worth before they try it. The name, the label and the jar do the talking.",
//     subNote:
//       "We made both jars in 3D to show the difference. Drag or scroll to compare.",
//     beforeImage: "/assets/images/landing-page/Before1.png",
//     afterImage: "/assets/images/landing-page/After1.png",
//     beforeTag: "₹200 shelf feel",
//     afterTag: "Premium D2C & retail",
//   },
//   {
//     id: "spice-carton",
//     label: "Heritage spices",
//     caption: "Rajwada blend · studio concept",
//     headlineStart: "Same spice.",
//     headlineItalic: "Different shelf power.",
//     description:
//       "Generic bags blend into the background. Structured typography, tactile paper stock, and clear hierarchy turn trials into repeats.",
//     subNote: "Slide across the divider to inspect the before and after pack.",
//     beforeImage: "/assets/images/landing-page/p-drawer.webp",
//     afterImage: "/assets/images/landing-page/p-flick.webp",
//     beforeTag: "Plain pouch",
//     afterTag: "Flagship carton",
//   },
//   {
//     id: "botanical-serum",
//     label: "Botanical care",
//     caption: "Mossdew care · studio concept",
//     headlineStart: "Same formula.",
//     headlineItalic: "Instant authority.",
//     description:
//       "Clinical clarity and calm studio framing elevate perception before the cap is even opened.",
//     subNote: "Drag the handle or use the scroll sweep to compare.",
//     beforeImage: "/assets/images/landing-page/before-after/serum-before.webp",
//     afterImage: "/assets/images/landing-page/before-after/serum-after.webp",
//     beforeTag: "Basic label",
//     afterTag: "Editorial system",
//   },
// ];

// function CompareMedia({ src, alt, fallbackLabel, className = "" }) {
//   const [failed, setFailed] = useState(false);

//   if (failed) {
//     return (
//       <div className="!flex !h-full !w-full !flex-col !items-center !justify-center !gap-2 !bg-neutral-100 !p-6 !text-center">
//         <span className="!rounded-full !border !border-neutral-300 !bg-white !px-3 !py-1 !text-[11px] !font-bold !uppercase !tracking-wider !text-neutral-700">
//           {fallbackLabel}
//         </span>
//         <p className="!max-w-[240px] !break-all !font-mono !text-[11px] !text-neutral-500">
//           public{src}
//         </p>
//       </div>
//     );
//   }

//   return (
//     <img
//       src={src}
//       alt={alt}
//       draggable={false}
//       decoding="async"
//       onError={() => setFailed(true)}
//       className={className}
//     />
//   );
// }

// export default function PackagingBeforeAfterSection() {
//   const sectionRef = useRef(null);
//   const frameRef = useRef(null);

//   const [activeIndex, setActiveIndex] = useState(0);
//   const [splitPercent, setSplitPercent] = useState(52);
//   const [userControlled, setUserControlled] = useState(false);
//   const [isDragging, setIsDragging] = useState(false);

//   const current = comparisons[activeIndex];

//   // Smooth scroll-driven Before/After sweep until the user manually drags
//   useEffect(() => {
//     if (userControlled) return;
//     let rafId = null;

//     const updateFromScroll = () => {
//       const node = sectionRef.current;
//       if (!node) return;
//       const rect = node.getBoundingClientRect();
//       const vh = window.innerHeight || 900;

//       const start = vh * 0.9;
//       const end = vh * 0.15;
//       const raw = (start - rect.top) / (start - end || 1);
//       const progress = Math.min(Math.max(raw, 0), 1);
//       const eased = progress * progress * (3 - 2 * progress);

//       // Sweeps from 18% -> 78% -> 52% settle as you scroll through
//       const wave = Math.sin(eased * Math.PI);
//       const nextSplit = 22 + eased * 30 + wave * 24;
//       setSplitPercent(Number(nextSplit.toFixed(1)));
//     };

//     const onScroll = () => {
//       if (rafId) return;
//       rafId = window.requestAnimationFrame(() => {
//         updateFromScroll();
//         rafId = null;
//       });
//     };

//     updateFromScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => {
//       window.removeEventListener("scroll", onScroll);
//       if (rafId) window.cancelAnimationFrame(rafId);
//     };
//   }, [userControlled]);

//   const setSplitFromClientX = (clientX) => {
//     const frame = frameRef.current;
//     if (!frame) return;
//     const rect = frame.getBoundingClientRect();
//     const ratio = (clientX - rect.left) / rect.width;
//     const clamped = Math.min(Math.max(ratio * 100, 6), 94);
//     setSplitPercent(Number(clamped.toFixed(1)));
//   };

//   const handlePointerDown = (e) => {
//     if (e.pointerType === "mouse" && e.button !== 0) return;
//     setUserControlled(true);
//     setIsDragging(true);
//     e.currentTarget.setPointerCapture?.(e.pointerId);
//     setSplitFromClientX(e.clientX);
//   };

//   const handlePointerMove = (e) => {
//     if (!isDragging) return;
//     setSplitFromClientX(e.clientX);
//   };

//   const handlePointerUp = () => {
//     setIsDragging(false);
//   };

//   const handleSelectComparison = (idx) => {
//     setActiveIndex(idx);
//     setUserControlled(false);
//   };

//   return (
//     <section
//       ref={sectionRef}
//       id="before-after"
//       className="!relative !block  !border-neutral-200/80 !bg-transparent !py-12 sm:!py-16 !text-neutral-950 !overflow-x-clip"
//     >
//       {/* Clean White Studio Grid + Soft Depth Glow */}
//       {/* <div
//         aria-hidden="true"
//         className="!pointer-events-none !absolute !inset-0 !bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] !bg-[length:26px_26px] !opacity-45"
//       />
//       <div
//         aria-hidden="true"
//         className="!pointer-events-none !absolute !-left-32 !top-20 !h-[420px] !w-[420px] !rounded-full !bg-[#C2410C]/8 !blur-3xl"
//       />
//       <div
//         aria-hidden="true"
//         className="!pointer-events-none !absolute !-right-32 !bottom-16 !h-[420px] !w-[420px] !rounded-full !bg-[#164E54]/10 !blur-3xl"
//       /> */}

//       <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
//         <div className="!grid !grid-cols-1 !items-center !gap-12 lg:!grid-cols-12 lg:!gap-14">
//           {/* Left Editorial Column */}
//           <div className="lg:!col-span-5">
//             {/* <div className="!mb-5 !inline-flex !items-center !gap-2 !rounded-full !border !border-neutral-200 !bg-neutral-50 !px-3.5 !py-1.5 !text-xs !font-bold !text-neutral-700 !shadow-2xs">
//               <Sparkles className="!h-3.5 !w-3.5 !text-[#C2410C]" />
//               <span>Perception Shift · Before &amp; After</span>
//             </div> */}

//             <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.5rem] !font-black !leading-[1.03] !tracking-[-0.03em] !text-neutral-950">
//               {current.headlineStart}{" "}
//               <span className="!mt-1 !block !font-serif !font-medium !italic !tracking-[-0.01em] !text-[#C2410C]">
//                 {current.headlineItalic}
//               </span>
//             </h2>

//             <p className="!mt-6 !max-w-md !text-base sm:!text-lg !leading-relaxed !text-neutral-700">
//               {current.description}
//             </p>

//             <p className="!mt-4 !max-w-md !text-sm !leading-relaxed !text-neutral-500">
//               {current.subNote}
//             </p>

//             {/* Concept Switcher Pills */}
//             <div className="!mt-7 !flex !flex-wrap !gap-2">
//               {comparisons.map((item, idx) => {
//                 const active = idx === activeIndex;
//                 return (
//                   <button
//                     key={item.id}
//                     type="button"
//                     onClick={() => handleSelectComparison(idx)}
//                     className={`!cursor-pointer !rounded-full !px-4 !py-2 !text-xs !font-bold !transition-all !duration-200 ${
//                       active
//                         ? "!bg-neutral-950 !text-white !shadow-md"
//                         : "!border !border-neutral-200 !bg-white !text-neutral-700 hover:!border-neutral-950 hover:!text-neutral-950"
//                     }`}
//                   >
//                     {item.label}
//                   </button>
//                 );
//               })}
//             </div>

//             {/* Subtle Action Link */}
//             <div className="!mt-8 !flex !items-center !gap-5">
//               <a
//                 href="#quote"
//                 className="group !inline-flex !items-center !gap-2 !rounded-xl !bg-neutral-950 !px-5 !py-3 !text-sm !font-bold !text-white !shadow-lg !shadow-neutral-950/15 !transition-all !duration-200 hover:!-translate-y-0.5 hover:!bg-[#C2410C]"
//               >
//                 <span>Upgrade my packaging</span>
//                 <ArrowUpRight className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!translate-x-0.5 group-hover:!-translate-y-0.5" />
//               </a>

//               {userControlled && (
//                 <button
//                   type="button"
//                   onClick={() => setUserControlled(false)}
//                   className="!cursor-pointer !text-xs !font-semibold !underline !underline-offset-4 !text-neutral-500 hover:!text-neutral-950"
//                 >
//                   Resume scroll sweep
//                 </button>
//               )}
//             </div>
//           </div>

//           {/* Right Interactive Before / After Frame */}
//           <div className="lg:!col-span-7">
//             <div
//               ref={frameRef}
//               onPointerDown={handlePointerDown}
//               onPointerMove={handlePointerMove}
//               onPointerUp={handlePointerUp}
//               onPointerCancel={handlePointerUp}
//               role="slider"
//               aria-label="Compare before and after packaging"
//               aria-valuemin={6}
//               aria-valuemax={94}
//               aria-valuenow={Math.round(splitPercent)}
//               tabIndex={0}
//               onKeyDown={(e) => {
//                 setUserControlled(true);
//                 if (e.key === "ArrowLeft") {
//                   setSplitPercent((p) => Math.max(6, p - 4));
//                 } else if (e.key === "ArrowRight") {
//                   setSplitPercent((p) => Math.min(94, p + 4));
//                 }
//               }}
//               className="!relative !h-[440px] sm:!h-[540px] !w-full !cursor-ew-resize !touch-none !select-none !overflow-hidden !rounded-sm !border !border-neutral-200/90 !bg-neutral-100 !shadow-[0_30px_85px_rgba(15,23,42,0.14)] !ring-1 !ring-black/5 focus:!outline-none focus:!ring-2 focus:!ring-[#C2410C]"
//             >
//               {/* AFTER Layer (Full base) */}
//               <div className="!absolute !inset-0">
//                 <CompareMedia
//                   src={current.afterImage}
//                   alt={`${current.label} after packaging redesign`}
//                   fallbackLabel="After render"
//                   className="!h-full !w-full !object-cover"
//                 />
//                 {/* <div className="!pointer-events-none !absolute !inset-0 !bg-gradient-to-t !from-black/35 !via-transparent !to-black/15" /> */}
//               </div>

//               {/* BEFORE Layer (Clipped smoothly by splitPercent) */}
//               <div
//                 style={{
//                   clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
//                 }}
//                 className={`!absolute !inset-0 !z-10 ${
//                   isDragging ? "!transition-none" : "!transition-[clip-path] !duration-150 !ease-out"
//                 }`}
//               >
//                 <CompareMedia
//                   src={current.beforeImage}
//                   alt={`${current.label} before packaging redesign`}
//                   fallbackLabel="Before render"
//                   className="!h-full !w-full !object-cover !grayscale-[18%] !contrast-95"
//                 />
//                 <div className="!pointer-events-none !absolute !inset-0 !bg-gradient-to-t !from-black/45 !via-transparent !to-black/20" />
//               </div>

//               {/* Top Floating Badges */}
//               <div className="!pointer-events-none !absolute !top-5 !left-5 !z-20 !flex !items-center !gap-2">
//                 <span className="!rounded-full !bg-neutral-950/85 !px-3.5 !py-1.5 !text-xs !font-semibold !text-white !backdrop-blur-md">
//                   Before
//                 </span>
//                 {/* <span className="!hidden !rounded-full !bg-white/90 !px-3 !py-1 !text-[11px] !font-semibold !text-neutral-800 !backdrop-blur-md sm:!inline-block">
//                   {current.beforeTag}
//                 </span> */}
//               </div>

//               <div className="!pointer-events-none !absolute !top-5 !right-5 !z-20 !flex !items-center !gap-2">
//                 {/* <span className="!hidden !rounded-full !bg-white/90 !px-3 !py-1 !text-[11px] !font-semibold !text-neutral-900 !backdrop-blur-md sm:!inline-block">
//                   {current.afterTag}
//                 </span> */}
//                 <span className="!rounded-full !bg-neutral-950/85 !px-3.5 !py-1.5 !text-xs !font-semibold !text-white !backdrop-blur-md">
//                   After
//                 </span>
//               </div>

//               {/* Vertical Divider Line + Circular Handle */}
//               <div
//                 style={{ left: `${splitPercent}%` }}
//                 className={`!pointer-events-none !absolute !top-0 !bottom-0 !z-30 !-translate-x-1/2 ${
//                   isDragging ? "!transition-none" : "!transition-[left] !duration-150 !ease-out"
//                 }`}
//               >
//                 <div className="!h-full !w-[2px] !bg-white !shadow-[0_0_24px_rgba(0,0,0,0.45)]" />
//                 <div className="!absolute !top-1/2 !-translate-x-1/2 !-translate-y-1/2 !flex !h-12 !w-12 !items-center !justify-center !rounded-full !border !border-neutral-200 !bg-white !text-neutral-950 !shadow-[0_12px_32px_rgba(0,0,0,0.28)] !ring-4 !ring-white/40">
//                   <ChevronsLeftRight className="!h-5 !w-5" />
//                 </div>
//               </div>

//               {/* Bottom Caption Pill */}
//               {/* <div className="!pointer-events-none !absolute !bottom-5 !left-5 !z-20 !rounded-full !bg-neutral-950/85 !px-4 !py-1.5 !text-xs !font-medium !text-white !backdrop-blur-md">
//                 {current.caption}
//               </div> */}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }




"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronsLeftRight, Sparkles, ArrowUpRight } from "lucide-react";

const comparisons = [
  {
    id: "suncomb-honey",
    label: "Sketches",
    caption: "Suncomb honey · studio concept",
    headlineStart: "A design studio.",
    headlineItalic: "that starts where templates end",
    description:
      "Our designers, illustrators and 3D artists work as one team. That means we plan your packaging as an object, not a flat label: how it stands on a crowded shelf, how it reads as a small thumbnail online, and how it feels when the lid comes off.",
    subNote:
      "We made both jars in 3D to show the difference. Drag or scroll to compare.",
    beforeImage: "/assets/images/landing-page/Before1.png",
    afterImage: "/assets/images/landing-page/After1.png",
    beforeTag: "₹200 shelf feel",
    afterTag: "Premium D2C & retail",
  },
  {
    id: "spice-carton",
    label: "Moodboards",
    caption: "Rajwada blend · studio concept",
    headlineStart: "Same spice.",
    headlineItalic: "Different shelf power.",
    description:
      "Generic bags blend into the background. Structured typography, tactile paper stock, and clear hierarchy turn trials into repeats.",
    subNote: "Slide across the divider to inspect the before and after pack.",
    beforeImage: "/assets/images/landing-page/p-drawer.webp",
    afterImage: "/assets/images/landing-page/p-flick.webp",
    beforeTag: "Plain pouch",
    afterTag: "Flagship carton",
  },
  {
    id: "botanical-serum",
    label: "Wild ideas",
    caption: "Mossdew care · studio concept",
    headlineStart: "Same formula.",
    headlineItalic: "Instant authority.",
    description:
      "Clinical clarity and calm studio framing elevate perception before the cap is even opened.",
    subNote: "Drag the handle or use the scroll sweep to compare.",
    beforeImage: "/assets/images/landing-page/before-after/serum-before.webp",
    afterImage: "/assets/images/landing-page/before-after/serum-after.webp",
    beforeTag: "Basic label",
    afterTag: "Editorial system",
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

function CompareMedia({ src, alt, fallbackLabel, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="!flex !h-full !w-full !flex-col !items-center !justify-center !gap-2 !bg-neutral-100 !p-6 !text-center">
        <span className="!rounded-full !border !border-neutral-300 !bg-white !px-3 !py-1 !text-[11px] !font-bold !uppercase !tracking-wider !text-neutral-700">
          {fallbackLabel}
        </span>
        <p className="!max-w-[240px] !break-all !font-mono !text-[11px] !text-neutral-500">
          public{src}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function PackagingBeforeAfterSection() {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [splitPercent, setSplitPercent] = useState(52);
  const [userControlled, setUserControlled] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const current = comparisons[activeIndex];

  useEffect(() => {
    if (userControlled) return;
    let rafId = null;

    const updateFromScroll = () => {
      const node = sectionRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      const start = vh * 0.9;
      const end = vh * 0.15;
      const raw = (start - rect.top) / (start - end || 1);
      const progress = Math.min(Math.max(raw, 0), 1);
      const eased = progress * progress * (3 - 2 * progress);

      const wave = Math.sin(eased * Math.PI);
      const nextSplit = 22 + eased * 30 + wave * 24;
      setSplitPercent(Number(nextSplit.toFixed(1)));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateFromScroll();
        rafId = null;
      });
    };

    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [userControlled]);

  const setSplitFromClientX = (clientX) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const ratio = (clientX - rect.left) / rect.width;
    const clamped = Math.min(Math.max(ratio * 100, 6), 94);
    setSplitPercent(Number(clamped.toFixed(1)));
  };

  const handlePointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    setUserControlled(true);
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    setSplitFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleSelectComparison = (idx) => {
    setActiveIndex(idx);
    setUserControlled(false);
  };

  return (
    <section
      ref={sectionRef}
      id="before-after"
      className="ht-scope !relative !block !border-neutral-200/80 !bg-transparent !py-12 sm:!py-16 !text-neutral-950 !overflow-x-clip"
    >
      <style dangerouslySetInnerHTML={{ __html: sectionStyles }} />

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        <div className="!grid !grid-cols-1 !items-center !gap-12 lg:!grid-cols-12 lg:!gap-14">
          {/* Left Editorial Column */}
          <div className="lg:!col-span-5">
            <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.5rem] !font-light !leading-[1.03] !tracking-[-0.03em] !text-neutral-950">
              {current.headlineStart}{" "}
              <span className="wa-text-gradient !mt-1 !block !tracking-[-0.01em]">
                {current.headlineItalic}
              </span>
            </h2>

            <p className="!mt-6 !max-w-md !text-base sm:!text-lg !leading-relaxed !text-neutral-700">
              {current.description}
            </p>

            {/* <p className="!mt-4 !max-w-md !text-sm !leading-relaxed !text-neutral-500">
              {current.subNote}
            </p> */}

            {/* Concept Switcher Pills */}
            <div className="!mt-7 !flex !flex-wrap !gap-2">
              {comparisons.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectComparison(idx)}
                    className={`!cursor-pointer !rounded-full !px-4 !py-2 !text-xs !font-bold !transition-all !duration-200 ${
                      active
                        ? "!bg-neutral-950 !text-white !shadow-md"
                        : "!border !border-neutral-200 !bg-white !text-neutral-700 hover:!border-neutral-950 hover:!text-neutral-950"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Subtle Action Link */}
            <div className="!mt-8 !flex !items-center !gap-5">
              <a
                href="#quote"
                className="wa-gradient group !inline-flex !items-center !gap-2 !rounded-xl !px-5 !py-3 !text-sm !font-bold !text-white !shadow-lg !shadow-neutral-950/15 !transition-all !duration-200 hover:!-translate-y-0.5 hover:!brightness-110"
              >
                <span>Upgrade my packaging</span>
                <ArrowUpRight className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!translate-x-0.5 group-hover:!-translate-y-0.5" />
              </a>

              {userControlled && (
                <button
                  type="button"
                  onClick={() => setUserControlled(false)}
                  className="!cursor-pointer !text-xs !font-semibold !underline !underline-offset-4 !text-neutral-500 hover:!text-neutral-950"
                >
                  Resume scroll sweep
                </button>
              )}
            </div>
          </div>

          {/* Right Interactive Before / After Frame */}
          <div className="lg:!col-span-7">
            <div
              ref={frameRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              role="slider"
              aria-label="Compare before and after packaging"
              aria-valuemin={6}
              aria-valuemax={94}
              aria-valuenow={Math.round(splitPercent)}
              tabIndex={0}
              onKeyDown={(e) => {
                setUserControlled(true);
                if (e.key === "ArrowLeft") {
                  setSplitPercent((p) => Math.max(6, p - 4));
                } else if (e.key === "ArrowRight") {
                  setSplitPercent((p) => Math.min(94, p + 4));
                }
              }}
              className="!relative !h-[440px] sm:!h-[540px] !w-full !cursor-ew-resize !touch-none !select-none !overflow-hidden !rounded-sm !border !border-neutral-200/90 !bg-neutral-100 !shadow-[0_30px_85px_rgba(15,23,42,0.14)] !ring-1 !ring-black/5 focus:!outline-none focus:!ring-2 focus:!ring-[#C2410C]"
            >
              {/* AFTER Layer */}
              <div className="!absolute !inset-0">
                <CompareMedia
                  src={current.afterImage}
                  alt={`${current.label} after packaging redesign`}
                  fallbackLabel="After render"
                  className="!h-full !w-full !object-cover"
                />
              </div>

              {/* BEFORE Layer (clipped by splitPercent) */}
              <div
                style={{
                  clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
                }}
                className={`!absolute !inset-0 !z-10 ${
                  isDragging ? "!transition-none" : "!transition-[clip-path] !duration-150 !ease-out"
                }`}
              >
                <CompareMedia
                  src={current.beforeImage}
                  alt={`${current.label} before packaging redesign`}
                  fallbackLabel="Before render"
                  className="!h-full !w-full !object-cover !grayscale-[18%] !contrast-95"
                />
                <div className="!pointer-events-none !absolute !inset-0 !bg-gradient-to-t !from-black/45 !via-transparent !to-black/20" />
              </div>

              {/* Top Left Badge */}
              <div className="!pointer-events-none !absolute !top-5 !left-5 !z-20 !flex !items-center !gap-2">
                <span className="!rounded-full !bg-neutral-950/85 !px-3.5 !py-1.5 !text-xs !font-semibold !text-white !backdrop-blur-md">
                  Before
                </span>
              </div>

              {/* Top Right Badge */}
              <div className="!pointer-events-none !absolute !top-5 !right-5 !z-20 !flex !items-center !gap-2">
                <span className="!rounded-full !bg-neutral-950/85 !px-3.5 !py-1.5 !text-xs !font-semibold !text-white !backdrop-blur-md">
                  After
                </span>
              </div>

              {/* Vertical Divider + Handle */}
              <div
                style={{ left: `${splitPercent}%` }}
                className={`!pointer-events-none !absolute !top-0 !bottom-0 !z-30 !-translate-x-1/2 ${
                  isDragging ? "!transition-none" : "!transition-[left] !duration-150 !ease-out"
                }`}
              >
                <div className="!h-full !w-[2px] !bg-white !shadow-[0_0_24px_rgba(0,0,0,0.45)]" />
                <div className="!absolute !top-1/2 !-translate-x-1/2 !-translate-y-1/2 !flex !h-12 !w-12 !items-center !justify-center !rounded-full !border !border-neutral-200 !bg-white !text-neutral-950 !shadow-[0_12px_32px_rgba(0,0,0,0.28)] !ring-4 !ring-white/40">
                  <ChevronsLeftRight className="!h-5 !w-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}