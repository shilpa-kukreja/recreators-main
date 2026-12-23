// "use client";

// import React, { useEffect, useState } from "react";
// import {
//   MessageCircle,
//   ArrowUpRight,
//   Sparkles,
//   ChevronLeft,
//   ChevronRight,
//   Menu,
//   X,
// } from "lucide-react";

// const navLinks = [
//   { name: "Packaging", href: "#packaging-showcase", id: "packaging-showcase" },
//   { name: "Branding", href: "#branding", id: "branding" },
//   { name: "3D visuals", href: "#3d-visuals", id: "3d-visuals" },
//   { name: "Social media", href: "#social-media", id: "social-media" },
//   { name: "Films", href: "#films", id: "films" },
//   { name: "FAQ", href: "#faq", id: "faq" },
// ];

// const drawerExtraLinks = [
//   { name: "Before & after", href: "#before-after", id: "before-after" },
//   { name: "Brief builder", href: "#inquiry", id: "inquiry" },
//   { name: "How it works", href: "#how-it-works", id: "how-it-works" },
//   { name: "Client stories", href: "#brands", id: "brands" },
//   { name: "Enquiry form", href: "#enquiry", id: "enquiry" },
// ];

// const allSectionLinks = [...navLinks, ...drawerExtraLinks];

// const heroSlides = [
//   {
//     src: "/assets/images/landing-page/slider3.jpg",
//     alt: "FMCG, food, and personal care packaging design showcase",
//     tag: "FMCG & Retail Shelf Impact",
//     stat: "110%",
//     statLabel: "Increase in Purchase Intent",
//   },
//   {
//     src: "/assets/images/landing-page/slider2.jpg",
//     alt: "Luxury structural boxes and tactile finishes",
//     tag: "Structural & Tactile Finishes",
//     stat: "3.4x",
//     statLabel: "Faster Recall on Aisle",
//   },
//   {
//     src: "/assets/images/landing-page/package-design-bunch.webp",
//     alt: "D2C pouch, jar, and label systems",
//     tag: "D2C Ready Mockup Systems",
//     stat: "20+",
//     statLabel: "Years of Packaging Craft",
//   },
// ];

// export default function PackagingHero() {
//   const [count, setCount] = useState(0);
//   const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [activeSlide, setActiveSlide] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);
//   const [drawerOpen, setDrawerOpen] = useState(false);
//   const [activeSection, setActiveSection] = useState("packaging-showcase");

//   const currentSlide = heroSlides[activeSlide];

//   // Count up to the active slide's numeric target
//   useEffect(() => {
//     const target = parseFloat(currentSlide.stat) || 110;
//     const isDecimal = !Number.isInteger(target);
//     let frame = 0;
//     const totalFrames = 36;

//     const timer = setInterval(() => {
//       frame += 1;
//       const progress = Math.min(frame / totalFrames, 1);
//       const eased = 1 - Math.pow(1 - progress, 3);
//       const val = target * eased;
//       setCount(isDecimal ? Number(val.toFixed(1)) : Math.round(val));
//       if (progress >= 1) clearInterval(timer);
//     }, 24);

//     return () => clearInterval(timer);
//   }, [activeSlide, currentSlide.stat]);

//   // Navbar elevation + active section scroll spy
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 12);

//       const scrollPosition = window.scrollY + 140;
//       let current = activeSection;

//       for (const link of allSectionLinks) {
//         const el = document.getElementById(link.id);
//         if (el && el.offsetTop <= scrollPosition) {
//           current = link.id;
//         }
//       }

//       if (current !== activeSection) {
//         setActiveSection(current);
//       }
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [activeSection]);

//   // Auto-advance hero showcase
//   useEffect(() => {
//     if (isPaused) return;
//     const interval = setInterval(() => {
//       setActiveSlide((prev) => (prev + 1) % heroSlides.length);
//     }, 4200);
//     return () => clearInterval(interval);
//   }, [isPaused]);

//   // Escape key + body scroll lock when right-side mobile drawer is open
//   useEffect(() => {
//     if (!drawerOpen) return;
//     const prevOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";

//     const onKeyDown = (e) => {
//       if (e.key === "Escape") setDrawerOpen(false);
//     };
//     window.addEventListener("keydown", onKeyDown);

//     return () => {
//       document.body.style.overflow = prevOverflow;
//       window.removeEventListener("keydown", onKeyDown);
//     };
//   }, [drawerOpen]);

//   const handleMouseMove = (e) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
//     const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
//     setMousePos({ x, y });
//   };

//   const handleSectionJump = (e, href, id) => {
//     e.preventDefault();
//     setDrawerOpen(false);
//     setActiveSection(id);

//     const target = document.querySelector(href);
//     if (target) {
//       target.scrollIntoView({ behavior: "smooth", block: "start" });
//     }
//   };

//   const goToSlide = (index) => {
//     setActiveSlide((index + heroSlides.length) % heroSlides.length);
//   };

//   const statSuffix = currentSlide.stat.includes("%")
//     ? "%"
//     : currentSlide.stat.includes("x")
//     ? "x"
//     : currentSlide.stat.includes("+")
//     ? "+"
//     : "";

//   return (
//     <div
//       id="top"
//       onMouseMove={handleMouseMove}
//       className="!bg-transparent !text-neutral-900 !font-sans selection:!bg-[#E61C6D] selection:!text-white !overflow-x-clip"
//     >
//       {/* ==================== PULSE + GRADIENT WHATSAPP BUTTON STYLES ==================== */}
//       <style>{`
//         @keyframes waPulse {
//           0% {
//             box-shadow: 0 0 0 0 rgba(240, 68, 35, 0.55), 0 8px 22px rgba(230, 28, 109, 0.35);
//           }
//           70% {
//             box-shadow: 0 0 0 12px rgba(240, 68, 35, 0), 0 8px 22px rgba(230, 28, 109, 0.35);
//           }
//           100% {
//             box-shadow: 0 0 0 0 rgba(240, 68, 35, 0), 0 8px 22px rgba(230, 28, 109, 0.35);
//           }
//         }
//         .wa-pulse {
//           animation: waPulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
//         }
//         .wa-gradient {
//           background-image: linear-gradient(90deg, #FF9A2E 0%, #F04423 48%, #E61C6D 100%);
//         }
//         @media (prefers-reduced-motion: reduce) {
//           .wa-pulse { animation: none; }
//         }
//       `}</style>

//       {/* ==================== FIXED STICKY NAVBAR — PLAIN WHITE ==================== */}
//       <header
//         className={`!fixed !top-0 !left-0 !right-0 !z-50 !w-full !bg-white !transition-all !duration-300 ${
//           isScrolled
//             ? "!shadow-[0_4px_20px_rgba(10,10,11,0.08)] !border-b !border-neutral-200/80"
//             : ""
//         }`}
//       >
//         <div className="!mx-auto !flex !h-16 !max-w-7xl !items-center !justify-between !px-4 sm:!px-6 lg:!px-8">
//           {/* Logo scrolls back to top */}
//           <a
//             href="#top"
//             onClick={(e) => {
//               e.preventDefault();
//               window.scrollTo({ top: 0, behavior: "smooth" });
//             }}
//             className="group !flex !items-center !gap-1 focus:!outline-none"
//           >
//             <div className="!relative !flex !h-10 !items-center !overflow-hidden">
//               <img
//                 src="/assets/images/landing-page/RCLogo.png"
//                 alt="Recreators"
//                 className="!h-8 !w-auto !object-contain !transition-transform !duration-300 group-hover:!scale-105"
//                 onError={(e) => {
//                   e.currentTarget.style.display = "none";
//                   const fallback = e.currentTarget.nextElementSibling;
//                   if (fallback) fallback.style.display = "inline-flex";
//                 }}
//               />
//               <span className="!hidden !items-center !text-xl !font-black !tracking-tighter !text-neutral-950">
//                 RE<span className="!text-[#F04423]">.</span>
//               </span>
//             </div>
//           </a>

//           {/* Desktop Section Links */}
//           <nav className="!hidden md:!flex !items-center !gap-1 !p-1">
//             {navLinks.map((link) => {
//               const isActive = activeSection === link.id;
//               return (
//                 <a
//                   key={link.id}
//                   href={link.href}
//                   onClick={(e) => handleSectionJump(e, link.href, link.id)}
//                   className={`!rounded-full !px-4 !py-1.5 !text-sm !font-medium !transition-all !duration-200 ${
//                     isActive
//                       ? "!bg-white"
//                       : "!text-neutral-600 hover:!bg-neutral-200/70 hover:!text-neutral-950"
//                   }`}
//                 >
//                   {link.name}
//                 </a>
//               );
//             })}
//           </nav>

//           {/* Right CTA + Mobile Menu Trigger */}
//           <div className="!flex !items-center !gap-2">
//             <a
//               href="https://wa.me/919811247795?text=Hi%20Recreators%2C%20I%27m%20interested%20in%20Packaging%20Design"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="wa-pulse wa-gradient group !inline-flex !items-center !gap-1.5 !rounded-full !px-4 sm:!px-5 !py-2 !text-xs sm:!text-sm !font-bold !text-white !transition-transform !duration-200 hover:!-translate-y-0.5 hover:!brightness-110 active:!translate-y-0"
//             >
//               <MessageCircle className="!h-4 !w-4 !fill-white/20 !transition-transform !duration-200 group-hover:!scale-110" />
//               <span>WhatsApp</span>
//               <span className="!hidden sm:!inline">us</span>
//             </a>

//             <button
//               type="button"
//               onClick={() => setDrawerOpen(true)}
//               aria-label="Open navigation menu"
//               aria-expanded={drawerOpen}
//               className="!inline-flex md:!hidden !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-xl !border !border-neutral-200 !bg-neutral-50 !text-neutral-900 !transition hover:!border-neutral-400 hover:!text-neutral-950"
//             >
//               <Menu className="!h-5 !w-5" />
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* ==================== MOBILE RIGHT-SIDE DRAWER (SECTION LINKS ONLY) ==================== */}
//       <div
//         className={`!fixed !inset-0 !z-[70] md:!hidden !transition-opacity !duration-300 ${
//           drawerOpen
//             ? "!pointer-events-auto !opacity-100"
//             : "!pointer-events-none !opacity-0"
//         }`}
//       >
//         <div
//           onClick={() => setDrawerOpen(false)}
//           aria-hidden="true"
//           className="!absolute !inset-0 !bg-black/65 !backdrop-blur-xs"
//         />

//         <aside
//           aria-label="Mobile navigation"
//           className={`!absolute !top-0 !right-0 !bottom-0 !flex !w-[84vw] !max-w-[340px] !flex-col !justify-between !border-l !border-white/10 !bg-[#0A0A0B] !p-5 !text-white !shadow-2xl !transition-transform !duration-300 !ease-out ${
//             drawerOpen ? "!translate-x-0" : "!translate-x-full"
//           }`}
//         >
//           <div className="!flex !min-h-0 !flex-1 !flex-col !overflow-y-auto !pr-1">
//             {/* Drawer Header */}
//             <div className="!flex !items-center !justify-between !border-b !border-white/10 !pb-4">
//               <div className="!flex !items-center !gap-2">
//                 <span className="!h-2 !w-2 !rounded-full !bg-[#C5F021]" />
//                 <span className="!text-xs !font-extrabold !uppercase !tracking-[0.18em] !text-neutral-300">
//                   Jump to section
//                 </span>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setDrawerOpen(false)}
//                 aria-label="Close navigation menu"
//                 className="!flex !h-9 !w-9 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/15 !bg-white/5 !text-white !transition hover:!bg-white hover:!text-neutral-950"
//               >
//                 <X className="!h-4 !w-4" />
//               </button>
//             </div>

//             {/* Section Links */}
//             <div className="!mt-5 !flex !flex-col !gap-1.5">
//               {allSectionLinks.map((sec) => {
//                 const isActive = activeSection === sec.id;
//                 return (
//                   <a
//                     key={sec.id}
//                     href={sec.href}
//                     onClick={(e) => handleSectionJump(e, sec.href, sec.id)}
//                     className={`!flex !items-center !justify-between !rounded-xl !px-4 !py-3 !text-sm !font-bold !transition ${
//                       isActive
//                         ? "!bg-white/12 !text-[#C5F021] !ring-1 !ring-white/15"
//                         : "!text-neutral-200 hover:!bg-white/5 hover:!text-white"
//                     }`}
//                   >
//                     <span>{sec.name}</span>
//                     <ArrowUpRight className="!h-4 !w-4 !opacity-70" />
//                   </a>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Drawer Footer CTA */}
//           <div className="!mt-4 !border-t !border-white/10 !pt-4">
//             <a
//               href="https://wa.me/919811247795?text=Hi%20Recreators%2C%20I%27m%20interested%20in%20Packaging%20Design"
//               target="_blank"
//               rel="noopener noreferrer"
//               onClick={() => setDrawerOpen(false)}
//               className="wa-pulse wa-gradient !flex !w-full !items-center !justify-center !gap-2 !rounded-full !px-4 !py-3 !text-sm !font-bold !text-white !transition hover:!brightness-110"
//             >
//               <MessageCircle className="!h-4 !w-4" />
//               <span>Chat on WhatsApp</span>
//             </a>
//           </div>
//         </aside>
//       </div>

//       {/* ==================== COMPACT ABOVE-THE-FOLD HERO ==================== */}
//       <section className="!relative !bg-white !pt-22 !pb-10 sm:!pt-24 sm:!pb-14">
//         <div
//           aria-hidden="true"
//           className="!pointer-events-none !absolute !inset-0 !bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] !bg-[length:28px_28px] !opacity-30"
//         />

//         <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 !text-center sm:!px-6 lg:!px-8">
//           {/* Compact Top Row: Eyebrow + Legacy */}
//           <div className="!mb-3 !flex !flex-wrap !items-center !justify-center !gap-2">
//             <div className="!inline-flex !items-center !gap-1.5 !rounded-full !border !border-neutral-200 !bg-white/90 !px-3.5 !py-1 !shadow-xs">
//               <Sparkles className="!h-3.5 !w-3.5 !text-[#E61C6D]" />
//               <span className="!text-[11px] !font-extrabold !uppercase !tracking-[0.18em] !text-neutral-800">
//                 Packaging Design Company &amp; Branding Agency India
//               </span>
//             </div>
//             <span className="!rounded-full !bg-neutral-100 !px-3 !py-1 !text-[11px] !font-bold !text-neutral-600">
//               Since 2003
//             </span>
//           </div>

//           {/* Tighter Display Headline */}
//           <h1 className="!mx-auto !max-w-5xl !text-3xl !font-black !tracking-[-0.03em] !text-neutral-950 sm:!text-5xl lg:!text-[3.5rem] lg:!leading-[1.05]">
//             We Build Brands That Perform –{" "}
//             <span className="!relative !inline-block !text-[#E61C6D]">
//               Guaranteed.
//               <svg
//                 aria-hidden="true"
//                 viewBox="0 0 280 14"
//                 className="!absolute !-bottom-1.5 !left-0 !w-full !text-[#C5F021]"
//                 fill="none"
//               >
//                 <path
//                   d="M2 10C65 3 190 1 278 9"
//                   stroke="currentColor"
//                   strokeWidth="5"
//                   strokeLinecap="round"
//                 />
//               </svg>
//             </span>
//           </h1>

//           {/* Inline CTA Bar */}
//           <div className="!mt-4 !flex !flex-wrap !items-center !justify-center !gap-2.5">
//             <a
//               href="#packaging-showcase"
//               onClick={(e) => handleSectionJump(e, "#packaging-showcase", "packaging-showcase")}
//               className="group !inline-flex !items-center !gap-1.5 !rounded-full !bg-neutral-950 !px-5 !py-2 !text-xs sm:!text-sm !font-bold !text-white !shadow-md !transition-all !duration-200 hover:!bg-neutral-800"
//             >
//               <span>View Packaging Work</span>
//               <ArrowUpRight className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!translate-x-0.5 group-hover:!-translate-y-0.5" />
//             </a>
//             <a
//               href="#enquiry"
//               onClick={(e) => handleSectionJump(e, "#enquiry", "enquiry")}
//               className="!inline-flex !items-center !gap-1.5 !rounded-full !border !border-neutral-200 !bg-white !px-5 !py-2 !text-xs sm:!text-sm !font-bold !text-neutral-900 !transition-all !duration-200 hover:!border-neutral-400"
//             >
//               Get a Quote
//             </a>
//           </div>

//           {/* ==================== AUTO-CHANGING HERO STAGE ==================== */}
//           <div
//             onMouseEnter={() => setIsPaused(true)}
//             onMouseLeave={() => setIsPaused(false)}
//             className="!relative !mx-auto !mt-6 !max-w-6xl !overflow-hidden !rounded-sm !border !border-neutral-200/80 !bg-neutral-950 !shadow-[0_24px_70px_rgba(10,10,11,0.16)]"
//           >
//             <div className="!relative !h-[300px] sm:!h-[390px] lg:!h-[440px] !w-full">
//               {heroSlides.map((slide, idx) => {
//                 const isActive = idx === activeSlide;
//                 return (
//                   <div
//                     key={slide.src}
//                     style={{
//                       transform: isActive
//                         ? `translate3d(${mousePos.x * 0.25}px, ${mousePos.y * 0.25}px, 0) scale(1.03)`
//                         : "scale(1.08)",
//                     }}
//                     className={`!absolute !inset-0 !transition-all !duration-700 !ease-out ${
//                       isActive
//                         ? "!opacity-100 !z-10"
//                         : "!opacity-0 !z-0 !pointer-events-none"
//                     }`}
//                   >
//                     <img
//                       src={slide.src}
//                       alt={slide.alt}
//                       className="!h-full !w-full !object-cover"
//                     />
//                   </div>
//                 );
//               })}

//               {/* Floating Neon Lime Stat Badge */}
//               <div
//                 style={{
//                   transform: `translateX(calc(-50% + ${mousePos.x * -0.55}px)) translateY(${mousePos.y * -0.55}px)`,
//                 }}
//                 className="!absolute !left-1/2 !bottom-20 !z-20 !flex !h-28 !w-28 sm:!h-36 sm:!w-36 !flex-col !items-center !justify-center !rounded-full !bg-[#C5F021] !text-center !shadow-[0_18px_45px_rgba(197,240,33,0.45)] !ring-6 !ring-white/30 !transition-transform !duration-200 !ease-out"
//               >
//                 <span className="!text-3xl sm:!text-4xl !font-black !tracking-tight !text-neutral-950 !tabular-nums">
//                   {count}
//                   {statSuffix}
//                 </span>

//                 <span className="!mt-0.5 !max-w-[96px] !text-[10px] sm:!text-[11px] !font-extrabold !leading-tight !text-neutral-900">
//                   {currentSlide.statLabel}
//                 </span>
//               </div>

//               {/* Bottom Controls */}
//               <div className="!absolute !bottom-0 !left-0 !right-0 !z-20 !flex !items-end !justify-end !gap-4 !p-4 sm:!p-6">
//                 <div className="!flex !items-center !gap-2">
//                   <button
//                     type="button"
//                     onClick={() => goToSlide(activeSlide - 1)}
//                     aria-label="Previous packaging slide"
//                     className="!flex !h-9 !w-9 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/20 !bg-black/45 !text-white !backdrop-blur-md !transition hover:!bg-white hover:!text-neutral-950"
//                   >
//                     <ChevronLeft className="!h-4 !w-4" />
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => goToSlide(activeSlide + 1)}
//                     aria-label="Next packaging slide"
//                     className="!flex !h-9 !w-9 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/20 !bg-black/45 !text-white !backdrop-blur-md !transition hover:!bg-white hover:!text-neutral-950"
//                   >
//                     <ChevronRight className="!h-4 !w-4" />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// "use client";

// import React, { useEffect, useState } from "react";
// import {
//   MessageCircle,
//   ArrowUpRight,
//   Sparkles,
//   ChevronLeft,
//   ChevronRight,
//   Menu,
//   X,
// } from "lucide-react";

// const navLinks = [
//   { name: "Packaging", href: "#packaging-showcase", id: "packaging-showcase" },
//   { name: "Branding", href: "#branding", id: "branding" },
//   { name: "3D visuals", href: "#3d-visuals", id: "3d-visuals" },
//   { name: "Social media", href: "#social-media", id: "social-media" },
//   { name: "Films", href: "#films", id: "films" },
//   { name: "FAQ", href: "#faq", id: "faq" },
// ];

// const drawerExtraLinks = [
//   { name: "Before & after", href: "#before-after", id: "before-after" },
//   { name: "Brief builder", href: "#inquiry", id: "inquiry" },
//   { name: "How it works", href: "#how-it-works", id: "how-it-works" },
//   { name: "Client stories", href: "#brands", id: "brands" },
//   { name: "Enquiry form", href: "#enquiry", id: "enquiry" },
// ];

// const allSectionLinks = [...navLinks, ...drawerExtraLinks];

// const heroSlides = [
//   {
//     src: "/assets/images/landing-page/slider3.jpg",
//     alt: "FMCG, food, and personal care packaging design showcase",
//     tag: "FMCG & Retail Shelf Impact",
//     stat: "110%",
//     statLabel: "Increase in Purchase Intent",
//   },
//   {
//     src: "/assets/images/landing-page/slider2.jpg",
//     alt: "Luxury structural boxes and tactile finishes",
//     tag: "Structural & Tactile Finishes",
//     stat: "3.4x",
//     statLabel: "Faster Recall on Aisle",
//   },
//   {
//     src: "/assets/images/landing-page/package-design-bunch.webp",
//     alt: "D2C pouch, jar, and label systems",
//     tag: "D2C Ready Mockup Systems",
//     stat: "20+",
//     statLabel: "Years of Packaging Craft",
//   },
// ];

// export default function PackagingHero() {
//   const [count, setCount] = useState(0);
//   const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [activeSlide, setActiveSlide] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);
//   const [drawerOpen, setDrawerOpen] = useState(false);
//   const [activeSection, setActiveSection] = useState("packaging-showcase");

//   const currentSlide = heroSlides[activeSlide];

//   // Count up to the active slide's numeric target
//   useEffect(() => {
//     const target = parseFloat(currentSlide.stat) || 110;
//     const isDecimal = !Number.isInteger(target);
//     let frame = 0;
//     const totalFrames = 36;

//     const timer = setInterval(() => {
//       frame += 1;
//       const progress = Math.min(frame / totalFrames, 1);
//       const eased = 1 - Math.pow(1 - progress, 3);
//       const val = target * eased;
//       setCount(isDecimal ? Number(val.toFixed(1)) : Math.round(val));
//       if (progress >= 1) clearInterval(timer);
//     }, 24);

//     return () => clearInterval(timer);
//   }, [activeSlide, currentSlide.stat]);

//   // Navbar elevation + active section scroll spy
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 12);

//       const scrollPosition = window.scrollY + 140;
//       let current = activeSection;

//       for (const link of allSectionLinks) {
//         const el = document.getElementById(link.id);
//         if (el && el.offsetTop <= scrollPosition) {
//           current = link.id;
//         }
//       }

//       if (current !== activeSection) {
//         setActiveSection(current);
//       }
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, [activeSection]);

//   // Auto-advance hero showcase
//   useEffect(() => {
//     if (isPaused) return;
//     const interval = setInterval(() => {
//       setActiveSlide((prev) => (prev + 1) % heroSlides.length);
//     }, 4200);
//     return () => clearInterval(interval);
//   }, [isPaused]);

//   // Escape key + body scroll lock when right-side mobile drawer is open
//   useEffect(() => {
//     if (!drawerOpen) return;
//     const prevOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";

//     const onKeyDown = (e) => {
//       if (e.key === "Escape") setDrawerOpen(false);
//     };
//     window.addEventListener("keydown", onKeyDown);

//     return () => {
//       document.body.style.overflow = prevOverflow;
//       window.removeEventListener("keydown", onKeyDown);
//     };
//   }, [drawerOpen]);

//   const handleMouseMove = (e) => {
//     const rect = e.currentTarget.getBoundingClientRect();
//     const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
//     const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
//     setMousePos({ x, y });
//   };

//   const handleSectionJump = (e, href, id) => {
//     e.preventDefault();
//     setDrawerOpen(false);
//     setActiveSection(id);

//     const target = document.querySelector(href);
//     if (target) {
//       target.scrollIntoView({ behavior: "smooth", block: "start" });
//     }
//   };

//   const goToSlide = (index) => {
//     setActiveSlide((index + heroSlides.length) % heroSlides.length);
//   };

//   const statSuffix = currentSlide.stat.includes("%")
//     ? "%"
//     : currentSlide.stat.includes("x")
//     ? "x"
//     : currentSlide.stat.includes("+")
//     ? "+"
//     : "";

//   return (
//     <div
//       id="top"
//       onMouseMove={handleMouseMove}
//       className="!bg-transparent !text-neutral-900 !font-sans selection:!bg-[#E61C6D] selection:!text-white !overflow-x-clip"
//     >
//       {/* ==================== PULSE + GRADIENT WHATSAPP BUTTON STYLES ==================== */}
//       <style>{`
//         @keyframes waPulse {
//           0% {
//             box-shadow: 0 0 0 0 rgba(240, 68, 35, 0.55), 0 8px 22px rgba(230, 28, 109, 0.35);
//           }
//           70% {
//             box-shadow: 0 0 0 12px rgba(240, 68, 35, 0), 0 8px 22px rgba(230, 28, 109, 0.35);
//           }
//           100% {
//             box-shadow: 0 0 0 0 rgba(240, 68, 35, 0), 0 8px 22px rgba(230, 28, 109, 0.35);
//           }
//         }
//         .wa-pulse {
//           animation: waPulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
//         }
//         .wa-gradient {
//           background-image: linear-gradient(90deg, #FF9A2E 0%, #F04423 48%, #E61C6D 100%);
//         }
//         @media (prefers-reduced-motion: reduce) {
//           .wa-pulse { animation: none; }
//         }
//       `}</style>

//       {/* ==================== FIXED STICKY NAVBAR — PLAIN WHITE ==================== */}
//       <header
//         className={`!fixed !top-0 !left-0 !right-0 !z-50 !w-full !bg-transparent !transition-all !duration-300 ${
//           isScrolled
//             ? "!shadow-[0_4px_20px_rgba(10,10,11,0.08)] !border-b !border-neutral-200/80"
//             : ""
//         }`}
//       >
//         <div className="!mx-auto !flex !h-16 !max-w-7xl !items-center !justify-between !px-4 sm:!px-6 lg:!px-8">
//           {/* Logo scrolls back to top */}
//           <a
//             href="#top"
//             onClick={(e) => {
//               e.preventDefault();
//               window.scrollTo({ top: 0, behavior: "smooth" });
//             }}
//             className="group !flex !items-center !gap-1 focus:!outline-none"
//           >
//             <div className="!relative !flex !h-10 !items-center !overflow-hidden">
//               <img
//                 src="/assets/images/landing-page/RCLogo.png"
//                 alt="Recreators"
//                 className="!h-8 !w-auto !object-contain !transition-transform !duration-300 group-hover:!scale-105"
//                 onError={(e) => {
//                   e.currentTarget.style.display = "none";
//                   const fallback = e.currentTarget.nextElementSibling;
//                   if (fallback) fallback.style.display = "inline-flex";
//                 }}
//               />
//               <span className="!hidden !items-center !text-xl !font-black !tracking-tighter !text-neutral-950">
//                 RE<span className="!text-[#F04423]">.</span>
//               </span>
//             </div>
//           </a>

//           {/* Desktop Section Links */}
//           <nav className="!hidden md:!flex !items-center !gap-1 !p-1">
//             {navLinks.map((link) => {
//               const isActive = activeSection === link.id;
//               return (
//                 <a
//                   key={link.id}
//                   href={link.href}
//                   onClick={(e) => handleSectionJump(e, link.href, link.id)}
//                   className={`!rounded-full !px-4 !py-1.5 !text-sm !font-medium !transition-all !duration-200 ${
//                     isActive
//                       ? "!bg-white"
//                       : "!text-neutral-600 hover:!bg-neutral-200/70 hover:!text-neutral-950"
//                   }`}
//                 >
//                   {link.name}
//                 </a>
//               );
//             })}
//           </nav>

//           {/* Right CTA + Mobile Menu Trigger */}
//           <div className="!flex !items-center !gap-2">
//             <a
//               href="https://wa.me/919811247795?text=Hi%20Recreators%2C%20I%27m%20interested%20in%20Packaging%20Design"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="wa-pulse wa-gradient group !inline-flex !items-center !gap-1.5 !rounded-full !px-4 sm:!px-5 !py-2 !text-xs sm:!text-sm !font-bold !text-white !transition-transform !duration-200 hover:!-translate-y-0.5 hover:!brightness-110 active:!translate-y-0"
//             >
//               <MessageCircle className="!h-4 !w-4 !fill-white/20 !transition-transform !duration-200 group-hover:!scale-110" />
//               <span>WhatsApp</span>
//               <span className="!hidden sm:!inline">us</span>
//             </a>

//             <button
//               type="button"
//               onClick={() => setDrawerOpen(true)}
//               aria-label="Open navigation menu"
//               aria-expanded={drawerOpen}
//               className="!inline-flex md:!hidden !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-xl !border !border-neutral-200 !bg-neutral-50 !text-neutral-900 !transition hover:!border-neutral-400 hover:!text-neutral-950"
//             >
//               <Menu className="!h-5 !w-5" />
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* ==================== MOBILE RIGHT-SIDE DRAWER (SECTION LINKS ONLY) ==================== */}
//       <div
//         className={`!fixed !inset-0 !z-[70] md:!hidden !transition-opacity !duration-300 ${
//           drawerOpen
//             ? "!pointer-events-auto !opacity-100"
//             : "!pointer-events-none !opacity-0"
//         }`}
//       >
//         <div
//           onClick={() => setDrawerOpen(false)}
//           aria-hidden="true"
//           className="!absolute !inset-0 !bg-black/65 !backdrop-blur-xs"
//         />

//         <aside
//           aria-label="Mobile navigation"
//           className={`!absolute !top-0 !right-0 !bottom-0 !flex !w-[84vw] !max-w-[340px] !flex-col !justify-between !border-l !border-white/10 !bg-[#0A0A0B] !p-5 !text-white !shadow-2xl !transition-transform !duration-300 !ease-out ${
//             drawerOpen ? "!translate-x-0" : "!translate-x-full"
//           }`}
//         >
//           <div className="!flex !min-h-0 !flex-1 !flex-col !overflow-y-auto !pr-1">
//             {/* Drawer Header */}
//             <div className="!flex !items-center !justify-between !border-b !border-white/10 !pb-4">
//               <div className="!flex !items-center !gap-2">
//                 <span className="!h-2 !w-2 !rounded-full !bg-[#C5F021]" />
//                 <span className="!text-xs !font-extrabold !uppercase !tracking-[0.18em] !text-neutral-300">
//                   Jump to section
//                 </span>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setDrawerOpen(false)}
//                 aria-label="Close navigation menu"
//                 className="!flex !h-9 !w-9 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/15 !bg-white/5 !text-white !transition hover:!bg-white hover:!text-neutral-950"
//               >
//                 <X className="!h-4 !w-4" />
//               </button>
//             </div>

//             {/* Section Links */}
//             <div className="!mt-5 !flex !flex-col !gap-1.5">
//               {allSectionLinks.map((sec) => {
//                 const isActive = activeSection === sec.id;
//                 return (
//                   <a
//                     key={sec.id}
//                     href={sec.href}
//                     onClick={(e) => handleSectionJump(e, sec.href, sec.id)}
//                     className={`!flex !items-center !justify-between !rounded-xl !px-4 !py-3 !text-sm !font-bold !transition ${
//                       isActive
//                         ? "!bg-white/12 !text-[#C5F021] !ring-1 !ring-white/15"
//                         : "!text-neutral-200 hover:!bg-white/5 hover:!text-white"
//                     }`}
//                   >
//                     <span>{sec.name}</span>
//                     <ArrowUpRight className="!h-4 !w-4 !opacity-70" />
//                   </a>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Drawer Footer CTA */}
//           <div className="!mt-4 !border-t !border-white/10 !pt-4">
//             <a
//               href="https://wa.me/919811247795?text=Hi%20Recreators%2C%20I%27m%20interested%20in%20Packaging%20Design"
//               target="_blank"
//               rel="noopener noreferrer"
//               onClick={() => setDrawerOpen(false)}
//               className="wa-pulse wa-gradient !flex !w-full !items-center !justify-center !gap-2 !rounded-full !px-4 !py-3 !text-sm !font-bold !text-white !transition hover:!brightness-110"
//             >
//               <MessageCircle className="!h-4 !w-4" />
//               <span>Chat on WhatsApp</span>
//             </a>
//           </div>
//         </aside>
//       </div>

//       {/* ==================== COMPACT ABOVE-THE-FOLD HERO ==================== */}
//       <section className="!relative !bg-transparent !pt-22 !pb-10 sm:!pt-24 sm:!pb-14">
//         <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 !text-center sm:!px-6 lg:!px-8">
//           {/* Compact Top Row: Eyebrow + Legacy */}
//           <div className="!mb-3 !flex !flex-wrap !items-center !justify-center !gap-2">
//             <div className="!inline-flex !items-center !gap-1.5 !rounded-full !border !border-neutral-200 !bg-white/90 !px-3.5 !py-1 !shadow-xs">
//               <Sparkles className="!h-3.5 !w-3.5 !text-[#E61C6D]" />
//               <span className="!text-[11px] !font-extrabold !uppercase !tracking-[0.18em] !text-neutral-800">
//                 Packaging Design Company &amp; Branding Agency India
//               </span>
//             </div>
//             <span className="!rounded-full !bg-neutral-100 !px-3 !py-1 !text-[11px] !font-bold !text-neutral-600">
//               Since 2003
//             </span>
//           </div>

//           {/* Tighter Display Headline */}
//           <h1 className="!mx-auto !max-w-5xl !text-3xl !font-black !tracking-[-0.03em] !text-neutral-950 sm:!text-5xl lg:!text-[3.5rem] lg:!leading-[1.05]">
//             We Build Brands That Perform –{" "}
//             <span className="!relative !inline-block !text-[#E61C6D]">
//               Guaranteed.
//               <svg
//                 aria-hidden="true"
//                 viewBox="0 0 280 14"
//                 className="!absolute !-bottom-1.5 !left-0 !w-full !text-[#C5F021]"
//                 fill="none"
//               >
//                 <path
//                   d="M2 10C65 3 190 1 278 9"
//                   stroke="currentColor"
//                   strokeWidth="5"
//                   strokeLinecap="round"
//                 />
//               </svg>
//             </span>
//           </h1>

//           {/* Inline CTA Bar */}
//           <div className="!mt-4 !flex !flex-wrap !items-center !justify-center !gap-2.5">
//             <a
//               href="#packaging-showcase"
//               onClick={(e) => handleSectionJump(e, "#packaging-showcase", "packaging-showcase")}
//               className="group !inline-flex !items-center !gap-1.5 !rounded-full !bg-neutral-950 !px-5 !py-2 !text-xs sm:!text-sm !font-bold !text-white !shadow-md !transition-all !duration-200 hover:!bg-neutral-800"
//             >
//               <span>View Packaging Work</span>
//               <ArrowUpRight className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!translate-x-0.5 group-hover:!-translate-y-0.5" />
//             </a>
//             <a
//               href="#enquiry"
//               onClick={(e) => handleSectionJump(e, "#enquiry", "enquiry")}
//               className="!inline-flex !items-center !gap-1.5 !rounded-full !border !border-neutral-200 !bg-white !px-5 !py-2 !text-xs sm:!text-sm !font-bold !text-neutral-900 !transition-all !duration-200 hover:!border-neutral-400"
//             >
//               Get a Quote
//             </a>
//           </div>

//           {/* ==================== AUTO-CHANGING HERO STAGE ==================== */}
//           <div
//             onMouseEnter={() => setIsPaused(true)}
//             onMouseLeave={() => setIsPaused(false)}
//             className="!relative !mx-auto !mt-6 !max-w-6xl !overflow-hidden !rounded-sm !border !border-neutral-200/80 !bg-neutral-950 !shadow-[0_24px_70px_rgba(10,10,11,0.16)]"
//           >
//             <div className="!relative !h-[300px] sm:!h-[390px] lg:!h-[440px] !w-full">
//               {heroSlides.map((slide, idx) => {
//                 const isActive = idx === activeSlide;
//                 return (
//                   <div
//                     key={slide.src}
//                     style={{
//                       transform: isActive
//                         ? `translate3d(${mousePos.x * 0.25}px, ${mousePos.y * 0.25}px, 0) scale(1.03)`
//                         : "scale(1.08)",
//                     }}
//                     className={`!absolute !inset-0 !transition-all !duration-700 !ease-out ${
//                       isActive
//                         ? "!opacity-100 !z-10"
//                         : "!opacity-0 !z-0 !pointer-events-none"
//                     }`}
//                   >
//                     <img
//                       src={slide.src}
//                       alt={slide.alt}
//                       className="!h-full !w-full !object-cover"
//                     />
//                   </div>
//                 );
//               })}

//               {/* Floating Neon Lime Stat Badge */}
//               <div
//                 style={{
//                   transform: `translateX(calc(-50% + ${mousePos.x * -0.55}px)) translateY(${mousePos.y * -0.55}px)`,
//                 }}
//                 className="!absolute !left-1/2 !bottom-20 !z-20 !flex !h-28 !w-28 sm:!h-36 sm:!w-36 !flex-col !items-center !justify-center !rounded-full !bg-[#C5F021] !text-center !shadow-[0_18px_45px_rgba(197,240,33,0.45)] !ring-6 !ring-white/30 !transition-transform !duration-200 !ease-out"
//               >
//                 <span className="!text-3xl sm:!text-4xl !font-black !tracking-tight !text-neutral-950 !tabular-nums">
//                   {count}
//                   {statSuffix}
//                 </span>

//                 <span className="!mt-0.5 !max-w-[96px] !text-[10px] sm:!text-[11px] !font-extrabold !leading-tight !text-neutral-900">
//                   {currentSlide.statLabel}
//                 </span>
//               </div>

//               {/* Bottom Controls */}
//               <div className="!absolute !bottom-0 !left-0 !right-0 !z-20 !flex !items-end !justify-end !gap-4 !p-4 sm:!p-6">
//                 <div className="!flex !items-center !gap-2">
//                   <button
//                     type="button"
//                     onClick={() => goToSlide(activeSlide - 1)}
//                     aria-label="Previous packaging slide"
//                     className="!flex !h-9 !w-9 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/20 !bg-black/45 !text-white !backdrop-blur-md !transition hover:!bg-white hover:!text-neutral-950"
//                   >
//                     <ChevronLeft className="!h-4 !w-4" />
//                   </button>
//                   <button
//                     type="button"
//                     onClick={() => goToSlide(activeSlide + 1)}
//                     aria-label="Next packaging slide"
//                     className="!flex !h-9 !w-9 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/20 !bg-black/45 !text-white !backdrop-blur-md !transition hover:!bg-white hover:!text-neutral-950"
//                   >
//                     <ChevronRight className="!h-4 !w-4" />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

"use client";

import React, { useEffect, useState } from "react";
import {
  MessageCircle,
  ArrowUpRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";

const navLinks = [
  { name: "Packaging", href: "#packaging-showcase", id: "packaging-showcase" },
  { name: "Branding", href: "#branding", id: "branding" },
  { name: "3D visuals", href: "#3d-visuals", id: "3d-visuals" },
  { name: "Social media", href: "#social-media", id: "social-media" },
  { name: "Films", href: "#films", id: "films" },
  { name: "FAQ", href: "#faq", id: "faq" },
];

const drawerExtraLinks = [
  { name: "Before & after", href: "#before-after", id: "before-after" },
  { name: "Brief builder", href: "#inquiry", id: "inquiry" },
  { name: "How it works", href: "#how-it-works", id: "how-it-works" },
  { name: "Client stories", href: "#brands", id: "brands" },
  { name: "Enquiry form", href: "#enquiry", id: "enquiry" },
];

const allSectionLinks = [...navLinks, ...drawerExtraLinks];

const heroSlides = [
  {
    src: "/assets/images/landing-page/slider3.jpg",
    alt: "FMCG, food, and personal care packaging design showcase",
    tag: "FMCG & Retail Shelf Impact",
    stat: "110%",
    statLabel: "Increase in Purchase Intent",
  },
  {
    src: "/assets/images/landing-page/slider2.jpg",
    alt: "Luxury structural boxes and tactile finishes",
    tag: "Structural & Tactile Finishes",
    stat: "3.4x",
    statLabel: "Faster Recall on Aisle",
  },
  {
    src: "/assets/images/landing-page/package-design-bunch.webp",
    alt: "D2C pouch, jar, and label systems",
    tag: "D2C Ready Mockup Systems",
    stat: "20+",
    statLabel: "Years of Packaging Craft",
  },
];

// Inline CSS kept as a plain string so it can be injected via dangerouslySetInnerHTML
const heroStyles = `
  /* -------- Helvetica-Thin applied everywhere inside this component -------- */
  .ht-scope,
  .ht-scope * {
    font-family: "Helvetica-Thin", "Helvetica Neue", Helvetica, Arial, sans-serif !important;
  }

  /* -------- Force REGULAR (non-bold) weight on EVERY element -------- */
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

  @keyframes waPulse {
    0% {
      box-shadow: 0 0 0 0 rgba(240, 68, 35, 0.55), 0 8px 22px rgba(230, 28, 109, 0.35);
    }
    70% {
      box-shadow: 0 0 0 12px rgba(240, 68, 35, 0), 0 8px 22px rgba(230, 28, 109, 0.35);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(240, 68, 35, 0), 0 8px 22px rgba(230, 28, 109, 0.35);
    }
  }
  .wa-pulse {
    animation: waPulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
  .wa-gradient {
    background-image: linear-gradient(90deg, #FF9A2E 0%, #F04423 48%, #E61C6D 100%);
  }
  @media (prefers-reduced-motion: reduce) {
    .wa-pulse { animation: none; }
  }
`;

export default function PackagingHero() {
  const [count, setCount] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("packaging-showcase");

  const currentSlide = heroSlides[activeSlide];

  useEffect(() => {
    const target = parseFloat(currentSlide.stat) || 110;
    const isDecimal = !Number.isInteger(target);
    let frame = 0;
    const totalFrames = 36;

    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      setCount(isDecimal ? Number(val.toFixed(1)) : Math.round(val));
      if (progress >= 1) clearInterval(timer);
    }, 24);

    return () => clearInterval(timer);
  }, [activeSlide, currentSlide.stat]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);

      const scrollPosition = window.scrollY + 140;
      let current = activeSection;

      for (const link of allSectionLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = link.id;
        }
      }

      if (current !== activeSection) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeSection]);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4200);
    return () => clearInterval(interval);
  }, [isPaused]);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setMousePos({ x, y });
  };

  const handleSectionJump = (e, href, id) => {
    e.preventDefault();
    setDrawerOpen(false);
    setActiveSection(id);

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const goToSlide = (index) => {
    setActiveSlide((index + heroSlides.length) % heroSlides.length);
  };

  const statSuffix = currentSlide.stat.includes("%")
    ? "%"
    : currentSlide.stat.includes("x")
    ? "x"
    : currentSlide.stat.includes("+")
    ? "+"
    : "";

  return (
    <div
      id="top"
      onMouseMove={handleMouseMove}
      className="ht-scope !bg-transparent !text-neutral-900 selection:!bg-[#E61C6D] selection:!text-white !overflow-x-clip"
    >
      {/* ✅ Injected via dangerouslySetInnerHTML to avoid hydration mismatch */}
      <style dangerouslySetInnerHTML={{ __html: heroStyles }} />

      <header
        className={`!fixed !top-0 !left-0 !right-0 !z-50 !w-full !bg-transparent !transition-all !duration-300 ${
          isScrolled
            ? "!shadow-[0_4px_20px_rgba(10,10,11,0.08)] !border-b !border-neutral-200/80"
            : ""
        }`}
      >
        <div className="!mx-auto !flex !h-16 !max-w-7xl !items-center !justify-between !px-4 sm:!px-6 lg:!px-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group !flex !items-center !gap-1 focus:!outline-none"
          >
            <div className="!relative !flex !h-10 !items-center !overflow-hidden">
              <img
                src="/assets/images/landing-page/RCLogo.png"
                alt="Recreators"
                className="!h-8 !w-auto !object-contain !transition-transform !duration-300 group-hover:!scale-105"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  const fallback = e.currentTarget.nextElementSibling;
                  if (fallback) fallback.style.display = "inline-flex";
                }}
              />
              <span className="!hidden !items-center !text-xl !font-black !tracking-tighter !text-neutral-950">
                RE<span className="!text-[#F04423]">.</span>
              </span>
            </div>
          </a>

          <nav className="!hidden md:!flex !items-center !gap-1 !p-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleSectionJump(e, link.href, link.id)}
                  className={`!rounded-full !px-4 !py-1.5 !text-sm !font-medium !transition-all !duration-200 ${
                    isActive
                      ? "!bg-white"
                      : "!text-neutral-600 hover:!bg-neutral-200/70 hover:!text-neutral-950"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          <div className="!flex !items-center !gap-2">
            <a
              href="https://wa.me/919811247795?text=Hi%20Recreators%2C%20I%27m%20interested%20in%20Packaging%20Design"
              target="_blank"
              rel="noopener noreferrer"
              className="wa-pulse wa-gradient group !inline-flex !items-center !gap-1.5 !rounded-full !px-4 sm:!px-5 !py-2 !text-xs sm:!text-sm !font-bold !text-white !transition-transform !duration-200 hover:!-translate-y-0.5 hover:!brightness-110 active:!translate-y-0"
            >
              <MessageCircle className="!h-4 !w-4 !fill-white/20 !transition-transform !duration-200 group-hover:!scale-110" />
              <span>WhatsApp</span>
              <span className="!hidden sm:!inline">us</span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="!inline-flex md:!hidden !h-10 !w-10 !cursor-pointer !items-center !justify-center !rounded-xl !border !border-neutral-200 !bg-neutral-50 !text-neutral-900 !transition hover:!border-neutral-400 hover:!text-neutral-950"
            >
              <Menu className="!h-5 !w-5" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`!fixed !inset-0 !z-[70] md:!hidden !transition-opacity !duration-300 ${
          drawerOpen
            ? "!pointer-events-auto !opacity-100"
            : "!pointer-events-none !opacity-0"
        }`}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
          className="!absolute !inset-0 !bg-black/65 !backdrop-blur-xs"
        />

        <aside
          aria-label="Mobile navigation"
          className={`!absolute !top-0 !right-0 !bottom-0 !flex !w-[84vw] !max-w-[340px] !flex-col !justify-between !border-l !border-white/10 !bg-[#0A0A0B] !p-5 !text-white !shadow-2xl !transition-transform !duration-300 !ease-out ${
            drawerOpen ? "!translate-x-0" : "!translate-x-full"
          }`}
        >
          <div className="!flex !min-h-0 !flex-1 !flex-col !overflow-y-auto !pr-1">
            <div className="!flex !items-center !justify-between !border-b !border-white/10 !pb-4">
              <div className="!flex !items-center !gap-2">
                <span className="!h-2 !w-2 !rounded-full !bg-[#C5F021]" />
                <span className="!text-xs !font-extrabold !uppercase !tracking-[0.18em] !text-neutral-300">
                  Jump to section
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="!flex !h-9 !w-9 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/15 !bg-white/5 !text-white !transition hover:!bg-white hover:!text-neutral-950"
              >
                <X className="!h-4 !w-4" />
              </button>
            </div>

            <div className="!mt-5 !flex !flex-col !gap-1.5">
              {allSectionLinks.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <a
                    key={sec.id}
                    href={sec.href}
                    onClick={(e) => handleSectionJump(e, sec.href, sec.id)}
                    className={`!flex !items-center !justify-between !rounded-xl !px-4 !py-3 !text-sm !font-bold !transition ${
                      isActive
                        ? "!bg-white/12 !text-[#C5F021] !ring-1 !ring-white/15"
                        : "!text-neutral-200 hover:!bg-white/5 hover:!text-white"
                    }`}
                  >
                    <span>{sec.name}</span>
                    <ArrowUpRight className="!h-4 !w-4 !opacity-70" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="!mt-4 !border-t !border-white/10 !pt-4">
            <a
              href="https://wa.me/919811247795?text=Hi%20Recreators%2C%20I%27m%20interested%20in%20Packaging%20Design"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setDrawerOpen(false)}
              className="wa-pulse wa-gradient !flex !w-full !items-center !justify-center !gap-2 !rounded-full !px-4 !py-3 !text-sm !font-bold !text-white !transition hover:!brightness-110"
            >
              <MessageCircle className="!h-4 !w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </aside>
      </div>

      <section className="!relative !bg-transparent !pt-22 !pb-10 sm:!pt-24 sm:!pb-14">
        <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 !text-center sm:!px-6 lg:!px-8">
          {/* <div className="!mb-3 !flex !flex-wrap !items-center !justify-center !gap-2">
            <div className="!inline-flex !items-center !gap-1.5 !rounded-full !border !border-neutral-200 !bg-white/90 !px-3.5 !py-1 !shadow-xs">
              <Sparkles className="!h-3.5 !w-3.5 !text-[#E61C6D]" />
              <span className="!text-[11px] !font-extrabold !uppercase !tracking-[0.18em] !text-neutral-800">
                Packaging Design Company &amp; Branding Agency India
              </span>
            </div>
            <span className="!rounded-full !bg-neutral-100 !px-3 !py-1 !text-[11px] !font-bold !text-neutral-600">
              Since 2003
            </span>
          </div> */}

          <h1 className="!mx-auto !max-w-5xl !text-3xl !font-light !tracking-[-0.03em] !text-neutral-950 sm:!text-5xl lg:!text-[3.5rem] lg:!leading-[1.05]">
            We Build Brands That Perform –{" "}
            <span className="!relative !inline-block !text-[#E61C6D]">
              Guaranteed.
              {/* <svg
                aria-hidden="true"
                viewBox="0 0 280 14"
                className="!absolute !-bottom-1.5 !left-0 !w-full !text-[#C5F021]"
                fill="none"
              >
                <path
                  d="M2 10C65 3 190 1 278 9"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg> */}
            </span>
          </h1>

          <div className="!mt-4 !flex !flex-wrap !items-center !justify-center !gap-2.5">
            <a
              href="#packaging-showcase"
              onClick={(e) => handleSectionJump(e, "#packaging-showcase", "packaging-showcase")}
              className="group !inline-flex !items-center !gap-1.5 !rounded-full !bg-neutral-950 !px-5 !py-2 !text-xs sm:!text-sm !font-bold !text-white !shadow-md !transition-all !duration-200 hover:!bg-neutral-800"
            >
              <span>View Packaging Work</span>
              <ArrowUpRight className="!h-4 !w-4 !transition-transform !duration-200 group-hover:!translate-x-0.5 group-hover:!-translate-y-0.5" />
            </a>
            <a
              href="#enquiry"
              onClick={(e) => handleSectionJump(e, "#enquiry", "enquiry")}
              className="!inline-flex !items-center !gap-1.5 !rounded-full !border !border-neutral-200 !bg-white !px-5 !py-2 !text-xs sm:!text-sm !font-bold !text-neutral-900 !transition-all !duration-200 hover:!border-neutral-400"
            >
              Get a Quote
            </a>
          </div>

          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="!relative !mx-auto !mt-6 !max-w-6xl !overflow-hidden !rounded-sm !border !border-neutral-200/80 !bg-neutral-950 !shadow-[0_24px_70px_rgba(10,10,11,0.16)]"
          >
            <div className="!relative !h-[300px] sm:!h-[390px] lg:!h-[440px] !w-full">
              {heroSlides.map((slide, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <div
                    key={slide.src}
                    style={{
                      transform: isActive
                        ? `translate3d(${mousePos.x * 0.25}px, ${mousePos.y * 0.25}px, 0) scale(1.03)`
                        : "scale(1.08)",
                    }}
                    className={`!absolute !inset-0 !transition-all !duration-700 !ease-out ${
                      isActive
                        ? "!opacity-100 !z-10"
                        : "!opacity-0 !z-0 !pointer-events-none"
                    }`}
                  >
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      className="!h-full !w-full !object-cover"
                    />
                  </div>
                );
              })}

              <div
                style={{
                  transform: `translateX(calc(-50% + ${mousePos.x * -0.55}px)) translateY(${mousePos.y * -0.55}px)`,
                }}
                className="!absolute !left-1/2 !bottom-20 !z-20 !flex !h-28 !w-28 sm:!h-36 sm:!w-36 !flex-col !items-center !justify-center !rounded-full !bg-[#C5F021] !text-center !shadow-[0_18px_45px_rgba(197,240,33,0.45)] !ring-6 !ring-white/30 !transition-transform !duration-200 !ease-out"
              >
                <span className="!text-3xl sm:!text-4xl !font-black !tracking-tight !text-neutral-950 !tabular-nums">
                  {count}
                  {statSuffix}
                </span>

                <span className="!mt-0.5 !max-w-[96px] !text-[10px] sm:!text-[11px] !font-extrabold !leading-tight !text-neutral-900">
                  {currentSlide.statLabel}
                </span>
              </div>

              <div className="!absolute !bottom-0 !left-0 !right-0 !z-20 !flex !items-end !justify-end !gap-4 !p-4 sm:!p-6">
                <div className="!flex !items-center !gap-2">
                  <button
                    type="button"
                    onClick={() => goToSlide(activeSlide - 1)}
                    aria-label="Previous packaging slide"
                    className="!flex !h-9 !w-9 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/20 !bg-black/45 !text-white !backdrop-blur-md !transition hover:!bg-white hover:!text-neutral-950"
                  >
                    <ChevronLeft className="!h-4 !w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goToSlide(activeSlide + 1)}
                    aria-label="Next packaging slide"
                    className="!flex !h-9 !w-9 !cursor-pointer !items-center !justify-center !rounded-full !border !border-white/20 !bg-black/45 !text-white !backdrop-blur-md !transition hover:!bg-white hover:!text-neutral-950"
                  >
                    <ChevronRight className="!h-4 !w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}