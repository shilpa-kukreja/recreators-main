// "use client";

// import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
// import {
//   ArrowLeft,
//   ArrowRight,
//   MessageCircle,
//   Sparkles,
//   RotateCw,
//   Box,
// } from "lucide-react";

// const servicePills = [
//   "Box and label design",
//   "Cutting and fold lines",
//   "Print-ready files",
//   "3D previews",
//   "3D printed samples",
// ];

// const HERO_IMAGE = "/assets/images/landing-page/hero.webp";

// const showcaseCards = [
//   { id: "kokumba", title: "Kokumba soda · studio concept", image: "/assets/images/landing-page/01.png" },
//   { id: "mg-cafe", title: "MG Café", image: "/assets/images/landing-page/02.png" },
//   { id: "mossdew", title: "Mossdew serum · studio concept", image: "/assets/images/landing-page/03.png" },
//   { id: "mythra", title: "MYTHRA", image: "/assets/images/landing-page/04.png" },
//   { id: "flick", title: "Flick pack · studio concept", image: "/assets/images/landing-page/05.png" },
//   { id: "cups", title: "Studio cups · concept", image: "/assets/images/landing-page/06.png" },
//   { id: "drawer", title: "Drawer box · studio concept", image: "/assets/images/landing-page/07.png" },
//   { id: "sunbox", title: "Suncomb wildflower · studio concept", image: "/assets/images/landing-page/08.png" },
// ];

// function StudioImage({ src, alt, className = "", draggable = true }) {
//   const [failed, setFailed] = useState(false);
//   if (failed) {
//     return (
//       <div className="!flex !h-full !w-full !flex-col !items-center !justify-center !gap-2 !bg-neutral-900 !p-6 !text-center !text-neutral-200">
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
//       draggable={draggable}
//       decoding="async"
//       onError={() => setFailed(true)}
//       className={className}
//     />
//   );
// }

// function ThreePackStage({ imageSrc, scrollOpenAmount, manualOverride, onToggleOverride }) {
//   const mountRef = useRef(null);
//   const openTargetRef = useRef(0);
//   const manualOverrideRef = useRef(manualOverride);
//   const orbitRef = useRef({ rotX: 0.34, rotY: -0.58, dragX: 0, dragY: 0 });
//   const draggingRef = useRef(false);
//   const lastPointerRef = useRef({ x: 0, y: 0 });
//   const [webglReady, setWebglReady] = useState(false);
//   const [cssTilt, setCssTilt] = useState({ rx: 10, ry: -14 });

//   const effectiveOpen =
//     manualOverride === "open" ? 1 : manualOverride === "closed" ? 0 : scrollOpenAmount;

//   // useLayoutEffect fires synchronously before paint — removes 1-frame lag
//   useLayoutEffect(() => {
//     manualOverrideRef.current = manualOverride;
//   }, [manualOverride]);

//   useLayoutEffect(() => {
//     openTargetRef.current = effectiveOpen;
//   }, [effectiveOpen]);

//   useEffect(() => {
//     let mounted = true;
//     let rafId = 0;
//     let renderer;
//     let resizeObserver;
//     let pmrem;
//     let envTexture;
//     let contextLossHandler;

//     async function initThree() {
//       const container = mountRef.current;
//       if (!container) return;

//       try {
//         const THREE = await import("three");
//         if (!mounted || !mountRef.current) return;

//         const width = container.clientWidth || 560;
//         const height = container.clientHeight || 500;

//         const scene = new THREE.Scene();
//         const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
//         camera.position.set(0, 1.55, 6.7);
//         camera.lookAt(0, 0.2, 0);

//         renderer = new THREE.WebGLRenderer({
//           antialias: true,
//           alpha: true,
//           powerPreference: "high-performance",
//         });
//         renderer.setSize(width, height);
//         renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
//         renderer.shadowMap.enabled = true;
//         renderer.shadowMap.type = THREE.PCFSoftShadowMap;
//         renderer.toneMapping = THREE.ACESFilmicToneMapping;
//         renderer.toneMappingExposure = 1.12;

//         // If the GPU context is lost (rare, on mobile), fall back to CSS
//         contextLossHandler = (e) => {
//           e.preventDefault();
//           if (mounted) setWebglReady(false);
//         };
//         renderer.domElement.addEventListener("webglcontextlost", contextLossHandler);

//         container.innerHTML = "";
//         container.appendChild(renderer.domElement);

//         // Optional studio environment
//         try {
//           const { RoomEnvironment } = await import(
//             "three/examples/jsm/environments/RoomEnvironment.js"
//           );
//           if (mounted) {
//             pmrem = new THREE.PMREMGenerator(renderer);
//             const roomEnv =
//               RoomEnvironment.length === 0
//                 ? new RoomEnvironment()
//                 : new RoomEnvironment(renderer);
//             envTexture = pmrem.fromScene(roomEnv, 0.04).texture;
//             scene.environment = envTexture;
//           }
//         } catch {
//           /* environment is optional */
//         }

//         // Studio lighting
//         scene.add(new THREE.AmbientLight(0xffffff, 1.05));

//         const keyLight = new THREE.DirectionalLight(0xfff6eb, 2.4);
//         keyLight.position.set(4.5, 7, 5.5);
//         keyLight.castShadow = true;
//         keyLight.shadow.mapSize.set(1024, 1024);
//         scene.add(keyLight);

//         const fillLight = new THREE.DirectionalLight(0xe0f2f1, 1.05);
//         fillLight.position.set(-5, 3, 2);
//         scene.add(fillLight);

//         const rimLight = new THREE.DirectionalLight(0xc5f021, 0.85);
//         rimLight.position.set(-3, 4, -5);
//         scene.add(rimLight);

//         const boxGroup = new THREE.Group();
//         scene.add(boxGroup);

//         // ---------- TEXTURE with graceful error handling ----------
//         const loader = new THREE.TextureLoader();
//         const texture = loader.load(
//           imageSrc,
//           () => {
//             if (mounted) renderer.render(scene, camera);
//           },
//           undefined,
//           () => {
//             // eslint-disable-next-line no-console
//             console.warn(
//               "[ThreePackStage] Could not load texture:",
//               imageSrc,
//               "— using fallback color."
//             );
//           }
//         );
//         texture.colorSpace = THREE.SRGBColorSpace;
//         texture.anisotropy = 8;

//         const bodyMat = new THREE.MeshStandardMaterial({
//           map: texture,
//           color: 0x164e54, // fallback if the texture fails → teal, not blank white
//           roughness: 0.34,
//           metalness: 0.08,
//           envMapIntensity: 0.9,
//         });
//         const innerMat = new THREE.MeshStandardMaterial({
//           color: 0xf7f1e7,
//           roughness: 0.78,
//           metalness: 0.01,
//           side: THREE.DoubleSide,
//           envMapIntensity: 0.5,
//         });
//         const sideMat = new THREE.MeshStandardMaterial({
//           color: 0x164e54,
//           roughness: 0.4,
//           metalness: 0.12,
//           envMapIntensity: 0.8,
//         });
//         const foilMat = new THREE.MeshStandardMaterial({
//           color: 0xd4af37,
//           roughness: 0.22,
//           metalness: 0.85,
//           envMapIntensity: 1.4,
//         });

//         const w = 2.25;
//         const h = 2.35;
//         const d = 2.05;
//         const t = 0.06;

//         const makeWall = (gw, gh, gd, mat, x, y, z) => {
//           const mesh = new THREE.Mesh(new THREE.BoxGeometry(gw, gh, gd), mat);
//           mesh.position.set(x, y, z);
//           mesh.castShadow = true;
//           mesh.receiveShadow = true;
//           return mesh;
//         };

//         // 5-wall hollow carton
//         boxGroup.add(makeWall(w, t, d, innerMat, 0, -h / 2 + t / 2, 0));
//         boxGroup.add(
//           makeWall(w, h, t, [sideMat, sideMat, sideMat, sideMat, bodyMat, innerMat], 0, 0, d / 2 - t / 2)
//         );
//         boxGroup.add(
//           makeWall(w, h, t, [sideMat, sideMat, sideMat, sideMat, innerMat, bodyMat], 0, 0, -d / 2 + t / 2)
//         );
//         boxGroup.add(
//           makeWall(t, h, d, [innerMat, sideMat, sideMat, sideMat, sideMat, sideMat], -w / 2 + t / 2, 0, 0)
//         );
//         boxGroup.add(
//           makeWall(t, h, d, [bodyMat, innerMat, sideMat, sideMat, sideMat, sideMat], w / 2 - t / 2, 0, 0)
//         );

//         // Gold foil product insert
//         const insert = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 1.55, 32), foilMat);
//         insert.position.set(0, -0.22, 0);
//         insert.castShadow = true;
//         insert.receiveShadow = true;
//         boxGroup.add(insert);

//         // Dust flaps
//         const leftFlapPivot = new THREE.Group();
//         leftFlapPivot.position.set(-w / 2, h / 2, 0);
//         boxGroup.add(leftFlapPivot);
//         leftFlapPivot.add(makeWall(0.68, 0.05, d - 0.12, innerMat, 0.34, 0, 0));

//         const rightFlapPivot = new THREE.Group();
//         rightFlapPivot.position.set(w / 2, h / 2, 0);
//         boxGroup.add(rightFlapPivot);
//         rightFlapPivot.add(makeWall(0.68, 0.05, d - 0.12, innerMat, -0.34, 0, 0));

//         // Hinged lid
//         const lidPivot = new THREE.Group();
//         lidPivot.position.set(0, h / 2, -d / 2);
//         boxGroup.add(lidPivot);
//         lidPivot.add(
//           makeWall(
//             w + 0.02, 0.08, d + 0.02,
//             [sideMat, sideMat, bodyMat, innerMat, sideMat, sideMat],
//             0, 0.04, d / 2
//           )
//         );

//         // Tuck flap
//         const tuckPivot = new THREE.Group();
//         tuckPivot.position.set(0, 0.02, d + 0.01);
//         lidPivot.add(tuckPivot);
//         tuckPivot.add(makeWall(w - 0.04, 0.58, 0.05, sideMat, 0, -0.29, 0));

//         // Floor shadow
//         const shadowMat = new THREE.MeshBasicMaterial({
//           color: 0x0f172a,
//           transparent: true,
//           opacity: 0.11,
//         });
//         const shadowDisc = new THREE.Mesh(new THREE.CircleGeometry(2.15, 64), shadowMat);
//         shadowDisc.rotation.x = -Math.PI / 2;
//         shadowDisc.position.y = -h / 2 - 0.42;
//         scene.add(shadowDisc);

//         setWebglReady(true);

//         let smoothOpen = 0;
//         let lastFrameTime = performance.now();

//         const animate = () => {
//           if (!mounted) return;
//           rafId = window.requestAnimationFrame(animate);

//           const now = performance.now();
//           const dt = Math.min((now - lastFrameTime) / 1000, 0.1);
//           lastFrameTime = now;

//           const target =
//             manualOverrideRef.current === "open"
//               ? 1
//               : manualOverrideRef.current === "closed"
//               ? 0
//               : openTargetRef.current;

//           // Lambda = 10 → snappier response, less lag between scroll and animation
//           const lambda = 10;
//           const factor = 1 - Math.exp(-lambda * dt);
//           smoothOpen += (target - smoothOpen) * factor;

//           // Deterministic fold — no wobble, no bounce
//           lidPivot.rotation.x = -smoothOpen * 1.62;
//           tuckPivot.rotation.x = smoothOpen * 1.05;
//           leftFlapPivot.rotation.z = smoothOpen * 1.30;
//           rightFlapPivot.rotation.z = -smoothOpen * 1.30;

//           // Box is completely still unless scroll/drag drives it
//           boxGroup.position.y = smoothOpen * 0.08;
//           boxGroup.rotation.x =
//             orbitRef.current.rotX + smoothOpen * 0.14 + orbitRef.current.dragX * 0.008;
//           boxGroup.rotation.y =
//             orbitRef.current.rotY + smoothOpen * 0.22 + orbitRef.current.dragY * 0.01;

//           shadowDisc.scale.setScalar(1 - smoothOpen * 0.08);
//           shadowMat.opacity = 0.11 - smoothOpen * 0.03;

//           renderer.render(scene, camera);
//         };

//         animate();

//         resizeObserver = new ResizeObserver(() => {
//           if (!mountRef.current || !renderer) return;
//           const nextW = mountRef.current.clientWidth || width;
//           const nextH = mountRef.current.clientHeight || height;
//           camera.aspect = nextW / nextH;
//           camera.updateProjectionMatrix();
//           renderer.setSize(nextW, nextH);
//         });
//         resizeObserver.observe(container);
//       } catch (err) {
//         if (mounted) {
//           setWebglReady(false);
//           // eslint-disable-next-line no-console
//           console.warn("[ThreePackStage] WebGL init failed, using CSS fallback:", err);
//         }
//       }
//     }

//     initThree();

//     return () => {
//       mounted = false;
//       if (rafId) window.cancelAnimationFrame(rafId);
//       resizeObserver?.disconnect();
//       if (contextLossHandler && renderer?.domElement) {
//         renderer.domElement.removeEventListener("webglcontextlost", contextLossHandler);
//       }
//       envTexture?.dispose?.();
//       pmrem?.dispose?.();
//       renderer?.dispose?.();
//     };
//   }, [imageSrc]);

//   const handlePointerDown = (e) => {
//     draggingRef.current = true;
//     lastPointerRef.current = { x: e.clientX, y: e.clientY };
//     e.currentTarget.setPointerCapture?.(e.pointerId);
//   };

//   const handlePointerMove = (e) => {
//     if (draggingRef.current) {
//       const dx = e.clientX - lastPointerRef.current.x;
//       const dy = e.clientY - lastPointerRef.current.y;
//       orbitRef.current.dragY += dx;
//       orbitRef.current.dragX = Math.max(-45, Math.min(45, orbitRef.current.dragX + dy));
//       lastPointerRef.current = { x: e.clientX, y: e.clientY };
//     }
//     if (!webglReady) {
//       const rect = e.currentTarget.getBoundingClientRect();
//       const nx = (e.clientX - rect.left) / rect.width - 0.5;
//       const ny = (e.clientY - rect.top) / rect.height - 0.5;
//       setCssTilt({ rx: -ny * 16 + effectiveOpen * 8, ry: nx * 20 - 12 });
//     }
//   };

//   const handlePointerUp = (e) => {
//     draggingRef.current = false;
//     e.currentTarget.releasePointerCapture?.(e.pointerId);
//   };

//   const openPercent = Math.round(effectiveOpen * 100);
//   const isMostlyOpen = effectiveOpen > 0.35;

//   return (
//     <div
//       onPointerDown={handlePointerDown}
//       onPointerMove={handlePointerMove}
//       onPointerUp={handlePointerUp}
//       onPointerCancel={handlePointerUp}
//       onPointerLeave={() => {
//         draggingRef.current = false;
//         if (!webglReady) setCssTilt({ rx: 8, ry: -12 });
//       }}
//       className="group !relative !h-[440px] sm:!h-[520px] !w-full !cursor-grab !overflow-hidden !rounded-[2rem] !border !border-neutral-200/90 !bg-gradient-to-br !from-[#fafaf8] !via-[#f1f5f4] !to-[#e6efed]  active:!cursor-grabbing"
//     >
//       <div
//         aria-hidden="true"
//         className="!pointer-events-none !absolute !inset-0 !bg-[radial-gradient(circle_at_50%_40%,rgba(22,78,84,0.14),transparent_68%)]"
//       />

//       <div ref={mountRef} className="!absolute !inset-0 !z-10" />

//       {!webglReady && (
//         <div className="!relative !z-10 !flex !h-full !w-full !items-center !justify-center !p-8 ![perspective:1200px]">
//           <div
//             style={{ transform: `rotateX(${cssTilt.rx}deg) rotateY(${cssTilt.ry}deg)` }}
//             className="!relative !h-[280px] !w-[260px] sm:!h-[320px] sm:!w-[300px] ![transform-style:preserve-3d]"
//           >
//             <div
//               style={{ transform: `rotateX(${-effectiveOpen * 128}deg)` }}
//               className="!absolute !-top-16 !left-0 !right-0 !z-20 !h-20 !origin-bottom !rounded-t-2xl !border !border-white/40 !bg-[#164E54] !shadow-xl"
//             />
//             <div className="!relative !h-full !w-full !overflow-hidden !rounded-3xl !border !border-black/10 !bg-white !shadow-2xl">
//               <StudioImage
//                 src={HERO_IMAGE}
//                 alt="Suncomb box - 3D studio concept"
//                 draggable={false}
//                 className="!h-full !w-full !object-cover"
//               />
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="!absolute !top-4 !left-4 !right-4 !z-20 !flex !items-center !justify-between !gap-2">
//         {/* <span className="!inline-flex !items-center !gap-1.5 !rounded-full !bg-neutral-950/85 !px-3.5 !py-1.5 !text-[11px] !font-semibold !text-white !backdrop-blur-md">
//           <Box className="!h-3.5 !w-3.5 !text-[#C5F021]" />
//           {webglReady ? "Scroll to unfold · Drag to orbit" : "Scroll to unfold · Drag to tilt"}
//         </span> */}

//         {/* <button
//           type="button"
//           onClick={(e) => {
//             e.stopPropagation();
//             onToggleOverride();
//           }}
//           className="!inline-flex !cursor-pointer !items-center !gap-1.5 !rounded-full !bg-white/95 !px-4 !py-1.5 !text-xs !font-bold !text-neutral-950 !shadow-md !ring-1 !ring-black/10 !transition hover:!bg-neutral-950 hover:!text-white"
//         >
//           <RotateCw
//             className={`!h-3.5 !w-3.5 !transition-transform !duration-500 ${
//               isMostlyOpen ? "!rotate-180" : "!rotate-0"
//             }`}
//           />
//           <span>{isMostlyOpen ? "Close Pack" : "Open Pack"}</span>
//         </button> */}
//       </div>

//       <div className="!pointer-events-none !absolute !bottom-4 !left-4 !right-4 !z-20 !flex !items-center !justify-between !gap-3">
//         {/* <div className="!rounded-full !bg-neutral-950/85 !px-3.5 !py-1.5 !text-xs !font-medium !text-white !backdrop-blur-md">
//           Suncomb box · {openPercent > 5 ? `unfolding ${openPercent}%` : "closed"}
//         </div> */}
// {/* 
//         <div className="!hidden !h-1.5 !w-24 !overflow-hidden !rounded-full !bg-neutral-900/15 !backdrop-blur-md sm:!block">
//           <div
//             style={{ width: `${openPercent}%` }}
//             className="!h-full !rounded-full !bg-[#164E54] !transition-[width] !duration-100"
//           />
//         </div> */}
//       </div>
//     </div>
//   );
// }

// export default function PackagingShowcaseSection() {
//   const sectionRef = useRef(null);
//   const stageRef = useRef(null);
//   const viewportRef = useRef(null);
//   const trackRef = useRef(null);

//   const [scrollOpenAmount, setScrollOpenAmount] = useState(0);
//   const [manualOverride, setManualOverride] = useState(null);
//   const [maxScroll, setMaxScroll] = useState(0);
//   const [stripOffset, setStripOffset] = useState(0);
//   const [manualOffset, setManualOffset] = useState(0);
//   const [dragOffset, setDragOffset] = useState(0);
//   const [isDragging, setIsDragging] = useState(false);
//   const dragStartXRef = useRef(0);
//   const clickScrollYRef = useRef(0);

//   useEffect(() => {
//     const measure = () => {
//       const viewport = viewportRef.current;
//       const track = trackRef.current;
//       if (!viewport || !track) return;
//       setMaxScroll(Math.max(0, track.scrollWidth - viewport.clientWidth));
//     };

//     measure();
//     window.addEventListener("resize", measure);

//     let ro;
//     if (typeof ResizeObserver !== "undefined") {
//       ro = new ResizeObserver(measure);
//       if (viewportRef.current) ro.observe(viewportRef.current);
//       if (trackRef.current) ro.observe(trackRef.current);
//     }

//     return () => {
//       window.removeEventListener("resize", measure);
//       ro?.disconnect();
//     };
//   }, []);

//   useEffect(() => {
//     let rafId = null;

//     const updateScroll = () => {
//       const stage = stageRef.current;
//       const strip = viewportRef.current;
//       if (!stage || !strip) return;

//       const vh = window.innerHeight || 900;

//       // ================= BOX STAGE =================
//       // Timing is based on where the BOX CENTER sits in the viewport.
//       // This guarantees:
//       //   - open runs while the box is entering (user sees the lid start)
//       //   - hold runs while the box is centered (user sees the gold insert)
//       //   - close runs while the box's top edge is STILL ON SCREEN
//       const stageRect = stage.getBoundingClientRect();
//       const halfBox = stageRect.height / 2;
//       const boxCenterY = stageRect.top + halfBox;

//       const OPEN_START = vh * 0.88;
//       const OPEN_END = vh * 0.60;
//       const CLOSE_START = vh * 0.48;
//       // CLOSE_END: end close while box top edge is 30 px below viewport top.
//       // On tall screens this is ~0.30 vh; on short screens it clamps to halfBox+30.
//       const CLOSE_END = Math.max(vh * 0.28, halfBox + 30);

//       let openAmount = 0;
//       if (boxCenterY <= CLOSE_END) {
//         openAmount = 0;
//       } else if (boxCenterY <= CLOSE_START) {
//         openAmount = (boxCenterY - CLOSE_END) / (CLOSE_START - CLOSE_END);
//       } else if (boxCenterY <= OPEN_END) {
//         openAmount = 1;
//       } else if (boxCenterY <= OPEN_START) {
//         openAmount = (OPEN_START - boxCenterY) / (OPEN_START - OPEN_END);
//       } else {
//         openAmount = 0;
//       }

//       const easedOpen = openAmount * openAmount * (3 - 2 * openAmount);
//       setScrollOpenAmount(easedOpen);

//       // ================= HORIZONTAL STRIP =================
//       const stripRect = strip.getBoundingClientRect();
//       const stripTravel = vh + stripRect.height;
//       const stripProgress = Math.min(
//         Math.max((vh - stripRect.top) / (stripTravel || 1), 0),
//         1
//       );
//       setStripOffset(stripProgress * maxScroll);

//       // ================= AUTO-RELEASE MANUAL OVERRIDE =================
//       if (manualOverride && Math.abs(window.scrollY - clickScrollYRef.current) > 80) {
//         setManualOverride(null);
//       }
//     };

//     const onScroll = () => {
//       if (rafId) return;
//       rafId = window.requestAnimationFrame(() => {
//         updateScroll();
//         rafId = null;
//       });
//     };

//     updateScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     return () => {
//       window.removeEventListener("scroll", onScroll);
//       if (rafId) window.cancelAnimationFrame(rafId);
//     };
//   }, [maxScroll, manualOverride]);

//   const clampOffset = (value) => Math.min(Math.max(value, -maxScroll), 0);
//   const combinedOffset = clampOffset(-stripOffset + manualOffset + dragOffset);
//   const progressRatio = maxScroll > 0 ? Math.abs(combinedOffset) / maxScroll : 1;

//   const stepCarousel = (direction) => {
//     const cardWidth = viewportRef.current
//       ? Math.min(360, Math.max(260, viewportRef.current.clientWidth * 0.75))
//       : 350;
//     setManualOffset((prev) => {
//       const currentTotal = clampOffset(-stripOffset + prev);
//       const targetTotal = clampOffset(currentTotal + direction * cardWidth);
//       return targetTotal + stripOffset;
//     });
//   };

//   const handleToggleOverride = () => {
//     clickScrollYRef.current = window.scrollY;
//     setManualOverride((prev) => {
//       if (prev === "open") return "closed";
//       if (prev === "closed") return "open";
//       return scrollOpenAmount > 0.35 ? "closed" : "open";
//     });
//   };

//   const handlePointerDown = (e) => {
//     if (e.pointerType === "mouse" && e.button !== 0) return;
//     setIsDragging(true);
//     dragStartXRef.current = e.clientX;
//     e.currentTarget.setPointerCapture?.(e.pointerId);
//   };

//   const handlePointerMove = (e) => {
//     if (!isDragging) return;
//     const delta = e.clientX - dragStartXRef.current;
//     const base = -stripOffset + manualOffset;
//     const nextTotal = clampOffset(base + delta);
//     setDragOffset(nextTotal - base);
//   };

//   const finishDrag = () => {
//     if (!isDragging) return;
//     setManualOffset((prev) => clampOffset(-stripOffset + prev + dragOffset) + stripOffset);
//     setDragOffset(0);
//     setIsDragging(false);
//   };

//   return (
//     <section
//       ref={sectionRef}
//       id="work"
//       className="!relative !block !border-t !border-neutral-100 !bg-white !py-20 !text-neutral-950 !opacity-100 !overflow-x-clip sm:!py-12"
//     >
//       {/* <div
//         aria-hidden="true"
//         className="!pointer-events-none !absolute !inset-0 !bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] !bg-[length:26px_26px] !opacity-45"
//       />
//       <div
//         aria-hidden="true"
//         className="!pointer-events-none !absolute !-right-28 !top-16 !h-[380px] !w-[380px] !rounded-full !bg-[#F04423]/8 !blur-3xl"
//       />
//       <div
//         aria-hidden="true"
//         className="!pointer-events-none !absolute !-left-28 !bottom-24 !h-[360px] !w-[360px] !rounded-full !bg-[#E61C6D]/8 !blur-3xl"
//       /> */}

//       <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
//         <div className="!grid !grid-cols-1 !items-center !gap-10 lg:!grid-cols-12 lg:!gap-12">
//           <div className="lg:!col-span-6">
//             {/* <div className="!mb-4 !inline-flex !items-center !gap-2 !rounded-full !border !border-neutral-200 !bg-neutral-50 !px-3.5 !py-1.5 !text-xs !font-bold !text-neutral-700">
//               <Sparkles className="!h-3.5 !w-3.5 !text-[#E61C6D]" />
//               <span>Structural &amp; Shelf Packaging</span>
//             </div> */}

//             <h2 className="!text-4xl !font-black !leading-[1.03] !tracking-[-0.03em] !text-neutral-950 sm:!text-5xl lg:!text-[3.6rem]">
//               Packaging that gets{" "}
//               <span className="!mt-1 !block !font-serif !font-semibold !italic !tracking-normal !text-[#9F1239]">
//                 picked up.
//               </span>
//             </h2>

//             <p className="!mt-6 !max-w-xl !text-base !leading-relaxed !text-neutral-600 sm:!text-lg">
//               Boxes, jars, cans, pouches and labels. You see the finished pack in 3D
//               before anything is printed, and your printer gets files that fold the way
//               they should.
//             </p>

//             <div className="!mt-7 !flex !flex-wrap !gap-2.5">
//               {servicePills.map((pill) => (
//                 <span
//                   key={pill}
//                   className="!rounded-full !border !border-neutral-200 !bg-white !px-4 !py-2 !text-xs !font-semibold !text-neutral-800 !shadow-xs !transition-all !duration-300 hover:!border-neutral-950 hover:!bg-neutral-950 hover:!text-white sm:!text-sm"
//                 >
//                   {pill}
//                 </span>
//               ))}
//             </div>

//             <div className="!mt-8">
//               <a
//                 href="https://wa.me/919811247795?text=Hi%20Recreators%2C%20I%20want%20to%20ask%20about%20packaging"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="group !inline-flex !items-center !gap-2.5 !rounded-xl !bg-neutral-950 !px-6 !py-3.5 !text-sm !font-bold !text-white !shadow-xl !shadow-neutral-950/15 !transition-all !duration-300 hover:!-translate-y-0.5 hover:!bg-[#F04423]"
//               >
//                 <MessageCircle className="!h-4 !w-4 !transition-transform !duration-300 group-hover:!scale-110" />
//                 <span>Ask about packaging</span>
//               </a>
//             </div>
//           </div>

//           <div ref={stageRef} className="lg:!col-span-6">
//             <ThreePackStage
//               imageSrc={HERO_IMAGE}
//               scrollOpenAmount={scrollOpenAmount}
//               manualOverride={manualOverride}
//               onToggleOverride={handleToggleOverride}
//             />
//           </div>
//         </div>

//         <div className="!mt-14 sm:!mt-16">
//           <div className="!mb-5 !flex !items-center !justify-between !gap-4">
//             <div className="!flex !items-center !gap-3">
//               {/* <p className="!text-xs !font-bold !uppercase !tracking-[0.18em] !text-neutral-500">
//                 Drag or scroll to explore packs
//               </p> */}
//               {/* <div className="!hidden !h-1 !w-24 !overflow-hidden !rounded-full !bg-neutral-200 sm:!block">
//                 <div
//                   style={{ width: `${Math.round(progressRatio * 100)}%` }}
//                   className="!h-full !rounded-full !bg-neutral-950 !transition-[width] !duration-150"
//                 />
//               </div> */}
//             </div>

//             <div className="!flex !items-center !gap-2.5">
//               <button
//                 type="button"
//                 onClick={() => stepCarousel(1)}
//                 disabled={combinedOffset >= -1}
//                 aria-label="Previous packaging concept"
//                 className="!flex !h-11 !w-11 !cursor-pointer !items-center !justify-center !rounded-full !border !border-neutral-300 !bg-white !text-neutral-900 !shadow-xs !transition-all !duration-200 hover:!border-neutral-950 hover:!bg-neutral-950 hover:!text-white disabled:!cursor-not-allowed disabled:!opacity-35"
//               >
//                 <ArrowLeft className="!h-4 !w-4" />
//               </button>
//               <button
//                 type="button"
//                 onClick={() => stepCarousel(-1)}
//                 disabled={combinedOffset <= -maxScroll + 1}
//                 aria-label="Next packaging concept"
//                 className="!flex !h-11 !w-11 !cursor-pointer !items-center !justify-center !rounded-full !border !border-neutral-300 !bg-white !text-neutral-900 !shadow-xs !transition-all !duration-200 hover:!border-neutral-950 hover:!bg-neutral-950 hover:!text-white disabled:!cursor-not-allowed disabled:!opacity-35"
//               >
//                 <ArrowRight className="!h-4 !w-4" />
//               </button>
//             </div>
//           </div>

//           <div
//             ref={viewportRef}
//             onPointerDown={handlePointerDown}
//             onPointerMove={handlePointerMove}
//             onPointerUp={finishDrag}
//             onPointerCancel={finishDrag}
//             className="!relative !cursor-grab !touch-pan-y !select-none !overflow-hidden active:!cursor-grabbing"
//           >
//             <div
//               ref={trackRef}
//               style={{ transform: `translate3d(${combinedOffset}px, 0, 0)` }}
//               className={`!flex !w-max !gap-5 !will-change-transform ${
//                 isDragging
//                   ? "!transition-none"
//                   : "!transition-transform !duration-150 !ease-out"
//               }`}
//             >
//               {showcaseCards.map((card) => (
//                 <article
//                   key={card.id}
//                   className="group !relative !h-[330px] !w-[270px] !shrink-0 !overflow-hidden !rounded-[1.75rem] !border !border-neutral-200/90 !bg-neutral-100 !shadow-[0_18px_45px_rgba(15,23,42,0.08)] sm:!h-[370px] sm:!w-[330px]"
//                 >
//                   <StudioImage
//                     src={card.image}
//                     alt={card.title}
//                     draggable={false}
//                     className="!h-full !w-full !object-cover !transition-transform !duration-700 !ease-out group-hover:!scale-105"
//                   />
//                   <div className="!pointer-events-none !absolute !inset-0 !bg-gradient-to-t !from-black/55 !via-transparent !to-transparent" />
//                   <div className="!absolute !bottom-3.5 !left-3.5 !rounded-full !bg-neutral-950/85 !px-3.5 !py-1.5 !text-xs !font-medium !text-white !backdrop-blur-md">
//                     {card.title}
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";

const servicePills = [
  "Boxes and cartons",
  "Pouches and sachets",
  "Labels",
  "Jars, bottles and cans",
  "Range and SKU systems",
  "Packaging redesign",
  "3D renders and mockups",
  "Festive and gift editions"
];

// const HERO_IMAGE = "/assets/images/landing-page/hero.webp";

const showcaseCards = [
  { id: "kokumba", title: "Kokumba soda · studio concept", image: "/assets/images/landing-page/01.png" },
  { id: "mg-cafe", title: "MG Café", image: "/assets/images/landing-page/02.png" },
  { id: "mossdew", title: "Mossdew serum · studio concept", image: "/assets/images/landing-page/03.png" },
  { id: "mythra", title: "MYTHRA", image: "/assets/images/landing-page/04.png" },
  { id: "flick", title: "Flick pack · studio concept", image: "/assets/images/landing-page/05.png" },
  { id: "cups", title: "Studio cups · concept", image: "/assets/images/landing-page/06.png" },
  { id: "drawer", title: "Drawer box · studio concept", image: "/assets/images/landing-page/07.png" },
  { id: "sunbox", title: "Suncomb wildflower · studio concept", image: "/assets/images/landing-page/08.png" },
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
  .wa-text-gradient {
    background-image: linear-gradient(90deg, #FF9A2E 0%, #F04423 48%, #E61C6D 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    color: transparent;
  }
  @media (prefers-reduced-motion: reduce) {
    .wa-pulse { animation: none; }
  }
`;

function StudioImage({ src, alt, className = "", draggable = true }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="!flex !h-full !w-full !flex-col !items-center !justify-center !gap-2 !bg-neutral-900 !p-6 !text-center !text-neutral-200">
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
      draggable={draggable}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function PackagingShowcaseSection() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  const offsetRef = useRef(0);
  const loopWidthRef = useRef(0);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(0);
  const dragRef = useRef({ active: false, startX: 0, startOffset: 0 });

  useEffect(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track) return;

    const measure = () => {
      if (track.children.length < 2) return;
      const first = track.children[0];
      const second = track.children[1];
      const w = second.offsetLeft - first.offsetLeft;
      if (w > 0) loopWidthRef.current = w;
    };

    measure();

    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(measure);
      ro.observe(track);
      if (viewport) ro.observe(viewport);
    }
    window.addEventListener("resize", measure);

    let mounted = true;
    const SPEED = 90;

    const tick = (t) => {
      if (!mounted) return;
      if (!lastTimeRef.current) lastTimeRef.current = t;
      const dt = Math.min((t - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = t;

      const loopWidth = loopWidthRef.current;
      if (loopWidth > 0) {
        if (!dragRef.current.active) {
          offsetRef.current -= SPEED * dt;
        }
        while (offsetRef.current <= -loopWidth) offsetRef.current += loopWidth;
        while (offsetRef.current > 0) offsetRef.current -= loopWidth;
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      mounted = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = 0;
      window.removeEventListener("resize", measure);
      ro?.disconnect();
    };
  }, []);

  const stepCarousel = (direction) => {
    const cardWidth = viewportRef.current
      ? Math.min(360, Math.max(260, viewportRef.current.clientWidth * 0.75))
      : 350;
    offsetRef.current += direction * cardWidth;
  };

  const handlePointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragRef.current.active = true;
    dragRef.current.startX = e.clientX;
    dragRef.current.startOffset = offsetRef.current;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    offsetRef.current = dragRef.current.startOffset + (e.clientX - dragRef.current.startX);
  };

  const finishDrag = (e) => {
    dragRef.current.active = false;
    e?.currentTarget?.releasePointerCapture?.(e.pointerId);
  };

  const CARD_SHAPE = "polygon(0 0, 100% 0, 100% 92%, 92% 100%, 0 100%)";
  const CARD_POINTS = "0,0 100,0 100,92 92,100 0,100";

  return (
    <section
      ref={sectionRef}
      id="work"
      className="ht-scope !relative !block !border-neutral-100 !bg-transparent !py-16 !text-neutral-950 !opacity-100 !overflow-x-clip sm:!py-12"
    >
      <style dangerouslySetInnerHTML={{ __html: sectionStyles }} />

      <div className="!relative !z-10 !mx-auto !max-w-7xl !px-4 sm:!px-6 lg:!px-8">
        <div className="!grid !grid-cols-1 !items-center !gap-10 lg:!grid-cols-12 lg:!gap-12">
          <div className="lg:!col-span-6">
            <h2 className="!text-4xl !font-light !leading-[1.03] !tracking-[-0.03em] !text-neutral-950 sm:!text-5xl lg:!text-[3.6rem]">
              Packaging that gets{" "}
              <span className="wa-text-gradient !mt-1 !block !tracking-normal">
                picked up.
              </span>
            </h2>

            <p className="!mt-6 !max-w-xl !text-base !leading-relaxed !text-neutral-600 sm:!text-lg">
              Boxes, jars, cans, pouches and labels. You see the finished pack in 3D
              before anything is printed, and your printer gets files that fold the way
              they should.
            </p>

            <div className="!mt-7 !flex !flex-wrap !gap-2.5">
              {servicePills.map((pill) => (
                <span
                  key={pill}
                  className="!rounded-full !border !border-neutral-200 !bg-white !px-4 !py-2 !text-xs !font-semibold !text-neutral-800 !shadow-xs !transition-all !duration-300 hover:!border-neutral-950 hover:!bg-neutral-950 hover:!text-white sm:!text-sm"
                >
                  {pill}
                </span>
              ))}
            </div>

            <div className="!mt-8">
              <a
                href="https://wa.me/919811247795?text=Hi%20Recreators%2C%20I%20want%20to%20ask%20about%20packaging"
                target="_blank"
                rel="noopener noreferrer"
                className="wa-gradient group !inline-flex !items-center !gap-2.5 !rounded-xl !px-6 !py-3.5 !text-sm !font-bold !text-white !shadow-xl !shadow-neutral-950/15 !transition-all !duration-300 hover:!-translate-y-0.5 hover:!brightness-110"
              >
                <MessageCircle className="!h-4 !w-4 !transition-transform !duration-300 group-hover:!scale-110" />
                <span>Ask about packaging</span>
              </a>
            </div>
          </div>

          <div className="lg:!col-span-6">
            <div className="group !relative !h-[440px] sm:!h-[620px] !w-full !overflow-hidden !rounded-sm !border !border-neutral-200/90 !bg-gradient-to-br !from-[#fafaf8] !via-[#f1f5f4] !to-[#e6efed] !shadow-[0_24px_70px_rgba(10,10,11,0.10)]">
              {/* <StudioImage
                src={HERO_IMAGE}
                alt="Packaging design studio concept"
                draggable={false}
                className="!h-full !w-full !object-cover !transition-transform !duration-700 !ease-out group-hover:!scale-[1.03]"
              /> */}
              <video
  autoPlay
  muted
  loop
  playsInline
  
  preload="auto"
  className="!block !h-full !w-full !object-cover"
  onError={(e) => {
    console.error("Video loading error:", e.currentTarget.error);
  }}
  onCanPlay={() => {
    console.log("Packaging video is ready to play");
  }}
>
  <source
    src="/assets/images/landing-page/boxvideo1.mp4"
    type="video/mp4"
  />
  Your browser does not support HTML video.
</video> 
            </div>
          </div>
        </div>

        <div className="!mt-14 sm:!mt-16">
          <div className="!mb-5 !flex !items-center !justify-end !gap-4">
            <div className="!flex !items-center !gap-2.5">
              <button
                type="button"
                onClick={() => stepCarousel(1)}
                aria-label="Previous packaging concept"
                className="!flex !h-11 !w-11 !cursor-pointer !items-center !justify-center !rounded-full !border !border-neutral-300 !bg-white !text-neutral-900 !shadow-xs !transition-all !duration-200 hover:!border-neutral-950 hover:!bg-neutral-950 hover:!text-white"
              >
                <ArrowLeft className="!h-4 !w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepCarousel(-1)}
                aria-label="Next packaging concept"
                className="!flex !h-11 !w-11 !cursor-pointer !items-center !justify-center !rounded-full !border !border-neutral-300 !bg-white !text-neutral-900 !shadow-xs !transition-all !duration-200 hover:!border-neutral-950 hover:!bg-neutral-950 hover:!text-white"
              >
                <ArrowRight className="!h-4 !w-4" />
              </button>
            </div>
          </div>

          <div
            ref={viewportRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            className="!relative !cursor-grab !touch-pan-y !select-none !overflow-hidden active:!cursor-grabbing"
          >
            <div ref={trackRef} className="!flex !w-max !will-change-transform">
              {[0, 1].map((copy) => (
                <div key={copy} className="!flex !gap-5 !pr-5">
                  {showcaseCards.map((card) => (
                    <article
                      key={`${card.id}-${copy}`}
                      className="group !relative !h-[330px] !w-[270px] !shrink-0 sm:!h-[370px] sm:!w-[330px]"
                    >
                      <div
                        style={{ clipPath: CARD_SHAPE, WebkitClipPath: CARD_SHAPE }}
                        className="!relative !h-full !w-full !overflow-hidden !bg-neutral-100"
                      >
                        <StudioImage
                          src={card.image}
                          alt={card.title}
                          draggable={false}
                          className="!h-full !w-full !object-cover !transition-transform !duration-700 !ease-out group-hover:!scale-105"
                        />

                        {/* <video
  className="!h-full !w-full !object-cover !transition-transform !duration-700 !ease-out group-hover:!scale-[1.03]"
  autoPlay
  muted
  loop
  playsInline
  preload="metadata"
  poster="/assets/images/landing-page/hero.webp"
>
  <source
    src="/assets/videos/packaging-showreel.mp4"
    type="video/mp4"
  />
  Your browser does not support the video tag.
</video> */}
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
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}