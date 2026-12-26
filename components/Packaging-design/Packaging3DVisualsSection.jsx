// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import {
//   ChevronsLeftRight,
//   MessageCircle,
//   Sparkles,
//   ScanLine,
//   Box,
//   Play,
//   Pause,
//   Volume2,
//   VolumeX,
//   Maximize2,
//   X,
// } from "lucide-react";

// const WHATSAPP_NUMBER = "919811247795";

// const useCases = [
//   {
//     id: "launches",
//     label: "Launches.",
//     detail: "Show the product before it's made.",
//     preset: "Pre-Production Render",
//   },
//   {
//     id: "stores",
//     label: "Online stores.",
//     detail: "Clean images for your site and marketplace listings.",
//     preset: "E-Commerce Studio Pack",
//   },
//   {
//     id: "ads",
//     label: "Ads and reels.",
//     detail: "Short films with camera moves, splashes and slow motion.",
//     preset: "Motion & CGI Ready",
//   },
// ];

// const renderSubjects = [
//   {
//     id: "mossdew",
//     tab: "Mossdew serum",
//     caption: "Mossdew serum · studio concept",
//     wireframeImage: "/assets/images/landing-page/c-wire.webp",
//     finalImage: "/assets/images/landing-page/c-moss.webp",
//     accent: "#C5F021",
//   },
//   {
//     id: "suncomb",
//     tab: "Suncomb jar",
//     caption: "Suncomb wildflower · 3D render",
//     wireframeImage: "/assets/images/landing-page/3d/suncomb-wireframe.webp",
//     finalImage: "/assets/images/landing-page/3d/suncomb-final.webp",
//     accent: "#F04423",
//   },
//   {
//     id: "cobalt",
//     tab: "Cobalt card",
//     caption: "Cobalt identity · 3D visual",
//     wireframeImage: "/assets/images/landing-page/3d/cobalt-wireframe.webp",
//     finalImage: "/assets/images/landing-page/3d/cobalt-final.webp",
//     accent: "#E61C6D",
//   },
// ];

// const motionReels = [
//   {
//     id: "reel-suncomb",
//     title: "Suncomb Honey",
//     tag: "Turntable 3D",
//     video: "/assets/images/landing-page/ginsakumkumanoor.mp4",
//     poster: "/assets/images/landing-page/3d/suncomb-final.webp",
//   },
//   {
//     id: "reel-cans",
//     title: "Stack Cans",
//     tag: "Macro Orbit",
//     video: "/assets/images/landing-page/v-cans.mp4",
//     poster: "/assets/images/landing-page/3d/cans-final.webp",
//   },
//   {
//     id: "reel-ambre",
//     title: "Ambre Flacon",
//     tag: "Caustics CGI",
//     video: "/assets/images/landing-page/v-moss.mp4",
//     poster: "/assets/images/landing-page/3d/ambre-final.webp",
//   },
//   {
//     id: "reel-mossdew",
//     title: "Mossdew Dropper",
//     tag: "Shadow Study",
//     video: "/assets/images/landing-page/v-perfume.mp4",
//     poster: "/assets/images/landing-page/3d/mossdew-final.webp",
//   },
//   {
//     id: "reel-headphones",
//     title: "Audio Hardware",
//     tag: "Exploded View",
//     video: "/assets/images/landing-page/v-phones.mp4",
//     poster: "/assets/images/landing-page/3d/audio-final.webp",
//   },
//   {
//     id: "reel-flask",
//     title: "Thermal Flask",
//     tag: "Rim Lighting",
//     video: "/assets/images/landing-page/v-sun.mp4",
//     poster: "/assets/images/landing-page/3d/flask-final.webp",
//   },
// ];

// function buildWhatsAppUrl(topic) {
//   const text = encodeURIComponent(
//     `Hi Recreators, I want to ask about 3D visuals for ${topic}.`
//   );
//   return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
// }

// function VisualLayer({ src, alt, mode, fallbackLabel }) {
//   const [failed, setFailed] = useState(false);

//   if (failed) {
//     return (
//       <div
//         className={`!relative !flex !h-full !w-full !flex-col !items-center !justify-center !gap-2 !p-6 !text-center ${
//           mode === "wire"
//             ? "!bg-[#111214] !text-neutral-200"
//             : "!bg-neutral-100 !text-neutral-800"
//         }`}
//       >
//         <span
//           className={`!rounded-full !px-3 !py-1 !text-[11px] !font-bold !uppercase !tracking-wider ${
//             mode === "wire"
//               ? "!border !border-[#F04423]/40 !bg-[#F04423]/15 !text-[#F04423]"
//               : "!border !border-neutral-300 !bg-white !text-neutral-700"
//           }`}
//         >
//           {fallbackLabel}
//         </span>
//         <p className="!max-w-[240px] !break-all !font-mono !text-[11px] !opacity-70">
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
//       className={`!h-full !w-full !object-cover ${
//         mode === "wire" ? "!contrast-125 !brightness-95" : ""
//       }`}
//     />
//   );
// }

// function ReelCard({ reel, reelsPaused, onOpen }) {
//   const videoRef = useRef(null);
//   const [videoFailed, setVideoFailed] = useState(false);
//   const [posterFailed, setPosterFailed] = useState(false);
//   const [muted, setMuted] = useState(true);

//   useEffect(() => {
//     const el = videoRef.current;
//     if (!el || videoFailed) return;

//     if (reelsPaused) {
//       el.pause();
//     } else {
//       const playPromise = el.play();
//       if (playPromise && typeof playPromise.catch === "function") {
//         playPromise.catch(() => {});
//       }
//     }
//   }, [reelsPaused, videoFailed]);

//   useEffect(() => {
//     const el = videoRef.current;
//     if (!el || typeof IntersectionObserver === "undefined") return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (videoFailed) return;
//         if (entry.isIntersecting && !reelsPaused) {
//           el.play().catch(() => {});
//         } else {
//           el.pause();
//         }
//       },
//       { threshold: 0.25 }
//     );

//     observer.observe(el);
//     return () => observer.disconnect();
//   }, [reelsPaused, videoFailed]);

//   return (
//     <article
//       onClick={() => onOpen(reel)}
//       className="group !relative !h-[330px] sm:!h-[360px] !w-[235px] sm:!w-auto !shrink-0 !cursor-pointer !overflow-hidden !rounded-[1.65rem] !border !border-neutral-200/90 !bg-[#0A0A0B] !shadow-[0_18px_45px_rgba(10,10,11,0.1)] !transition-all !duration-300 hover:!-translate-y-1.5 hover:!border-neutral-950/30 hover:!shadow-[0_26px_60px_rgba(10,10,11,0.2)]"
//     >
//       {!videoFailed ? (
//         <video
//           ref={videoRef}
//           src={reel.video}
//           poster={!posterFailed ? reel.poster : undefined}
//           autoPlay={!reelsPaused}
//           loop
//           muted={muted}
//           playsInline
//           preload="metadata"
//           onError={() => setVideoFailed(true)}
//           className="!h-full !w-full !object-cover !transition-transform !duration-700 !ease-out group-hover:!scale-105"
//         />
//       ) : !posterFailed ? (
//         <img
//           src={reel.poster}
//           alt={reel.title}
//           loading="lazy"
//           decoding="async"
//           onError={() => setPosterFailed(true)}
//           className="!h-full !w-full !object-cover !transition-transform !duration-700 !ease-out group-hover:!scale-105"
//         />
//       ) : (
//         <div className="!flex !h-full !w-full !flex-col !items-center !justify-center !gap-2 !bg-neutral-900 !p-4 !text-center !text-neutral-300">
//           <span className="!rounded-full !border !border-white/15 !bg-white/10 !px-2.5 !py-1 !text-[10px] !font-bold !uppercase !tracking-wider">
//             3D Reel
//           </span>
//           <p className="!break-all !font-mono !text-[10px] !text-neutral-400">
//             public{reel.video}
//           </p>
//         </div>
//       )}

//       {/* Subtle Vignette */}
//       {/* <div className="!pointer-events-none !absolute !inset-0 !bg-gradient-to-t !from-[#0A0A0B]/75 !via-transparent !to-[#0A0A0B]/20" /> */}

//       {/* Top Controls */}
//       <div className="!absolute !top-3 !left-3 !right-3 !flex !items-center !justify-between !gap-1.5">
//         {/* <span className="!rounded-full !border !border-white/15 !bg-[#0A0A0B]/65 !px-2.5 !py-1 !text-[10px] !font-semibold !text-white !backdrop-blur-md">
//           {reel.tag}
//         </span> */}

//         <div className="!flex !items-center !gap-1.5">
//           {/* {!videoFailed && (
//             <button
//               type="button"
//               onClick={(e) => {
//                 e.stopPropagation();
//                 setMuted((m) => !m);
//               }}
//               aria-label={muted ? `Unmute ${reel.title}` : `Mute ${reel.title}`}
//               className="!flex !h-7 !w-7 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/20 !bg-[#0A0A0B]/70 !text-white !backdrop-blur-md !transition hover:!bg-white hover:!text-neutral-950"
//             >
//               {muted ? <VolumeX className="!h-3.5 !w-3.5" /> : <Volume2 className="!h-3.5 !w-3.5" />}
//             </button>
//           )} */}
//           <span className="!flex !h-7 !w-7 !items-center !justify-center !rounded-full !border !border-white/20 !bg-[#0A0A0B]/70 !text-white !opacity-0 !backdrop-blur-md !transition group-hover:!opacity-100">
//             <Maximize2 className="!h-3.5 !w-3.5" />
//           </span>
//         </div>
//       </div>

//       {/* Bottom Title */}
//       {/* <div className="!absolute !bottom-3 !left-3 !right-3 !flex !items-center !justify-between">
//         <span className="!rounded-full !bg-[#0A0A0B]/85 !px-3 !py-1 !text-[11px] !font-semibold !text-white !backdrop-blur-md">
//           {reel.title}
//         </span>
//       </div> */}
//     </article>
//   );
// }

// export default function Packaging3DVisualsSection() {
//   const sectionRef = useRef(null);
//   const frameRef = useRef(null);

//   const [subjectIndex, setSubjectIndex] = useState(0);
//   const [activeUseCase, setActiveUseCase] = useState(0);
//   const [splitPercent, setSplitPercent] = useState(50);
//   const [userControlled, setUserControlled] = useState(false);
//   const [isDragging, setIsDragging] = useState(false);
//   const [isScanning, setIsScanning] = useState(false);
//   const [reelsPaused, setReelsPaused] = useState(false);
//   const [activeReel, setActiveReel] = useState(null);

//   const currentSubject = renderSubjects[subjectIndex];
//   const currentUseCase = useCases[activeUseCase];

//   useEffect(() => {
//     if (userControlled || isScanning) return;
//     let rafId = null;

//     const updateFromScroll = () => {
//       const node = sectionRef.current;
//       if (!node) return;
//       const rect = node.getBoundingClientRect();
//       const vh = window.innerHeight || 900;
//       const raw = (vh * 0.9 - rect.top) / (vh * 0.78 || 1);
//       const progress = Math.min(Math.max(raw, 0), 1);
//       const eased = progress * progress * (3 - 2 * progress);

//       const nextSplit = 24 + Math.sin(eased * Math.PI) * 34 + eased * 14;
//       setSplitPercent(Number(Math.min(82, Math.max(18, nextSplit)).toFixed(1)));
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
//   }, [userControlled, isScanning]);

//   useEffect(() => {
//     if (!isScanning) return;
//     let rafId = 0;
//     const start = performance.now();
//     const duration = 1600;

//     const tick = (now) => {
//       const t = Math.min((now - start) / duration, 1);
//       const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
//       setSplitPercent(Number((12 + eased * 76).toFixed(1)));
//       if (t < 1) {
//         rafId = window.requestAnimationFrame(tick);
//       } else {
//         setIsScanning(false);
//         setUserControlled(true);
//       }
//     };

//     rafId = window.requestAnimationFrame(tick);
//     return () => window.cancelAnimationFrame(rafId);
//   }, [isScanning]);

//   useEffect(() => {
//     if (!activeReel) return;
//     const onKeyDown = (e) => {
//       if (e.key === "Escape") setActiveReel(null);
//     };
//     window.addEventListener("keydown", onKeyDown);
//     return () => window.removeEventListener("keydown", onKeyDown);
//   }, [activeReel]);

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
//     setIsScanning(false);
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

//   return (
//     <section
//       ref={sectionRef}
//       id="3d-visuals"
//       className="!relative !block !border-t !border-neutral-200/80 !bg-white !py-12 sm:!py-16 !text-neutral-950 !overflow-x-clip"
//     >
//       {/* Matching White Studio Grid & Subtle Ambient Glows */}
//       {/* <div
//         aria-hidden="true"
//         className="!pointer-events-none !absolute !inset-0 !bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] !bg-[length:28px_28px] !opacity-40"
//       />
//       <div
//         aria-hidden="true"
//         className="!pointer-events-none !absolute !-left-36 !top-20 !h-[420px] !w-[420px] !rounded-full !bg-[#F04423]/9 !blur-3xl"
//       />
//       <div
//         aria-hidden="true"
//         className="!pointer-events-none !absolute !-right-36 !bottom-20 !h-[420px] !w-[420px] !rounded-full !bg-[#C5F021]/14 !blur-3xl"
//       /> */}

//       <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
//         <div className="!grid !grid-cols-1 !items-center !gap-12 lg:!grid-cols-12 lg:!gap-14">
//           {/* Left Column: Interactive Wireframe vs. Finished Shot Stage */}
//           <div className="lg:!col-span-6">
//             <div className="!mb-4 !flex !flex-wrap !items-center !justify-between !gap-2.5">
//               {/* <div className="!flex !flex-wrap !gap-1.5">
//                 {renderSubjects.map((item, idx) => {
//                   const active = idx === subjectIndex;
//                   return (
//                     <button
//                       key={item.id}
//                       type="button"
//                       onClick={() => {
//                         setSubjectIndex(idx);
//                         setUserControlled(false);
//                       }}
//                       className={`!cursor-pointer !rounded-full !px-3.5 !py-1.5 !text-xs !font-bold !transition-all ${
//                         active
//                           ? "!bg-[#0A0A0B] !text-white !shadow-sm"
//                           : "!border !border-neutral-200 !bg-white !text-neutral-700 hover:!border-neutral-950"
//                       }`}
//                     >
//                       {item.tab}
//                     </button>
//                   );
//                 })}
//               </div> */}

//               {/* <button
//                 type="button"
//                 onClick={() => setIsScanning(true)}
//                 className="!inline-flex !cursor-pointer !items-center !gap-1.5 !rounded-full !border !border-neutral-200 !bg-white !px-3.5 !py-1.5 !text-xs !font-bold !text-neutral-900 !shadow-2xs !transition hover:!border-[#F04423] hover:!text-[#F04423]"
//               >
//                 <ScanLine className="!h-3.5 !w-3.5 !text-[#F04423]" />
//                 <span>{isScanning ? "Scanning..." : "Scan render"}</span>
//               </button> */}
//             </div>

//             <div
//               ref={frameRef}
//               onPointerDown={handlePointerDown}
//               onPointerMove={handlePointerMove}
//               onPointerUp={handlePointerUp}
//               onPointerCancel={handlePointerUp}
//               role="slider"
//               aria-label="Compare 3D wireframe model and finished product render"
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
//               className="!relative !h-[440px] sm:!h-[540px] !w-full !cursor-ew-resize !touch-none !select-none !overflow-hidden !rounded-sm !border !border-neutral-200/90 !bg-[#0A0A0B] !shadow-[0_30px_85px_rgba(10,10,11,0.16)] !ring-1 !ring-black/5 focus:!outline-none focus:!ring-2 focus:!ring-[#F04423]"
//             >
//               <div className="!absolute !inset-0">
//                 <VisualLayer
//                   src={currentSubject.finalImage}
//                   alt={`${currentSubject.tab} finished 3D render`}
//                   mode="final"
//                   fallbackLabel="Finished shot"
//                 />
//                 {/* <div className="!pointer-events-none !absolute !inset-0 !bg-gradient-to-t !from-[#0A0A0B]/45 !via-transparent !to-[#0A0A0B]/15" /> */}
//               </div>

//               <div
//                 style={{
//                   clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
//                 }}
//                 className={`!absolute !inset-0 !z-10 ${
//                   isDragging || isScanning
//                     ? "!transition-none"
//                     : "!transition-[clip-path] !duration-150 !ease-out"
//                 }`}
//               >
//                 <VisualLayer
//                   src={currentSubject.wireframeImage}
//                   alt={`${currentSubject.tab} 3D wireframe mesh`}
//                   mode="wire"
//                   fallbackLabel="3D model mesh"
//                 />
//                 <div
//                   aria-hidden="true"
//                   className="!pointer-events-none !absolute !inset-0 !bg-[linear-gradient(to_right,rgba(240,68,35,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(240,68,35,0.12)_1px,transparent_1px)] !bg-[size:22px_22px]"
//                 />
//               </div>

//               <div className="!pointer-events-none !absolute !top-5 !left-5 !z-20 !rounded-full !border !border-white/15 !bg-[#0A0A0B]/85 !px-3.5 !py-1.5 !text-xs !font-semibold !text-white !backdrop-blur-md">
//                 3D model
//               </div>
//               <div className="!pointer-events-none !absolute !top-5 !right-5 !z-20 !rounded-full !border !border-white/15 !bg-[#0A0A0B]/85 !px-3.5 !py-1.5 !text-xs !font-semibold !text-white !backdrop-blur-md">
//                 Finished shot
//               </div>

//               <div
//                 style={{ left: `${splitPercent}%` }}
//                 className={`!pointer-events-none !absolute !top-0 !bottom-0 !z-30 !-translate-x-1/2 ${
//                   isDragging || isScanning
//                     ? "!transition-none"
//                     : "!transition-[left] !duration-150 !ease-out"
//                 }`}
//               >
//                 <div className="!h-full !w-[2px] !bg-white !shadow-[0_0_24px_rgba(255,255,255,0.75)]" />
//                 <div className="!absolute !top-1/2 !-translate-x-1/2 !-translate-y-1/2 !flex !h-12 !w-12 !items-center !justify-center !rounded-full !border !border-neutral-200 !bg-white !text-neutral-950 !shadow-[0_12px_32px_rgba(0,0,0,0.3)] !ring-4 !ring-white/35">
//                   <ChevronsLeftRight className="!h-5 !w-5" />
//                 </div>
//               </div>

//               <div className="!pointer-events-none !absolute !bottom-4 !left-4 !right-4 !z-20 !flex !items-center !justify-between !gap-2">
//                 {/* <span className="!rounded-full !bg-[#0A0A0B]/88 !px-3.5 !py-1.5 !text-xs !font-medium !text-white !backdrop-blur-md">
//                   {currentSubject.caption}
//                 </span> */}
//                 {/* <span className="!hidden !rounded-full !border !border-white/15 !bg-white/15 !px-3 !py-1 !text-[11px] !font-semibold !text-white !backdrop-blur-md sm:!inline-flex !items-center !gap-1.5">
//                   <Box className="!h-3 !w-3 !text-[#C5F021]" />
//                   {currentUseCase.preset}
//                 </span> */}
//               </div>
//             </div>
//           </div>

//           {/* Right Column: Editorial Copy & Use-Case Rows */}
//           <div className="lg:!col-span-6">
//             {/* <div className="!mb-5 !inline-flex !items-center !gap-2 !rounded-full !border !border-neutral-200 !bg-white !px-3.5 !py-1.5 !text-xs !font-bold !text-neutral-800 !shadow-2xs">
//               <Sparkles className="!h-3.5 !w-3.5 !text-[#E61C6D]" />
//               <span>3D Visuals &amp; CGI Renders</span>
//             </div> */}

//             <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.85rem] !font-black !leading-[1.01] !tracking-[-0.035em] !text-neutral-950">
//               Product shots,{" "}
//               <span className="!font-serif !font-medium !italic !tracking-[-0.01em] !text-[#F04423]">
//                 no
//               </span>
//               <span className="!mt-1 !block !font-serif !font-medium !italic !tracking-[-0.01em] !text-[#F04423]">
//                 photo shoot.
//               </span>
//             </h2>

//             <p className="!mt-6 !max-w-xl !text-base sm:!text-lg !leading-relaxed !text-neutral-600">
//               We build your product once in 3D. After that, a new angle, colour or
//               background is a new render, not another day in a studio. It works even if
//               the sample isn&apos;t ready yet.
//             </p>

//             <div className="!mt-8 !divide-y !divide-neutral-200 !border-y !border-neutral-200">
//               {useCases.map((item, idx) => {
//                 const active = idx === activeUseCase;
//                 return (
//                   <button
//                     key={item.id}
//                     type="button"
//                     onMouseEnter={() => setActiveUseCase(idx)}
//                     onClick={() => setActiveUseCase(idx)}
//                     className={`!group !flex !w-full !cursor-pointer !flex-col sm:!flex-row sm:!items-baseline !gap-1 sm:!gap-3 !py-4 !text-left !transition-colors ${
//                       active ? "!text-neutral-950" : "!text-neutral-600 hover:!text-neutral-950"
//                     }`}
//                   >
//                     <span className="!inline-flex !items-center !gap-2 !text-sm !font-extrabold !text-neutral-950">
//                       <span
//                         className={`!h-2 !w-2 !rounded-full !transition-all ${
//                           active
//                             ? "!scale-110 !bg-[#F04423]"
//                             : "!bg-neutral-300 group-hover:!bg-neutral-500"
//                         }`}
//                       />
//                       {item.label}
//                     </span>
//                     <span className="!text-sm !text-neutral-600">{item.detail}</span>
//                   </button>
//                 );
//               })}
//             </div>

//             <div className="!mt-8 !flex !flex-wrap !items-center !gap-4">
//               <a
//                 href={buildWhatsAppUrl(currentSubject.tab)}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="group !inline-flex !items-center !gap-2.5 !rounded-xl !bg-[#F04423] !px-6 !py-3.5 !text-sm !font-bold !text-white !shadow-[0_12px_30px_rgba(240,68,35,0.28)] !transition-all !duration-200 hover:!-translate-y-0.5 hover:!bg-[#d93819]"
//               >
//                 <MessageCircle className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!scale-110" />
//                 <span>Ask about 3D visuals</span>
//               </a>

//               {userControlled && (
//                 <button
//                   type="button"
//                   onClick={() => setUserControlled(false)}
//                   className="!cursor-pointer !text-xs !font-semibold !text-neutral-500 !underline !underline-offset-4 hover:!text-neutral-950"
//                 >
//                   Resume scroll sweep
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Bottom 6-Card Auto-Playing 3D Motion Strip */}
//         <div className="!mt-16 sm:!mt-20 !rounded-[2.25rem] !border !border-neutral-200/80 !bg-neutral-50/80 !p-4 sm:!p-6 !shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
//           <div className="!mb-4 !flex !flex-wrap !items-center !justify-between !gap-3 !px-1">
//             {/* <div className="!flex !items-center !gap-2.5">
//               <span className="!h-2 !w-2 !rounded-full !bg-[#C5F021] !ring-4 !ring-[#C5F021]/25" />
//               <p className="!text-xs !font-extrabold !uppercase !tracking-[0.18em] !text-neutral-800">
//                 Auto-Playing 3D Motion Reels
//               </p>
//             </div> */}
// {/* 
//             <button
//               type="button"
//               onClick={() => setReelsPaused((p) => !p)}
//               className="!inline-flex !cursor-pointer !items-center !gap-1.5 !rounded-full !border !border-neutral-200 !bg-white !px-3.5 !py-1.5 !text-xs !font-bold !text-neutral-900 !transition hover:!border-neutral-950 hover:!bg-neutral-950 hover:!text-white"
//             >
//               {reelsPaused ? <Play className="!h-3.5 !w-3.5" /> : <Pause className="!h-3.5 !w-3.5" />}
//               <span>{reelsPaused ? "Play reels" : "Pause reels"}</span>
//             </button> */}
//           </div>

//           <div className="!flex !gap-4 !overflow-x-auto !pb-2 lg:!grid lg:!grid-cols-6 lg:!overflow-visible lg:!pb-0">
//             {motionReels.map((reel) => (
//               <ReelCard
//                 key={reel.id}
//                 reel={reel}
//                 reelsPaused={reelsPaused}
//                 onOpen={setActiveReel}
//               />
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Lightbox Modal for Inspecting a Reel */}
//       {activeReel && (
//         <div
//           onClick={() => setActiveReel(null)}
//           className="!fixed !inset-0 !z-50 !flex !items-center !justify-center !bg-black/75 !p-4 !backdrop-blur-sm"
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="!relative !w-full !max-w-lg !overflow-hidden !rounded-[2rem] !border !border-white/15 !bg-[#0A0A0B] !shadow-2xl"
//           >
//             <div className="!relative !aspect-[4/5] !w-full">
//               <video
//                 src={activeReel.video}
//                 poster={activeReel.poster}
//                 autoPlay
//                 loop
//                 controls
//                 playsInline
//                 className="!h-full !w-full !object-cover"
//               />
//               <button
//                 type="button"
//                 onClick={() => setActiveReel(null)}
//                 aria-label="Close reel preview"
//                 className="!absolute !top-4 !right-4 !flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/20 !bg-black/60 !text-white !backdrop-blur-md !transition hover:!bg-white hover:!text-neutral-950"
//               >
//                 <X className="!h-4 !w-4" />
//               </button>
//             </div>
//             <div className="!flex !items-center !justify-between !gap-4 !p-5 !text-white">
//               <div>
//                 <p className="!text-sm !font-extrabold">{activeReel.title}</p>
//                 <p className="!text-xs !text-neutral-400">{activeReel.tag}</p>
//               </div>
//               <a
//                 href={buildWhatsAppUrl(activeReel.title)}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="!inline-flex !items-center !gap-2 !rounded-xl !bg-[#F04423] !px-4 !py-2.5 !text-xs !font-bold !text-white !transition hover:!bg-[#d93819]"
//               >
//                 <MessageCircle className="!h-3.5 !w-3.5" />
//                 <span>Request similar reel</span>
//               </a>
//             </div>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// }


"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ChevronsLeftRight,
  MessageCircle,
  Sparkles,
  ScanLine,
  Box,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  X,
} from "lucide-react";

const WHATSAPP_NUMBER = "919811247795";

const useCases = [
  {
    id: "team",
    label: "One team, start to finish.",
    detail: "Strategy, design, 3D and print files under one roof, with no hand-offs between agencies.",
    preset: "Pre-Production Render",
  },
  {
    id: "pricing",
    label: "A fixed quote, a clear timeline.",
    detail: "After a short first call, you get an itemised quote with no surprise retainers.",
    preset: "E-Commerce Studio Pack",
  },
  {
    id: "speed",
    label: "A fast first look.",
    detail: "Focused packaging concepts in 1–2 days; full ranges and identity systems in 3–6 days.",
    preset: "Motion & CGI Ready",
  },
  {
    id: "production",
    label: "Made to work in the real world.",
    detail: "Every pack is checked for the shelf, the screen and the printing press.",
    preset: "Pre-Production Render",
  },
];

const renderSubjects = [
  {
    id: "cobalt",
    tab: "Cobalt card",
    caption: "Cobalt identity · 3D visual",
    wireframeImage: "/assets/images/landing-page/RC01.png",
    finalImage: "/assets/images/landing-page/RC02.png",
    accent: "#E61C6D",
  },
  {
    id: "cobalt",
    tab: "Cobalt card",
    caption: "Cobalt identity · 3D visual",
    wireframeImage: "/assets/images/landing-page/3d/RC01.png",
    finalImage: "/assets/images/landing-page/3d/RC02.png",
    accent: "#E61C6D",
  },
];

const motionReels = [
  {
    id: "reel-suncomb",
    title: "Suncomb Honey",
    tag: "Turntable 3D",
    video: "/assets/images/landing-page/ginsakumkumanoor.mp4",
    poster: "/assets/images/landing-page/3d/suncomb-final.webp",
  },
  {
    id: "reel-cans",
    title: "Stack Cans",
    tag: "Macro Orbit",
    video: "/assets/images/landing-page/RECREATORSVIDEO02.mp4",
    poster: "/assets/images/landing-page/3d/cans-final.webp",
  },
  {
    id: "reel-ambre",
    title: "Ambre Flacon",
    tag: "Caustics CGI",
    video: "/assets/images/landing-page/RECREATORSVIDEO03.mp4",
    poster: "/assets/images/landing-page/3d/ambre-final.webp",
  },
  {
    id: "reel-mossdew",
    title: "Mossdew Dropper",
    tag: "Shadow Study",
    video: "/assets/images/landing-page/RECREATORSVIDEO04.mp4",
    poster: "/assets/images/landing-page/3d/mossdew-final.webp",
  },
  {
    id: "reel-headphones",
    title: "Audio Hardware",
    tag: "Exploded View",
    video: "/assets/images/landing-page/RECREATORSVIDEO05.mp4",
    poster: "/assets/images/landing-page/3d/audio-final.webp",
  },
  {
    id: "reel-flask",
    title: "Thermal Flask",
    tag: "Rim Lighting",
    video: "/assets/images/landing-page/recreators6.mp4",
    poster: "/assets/images/landing-page/3d/flask-final.webp",
  },
];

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

  .ht-scope .use-case-label {
    font-weight: 700 !important;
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

const REEL_SHAPE = "polygon(0 0, 100% 0, 100% 92%, 92% 100%, 0 100%)";
const REEL_POINTS = "0,0 100,0 100,92 92,100 0,100";

function buildWhatsAppUrl(topic) {
  const text = encodeURIComponent(
    `Hi Recreators, I want to ask about 3D visuals for ${topic}.`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

function VisualLayer({ src, alt, mode, fallbackLabel }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`!relative !flex !h-full !w-full !flex-col !items-center !justify-center !gap-2 !p-6 !text-center ${
          mode === "wire"
            ? "!bg-[#111214] !text-neutral-200"
            : "!bg-neutral-100 !text-neutral-800"
        }`}
      >
        <span
          className={`!rounded-full !px-3 !py-1 !text-[11px] !font-bold !uppercase !tracking-wider ${
            mode === "wire"
              ? "!border !border-[#F04423]/40 !bg-[#F04423]/15 !text-[#F04423]"
              : "!border !border-neutral-300 !bg-white !text-neutral-700"
          }`}
        >
          {fallbackLabel}
        </span>
        <p className="!max-w-[240px] !break-all !font-mono !text-[11px] !opacity-70">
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
      className={`!h-full !w-full !object-cover ${
        mode === "wire" ? "!contrast-125 !brightness-95" : ""
      }`}
    />
  );
}

function ReelCard({ reel, reelsPaused, onOpen }) {
  const videoRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || videoFailed) return;

    el.muted = true;
    el.defaultMuted = true;

    if (reelsPaused) {
      el.pause();
    } else {
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }
  }, [reelsPaused, videoFailed]);

  return (
    <article
      onClick={() => onOpen(reel)}
      className="group !relative !h-[330px] sm:!h-[360px] !w-[235px] sm:!w-auto !shrink-0 !cursor-pointer !transition-transform !duration-300 hover:!-translate-y-1.5"
      style={{ filter: "drop-shadow(0 18px 30px rgba(10,10,11,0.12))" }}
    >
      <div
        style={{ clipPath: REEL_SHAPE, WebkitClipPath: REEL_SHAPE }}
        className="!relative !h-full !w-full !overflow-hidden !bg-[#0A0A0B]"
      >
        {!videoFailed ? (
          <video
            ref={videoRef}
            src={reel.video}
            poster={!posterFailed ? reel.poster : undefined}
            autoPlay={!reelsPaused}
            loop
            muted
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
            className="!h-full !w-full !object-cover !transition-transform !duration-700 !ease-out group-hover:!scale-105"
          />
        ) : !posterFailed ? (
          <img
            src={reel.poster}
            alt={reel.title}
            loading="lazy"
            decoding="async"
            onError={() => setPosterFailed(true)}
            className="!h-full !w-full !object-cover !transition-transform !duration-700 !ease-out group-hover:!scale-105"
          />
        ) : (
          <div className="!flex !h-full !w-full !flex-col !items-center !justify-center !gap-2 !bg-neutral-900 !p-4 !text-center !text-neutral-300">
            <span className="!rounded-full !border !border-white/15 !bg-white/10 !px-2.5 !py-1 !text-[10px] !font-bold !uppercase !tracking-wider">
              3D Reel
            </span>
            <p className="!break-all !font-mono !text-[10px] !text-neutral-400">
              public{reel.video}
            </p>
          </div>
        )}

        <div className="!absolute !top-3 !left-3 !right-3 !flex !items-center !justify-between !gap-1.5">
          <div className="!flex !items-center !gap-1.5">
            <span className="!flex !h-7 !w-7 !items-center !justify-center !rounded-full !border !border-white/20 !bg-[#0A0A0B]/70 !text-white !opacity-0 !backdrop-blur-md !transition group-hover:!opacity-100">
              <Maximize2 className="!h-3.5 !w-3.5" />
            </span>
          </div>
        </div>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="!pointer-events-none !absolute !inset-0 !h-full !w-full"
      >
        <polygon
          points={REEL_POINTS}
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

/* ==================== NEW: Horizontal Auto-Scrolling Marquee ==================== */
/* ==================== NEW: Horizontal Auto-Scrolling Marquee ==================== */
function ReelMarquee({ reels, reelsPaused, onOpen }) {
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const lastTimeRef = useRef(0);
  const rafRef = useRef(null);
  // ✅ NEW: responsive speed — fast on phones, gentle on tablet/desktop
  const speedRef = useRef(160);

  // ✅ NEW: keep speed in sync with viewport width
  useEffect(() => {
    const updateSpeed = () => {
      const w = window.innerWidth;
      if (w < 640) speedRef.current = 200;        // phones — fast
      else if (w < 1024) speedRef.current = 140;  // tablet — medium
      else speedRef.current = 60;                 // desktop — slow
    };
    updateSpeed();
    window.addEventListener("resize", updateSpeed);
    return () => window.removeEventListener("resize", updateSpeed);
  }, []);

  useEffect(() => {
    let mounted = true;

    const tick = (t) => {
      if (!mounted) return;
      if (!lastTimeRef.current) lastTimeRef.current = t;
      const dt = Math.min((t - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = t;

      const track = trackRef.current;
      if (track && !paused && !reelsPaused) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          // ✅ uses dynamic speed
          offsetRef.current -= speedRef.current * dt;
          if (Math.abs(offsetRef.current) >= halfWidth) {
            offsetRef.current = 0;
          }
          track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      mounted = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = 0;
    };
  }, [paused, reelsPaused]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      className="!relative !w-full !overflow-hidden"
    >
      <div
        ref={trackRef}
        className="!flex !gap-4 !will-change-transform"
      >
        {[...reels, ...reels].map((reel, idx) => (
          <div key={`${reel.id}-${idx}`} className="!w-[235px] !shrink-0">
            <ReelCard
              reel={reel}
              reelsPaused={reelsPaused}
              onOpen={onOpen}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Packaging3DVisualsSection() {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);

  const [subjectIndex, setSubjectIndex] = useState(0);
  const [activeUseCase, setActiveUseCase] = useState(0);
  const [splitPercent, setSplitPercent] = useState(50);
  const [userControlled, setUserControlled] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [reelsPaused, setReelsPaused] = useState(false);
  const [activeReel, setActiveReel] = useState(null);
  // ✅ NEW: detect below-desktop to swap grid ↔ marquee
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const handler = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const currentSubject = renderSubjects[subjectIndex];
  const currentUseCase = useCases[activeUseCase];

  useEffect(() => {
    if (userControlled || isScanning) return;
    let rafId = null;

    const updateFromScroll = () => {
      const node = sectionRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const raw = (vh * 0.9 - rect.top) / (vh * 0.78 || 1);
      const progress = Math.min(Math.max(raw, 0), 1);
      const eased = progress * progress * (3 - 2 * progress);

      const nextSplit = 24 + Math.sin(eased * Math.PI) * 34 + eased * 14;
      setSplitPercent(Number(Math.min(82, Math.max(18, nextSplit)).toFixed(1)));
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
  }, [userControlled, isScanning]);

  useEffect(() => {
    if (!isScanning) return;
    let rafId = 0;
    const start = performance.now();
    const duration = 1600;

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setSplitPercent(Number((12 + eased * 76).toFixed(1)));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setIsScanning(false);
        setUserControlled(true);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isScanning]);

  useEffect(() => {
    if (!activeReel) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveReel(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeReel]);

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
    setIsScanning(false);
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

  return (
    <section
      ref={sectionRef}
      id="3d-visuals"
      className="ht-scope !relative !block !border-neutral-200/80 !bg-transparent !py-5 sm:!py-16 !text-neutral-950 !overflow-x-clip"
    >
      <style dangerouslySetInnerHTML={{ __html: sectionStyles }} />

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        <div className="!grid !grid-cols-1 !items-start !gap-12 lg:!grid-cols-12 lg:!items-stretch lg:!gap-14">
          {/* Left Column: Interactive Wireframe vs. Finished Shot Stage */}
          <div className="lg:!col-span-6">
            <div
              ref={frameRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              role="slider"
              aria-label="Compare 3D wireframe model and finished product render"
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
              className="!relative !h-[440px] sm:!h-[540px] !w-full !cursor-ew-resize !touch-none !select-none !overflow-hidden !rounded-sm !border !border-neutral-200/90 !bg-[#0A0A0B] !shadow-[0_30px_85px_rgba(10,10,11,0.16)] !ring-1 !ring-black/5 focus:!outline-none focus:!ring-2 focus:!ring-[#F04423]"
            >
              <div className="!absolute !inset-0">
                <VisualLayer
                  src={currentSubject.finalImage}
                  alt={`${currentSubject.tab} finished 3D render`}
                  mode="final"
                  fallbackLabel="Finished shot"
                />
              </div>

              <div
                style={{
                  clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
                }}
                className={`!absolute !inset-0 !z-10 ${
                  isDragging || isScanning
                    ? "!transition-none"
                    : "!transition-[clip-path] !duration-150 !ease-out"
                }`}
              >
                <VisualLayer
                  src={currentSubject.wireframeImage}
                  alt={`${currentSubject.tab} 3D wireframe mesh`}
                  mode="wire"
                  fallbackLabel="3D model mesh"
                />
                <div
                  aria-hidden="true"
                  className="!pointer-events-none !absolute !inset-0 !bg-[linear-gradient(to_right,rgba(240,68,35,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(240,68,35,0.12)_1px,transparent_1px)] !bg-[size:22px_22px]"
                />
              </div>

              <div className="!pointer-events-none !absolute !top-5 !left-5 !z-20 !rounded-full !border !border-white/15 !bg-[#0A0A0B]/85 !px-3.5 !py-1.5 !text-xs !font-semibold !text-white !backdrop-blur-md">
                3D model
              </div>
              <div className="!pointer-events-none !absolute !top-5 !right-5 !z-20 !rounded-full !border !border-white/15 !bg-[#0A0A0B]/85 !px-3.5 !py-1.5 !text-xs !font-semibold !text-white !backdrop-blur-md">
                Finished shot
              </div>

              <div
                style={{ left: `${splitPercent}%` }}
                className={`!pointer-events-none !absolute !top-0 !bottom-0 !z-30 !-translate-x-1/2 ${
                  isDragging || isScanning
                    ? "!transition-none"
                    : "!transition-[left] !duration-150 !ease-out"
                }`}
              >
                <div className="!h-full !w-[2px] !bg-white !shadow-[0_0_24px_rgba(255,255,255,0.75)]" />
                <div className="!absolute !top-1/2 !-translate-x-1/2 !-translate-y-1/2 !flex !h-12 !w-12 !items-center !justify-center !rounded-full !border !border-neutral-200 !bg-white !text-neutral-950 !shadow-[0_12px_32px_rgba(0,0,0,0.3)] !ring-4 !ring-white/35">
                  <ChevronsLeftRight className="!h-5 !w-5" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy & Use-Case Rows */}
          <div className="lg:!col-span-6 lg:!h-[540px] lg:!min-h-[540px] !flex !flex-col !justify-between">
            <div className="!flex !flex-col">
              <h2 className="!text-4xl sm:!text-5xl lg:!text-[3.15rem] !font-light !leading-[1.02] !tracking-[-0.035em] !text-neutral-950">
                Why brands,{" "}
                <span className="wa-text-gradient !tracking-[-0.01em]">
                  choose
                </span>
                <span className="wa-text-gradient !mt-1 !block !tracking-[-0.01em]">
                  Recreators.
                </span>
              </h2>

              <p className="!mt-4 !max-w-xl !text-sm sm:!text-base !leading-relaxed !text-neutral-600">
                Creative enough to stand out. Precise enough to print right the first time.
              </p>

              <div className="!mt-5 !border-y !border-neutral-200">
                {useCases.map((item, idx) => {
                  const active = idx === activeUseCase;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveUseCase(idx)}
                      onFocus={() => setActiveUseCase(idx)}
                      onClick={() => setActiveUseCase(idx)}
                      aria-pressed={active}
                      className={`group !grid !w-full !grid-cols-1 sm:!grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] !items-start sm:!items-center !gap-2 sm:!gap-6 !border-b !border-neutral-200 last:!border-b-0 !px-1 !py-3.5 sm:!py-4 !text-left !transition-all !duration-300 ${
                        active ? "!bg-white/60" : "hover:!bg-neutral-50/70"
                      }`}
                    >
                      <span className="!flex !items-start !gap-3">
                        <span
                          aria-hidden="true"
                          className={`!mt-[7px] !h-2.5 !w-2.5 !shrink-0 !rounded-full !transition-all !duration-300 ${
                            active
                              ? "!scale-110 !bg-[#F04423] !shadow-[0_0_12px_rgba(240,68,35,0.3)]"
                              : "!bg-neutral-300 group-hover:!bg-[#F04423]"
                          }`}
                        />
                        <span className="use-case-label !text-sm sm:!text-base lg:!text-[15px] !leading-snug !text-neutral-950">
                          {item.label}
                        </span>
                      </span>

                      <span className="!pl-[22px] sm:!pl-0 !text-xs sm:!text-sm !leading-relaxed !text-neutral-600 !transition-colors group-hover:!text-neutral-900">
                        {item.detail}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="!mt-6 lg:!mt-4 !flex !flex-wrap !items-center !gap-4">
              <a
                href={buildWhatsAppUrl(currentSubject.tab)}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-gradient group !inline-flex !items-center !gap-2.5 !rounded-xl !px-6 !py-3.5 !text-sm !font-bold !text-white !shadow-[0_12px_30px_rgba(240,68,35,0.28)] !transition-all !duration-200 hover:!-translate-y-0.5 hover:!brightness-110"
              >
                <MessageCircle className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!scale-110" />
                <span>Ask about 3D visuals</span>
              </a>

              {userControlled && (
                <button
                  type="button"
                  onClick={() => setUserControlled(false)}
                  className="!cursor-pointer !text-xs !font-semibold !text-neutral-500 !underline !underline-offset-4 hover:!text-neutral-950"
                >
                  Resume scroll sweep
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom 6-Card Auto-Playing 3D Motion Strip */}
        <div className="!mt-16 sm:!mt-20 !rounded-sm !border !border-neutral-200/80 !bg-neutral-50/80 !p-4 sm:!p-6 !shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
          <div className="!mb-4 !flex !flex-wrap !items-center !justify-between !gap-3 !px-1" />

          {/* ✅ MOBILE: auto-scrolling horizontal marquee. DESKTOP: 6-col grid */}
          {isMobile ? (
            <ReelMarquee
              reels={motionReels}
              reelsPaused={reelsPaused}
              onOpen={setActiveReel}
            />
          ) : (
            <div className="!grid !grid-cols-6 !gap-4">
              {motionReels.map((reel) => (
                <ReelCard
                  key={reel.id}
                  reel={reel}
                  reelsPaused={reelsPaused}
                  onOpen={setActiveReel}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeReel && (
        <div
          onClick={() => setActiveReel(null)}
          className="!fixed !inset-0 !z-50 !flex !items-center !justify-center !bg-black/75 !p-4 !backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="!relative !w-full !max-w-lg !overflow-hidden !rounded-[2rem] !border !border-white/15 !bg-[#0A0A0B] "
          >
            <div className="!relative !aspect-[4/5] !w-full">
              <video
                src={activeReel.video}
                poster={activeReel.poster}
                autoPlay
                loop
                controls
                playsInline
                className="!h-full !w-full !object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label="Close reel preview"
                className="!absolute !top-4 !right-4 !flex !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/20 !bg-black/60 !text-white !backdrop-blur-md !transition hover:!bg-white hover:!text-neutral-950"
              >
                <X className="!h-4 !w-4" />
              </button>
            </div>
            <div className="!flex !items-center !justify-between !gap-4 !p-5 !text-white">
              <div>
                <p className="!text-sm !font-extrabold">{activeReel.title}</p>
                <p className="!text-xs !text-neutral-400">{activeReel.tag}</p>
              </div>
              <a
                href={buildWhatsAppUrl(activeReel.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="wa-gradient !inline-flex !items-center !gap-2 !rounded-xl !px-4 !py-2.5 !text-xs !font-bold !text-white !transition hover:!brightness-110"
              >
                <MessageCircle className="!h-3.5 !w-3.5" />
                <span>Request similar reel</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}