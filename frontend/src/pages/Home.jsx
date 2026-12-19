import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ScrollSection, { rushEase } from "../components/ScrollSection";
import GravityDotsCanvas from "../components/GravityDotsCanvas";
import ViewportVideo from "../components/ViewportVideo";
import RevenueMotive, { HeroMixingTitle } from "../components/RevenueMotive";
import ServiceStackSection from "../components/ServiceStackSection";
import { ResultsSvgStickers } from "../components/ServiceStackIllustrations";
import { TestimonialsSection } from "@/components/ui/testimonials-3";
import { getUrlForPage, handleSpaClick } from "../routes";
import { logoColumns } from "../data/clientLogos";

// Media Assets (Reels)
import reel1 from "../assets/clientvideos/Saran TIles 06.mp4";
import reel2 from "../assets/clientvideos/WhatsApp Video 2026-10-26 at 1.56.35 PM.mp4";
import reel3 from "../assets/clientvideos/WhatsApp Video 2026-10-26 at 2.01.33 PM.mp4";
import reel4 from "../assets/clientvideos/WhatsApp Video 2026-10-26 at 2.02.32 PM.mp4";
import reel5 from "../assets/clientvideos/WhatsApp Video 2026-10-26 at 2.20.36 PM.mp4";

// Client videos are linked on demand so large files never block the initial page load.
const clientReels = [
  {
    id: 1,
    tag: "Creators x Brands",
    title: "Saran Tiles",
    subTag: "Reels",
    src: reel1,
    badge: null,
  },
  {
    id: 2,
    tag: "Viral Reach",
    title: "Client Campaign Film",
    subTag: "Reels",
    src: reel2,
    badge: null,
  },
  {
    id: 3,
    tag: "Hospitality",
    title: "Social Growth Reel",
    subTag: "Reels",
    src: reel3,
    badge: "Rise Media",
  },
  {
    id: 4,
    tag: "Campus Growth",
    title: "Performance Creative",
    subTag: "Reels",
    src: reel4,
    badge: null,
  },
  {
    id: 5,
    tag: "Brand Story",
    title: "Latest Client Reel",
    subTag: "Reels",
    src: reel5,
    badge: "Rise Media",
  },
];

export default function Home({ setPage }) {
  const heroRef = useRef(null);
  const [activeVideoModal, setActiveVideoModal] = useState(null);
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const reelTouchStartX = useRef(0);

  const handlePrevReel = () => {
    setActiveReelIndex((prev) => (prev - 1 + clientReels.length) % clientReels.length);
  };

  const handleNextReel = () => {
    setActiveReelIndex((prev) => (prev + 1) % clientReels.length);
  };

  const handleReelTouchStart = (e) => {
    reelTouchStartX.current = e.touches[0].clientX;
  };

  const handleReelTouchEnd = (e) => {
    const diff = reelTouchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) {
      handleNextReel();
    } else if (diff < -50) {
      handlePrevReel();
    }
  };

  const testimonials = [
    {
      name: "Saranya",
      role: "Founder",
      quote:
        "High-intent leads surged within weeks. The WhatsApp automation saved hours every single day.",
    },
    {
      name: "Prem Charles",
      role: "Founder",
      quote:
        "A completely different caliber of speed, creative quality, and execution across every campaign.",
    },
    {
      name: "Meera Krishnan",
      role: "Director",
      quote:
        "Our digital presence went from invisible to booking consistent, qualified revenue every week.",
    },
  ];

  return (
    <main className="relative bg-white pt-20 sm:pt-[88px]">

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 1: HERO BANNER (Editorial Full-Screen Hero)
      ───────────────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="section-fullscreen bg-white py-8 sm:py-12 border-b border-[#eaeaea] relative overflow-hidden"
      >
        {/* Interactive Gravity Dotted Canvas Background */}
        <GravityDotsCanvas containerRef={heroRef} />

        {/* Ambient Blur Color Effect (Luminous Cyan & Sky Glow - GPU Accelerated) */}
        <div className="ambient-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[750px] h-[300px] sm:h-[380px] bg-gradient-to-tr from-[#12b7d4]/20 via-[#38bdf8]/15 to-transparent rounded-full blur-[60px] pointer-events-none -z-0" />
        <div className="ambient-glow absolute top-4 right-10 w-[300px] h-[300px] bg-[#12b7d4]/10 rounded-full blur-[50px] pointer-events-none" />

        <div className="rush-container text-left md:text-center relative z-10">

          {/* Brand Badge & Logo (Left-aligned on mobile, centered on tablet/desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.01 }}
            transition={{ duration: 0.45, ease: rushEase }}
            className="flex items-center justify-start md:justify-center mb-5 sm:mb-8"
          >
            <div className="inline-flex items-center gap-3 sm:gap-4 group cursor-default transition-transform">
              <img
                src="/logo.png"
                alt="Rise With Media Official Logo"
                fetchPriority="high"
                className="w-9 h-9 sm:w-12 sm:h-12 md:w-14 md:h-14 object-contain group-hover:scale-105 transition-transform"
              />
              <span className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-[#000000] font-['Outfit'] leading-none">
                Rise With <span className="text-[#12b7d4]">Media</span>
              </span>
            </div>
          </motion.div>

          {/* Main Display Headline — 0.5s Text Mix alternating Hero Motto & Revenue Motive */}
          <div className="max-w-5xl md:mx-auto mb-6 md:mb-8">
            <HeroMixingTitle />

            {/* Subtitle: Not just visible, Memorable & Making Money. */}
            <div className="overflow-visible flex flex-wrap justify-start md:justify-center items-baseline mt-2.5 sm:mt-3 gap-x-1.5 sm:gap-x-2 pb-1 sm:pb-2 pt-1">
              <motion.span
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.01 }}
                transition={{ duration: 0.45, ease: rushEase }}
                className="font-['Manrope'] font-medium text-base sm:text-xl md:text-2xl text-[#444444]"
              >
                Not just
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.01 }}
                transition={{ duration: 0.45, ease: rushEase }}
                className="font-['Manrope'] font-medium text-base sm:text-xl md:text-2xl text-[#444444]"
              >
                <span className="text-[#12b7d4] font-semibold">visible,</span> Memorable &amp; Making Money.
              </motion.span>
            </div>
          </div>

          {/* Sub-Hero CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.01 }}
            transition={{ duration: 0.4, ease: rushEase }}
            className="flex flex-wrap items-center justify-start md:justify-center gap-3 sm:gap-4 mt-6 md:mt-8"
          >
            <a
              href={getUrlForPage("contact")}
              onClick={(e) => handleSpaClick(e, "contact", setPage)}
              className="btn-rush-black cursor-pointer text-xs sm:text-sm font-['Outfit'] font-semibold px-6 py-3.5 md:px-9 md:py-4 shadow-sm hover:bg-[#12b7d4] hover:text-white transition-all hover:scale-105 active:scale-95"
            >
              Get Started
            </a>
            <a
              href={getUrlForPage("works")}
              onClick={(e) => handleSpaClick(e, "works", setPage)}
              className="btn-rush-cyan cursor-pointer text-xs sm:text-sm font-['Outfit'] font-semibold px-6 py-3.5 md:px-9 md:py-4 shadow-sm hover:scale-105 active:scale-95"
            >
              View Case Studies
            </a>
          </motion.div>

        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 2: WHAT WE COVER (Flolapo-Style Sticky Stacking Cards)
      ───────────────────────────────────────────────────────────────── */}
      <ServiceStackSection setPage={setPage} />

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 3: OUR WORKS (Tilted Video Cards with Stroke Text Blend)
      ───────────────────────────────────────────────────────────────── */}
      <ScrollSection fullScreen className="bg-white py-8 sm:py-12 border-b border-[#eaeaea] relative overflow-hidden">

        {/* Ambient Blur Color Effect (GPU Accelerated) */}
        <div className="ambient-glow absolute -top-10 left-1/2 -translate-x-1/2 w-[600px] h-[260px] bg-[#12b7d4]/12 rounded-full blur-[60px] pointer-events-none" />

        {/* Background "RISE WITH MEDIA" Stroke Text Blend (Reference UI Style - GPU Accelerated) */}
        <div className="ambient-glow absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
          <span
            className="text-[5.5rem] sm:text-[10rem] md:text-[14rem] lg:text-[17rem] font-bold tracking-tight whitespace-nowrap leading-none select-none opacity-20 transform-gpu"
            style={{
              fontFamily: "'Outfit', sans-serif",
              WebkitTextStroke: "2px rgba(0, 0, 0, 0.35)",
              color: "transparent",
            }}
          >
            Rise With Media
          </span>
        </div>

        <div className="rush-container relative z-10 w-full">

          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.02 }}
              transition={{ duration: 0.4, ease: rushEase }}
              className="tag-bubble-cyan mb-2 inline-block"
            >
              Our Works
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.02 }}
              transition={{ duration: 0.45, ease: rushEase }}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#000000] font-['Outfit'] leading-tight mb-2"
            >
              Works That <span className="text-[#12b7d4]">Captivate</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.02 }}
              transition={{ duration: 0.45, ease: rushEase }}
              className="font-['Manrope'] font-medium text-sm sm:text-base md:text-lg text-[#555555]"
            >
              High-converting short-form creative, viral reels & brand storytelling.
            </motion.p>
          </div>

          {/* Interactive Video Swiper Carousel with Buttons */}
          <div
            className="relative w-full pb-2 pt-1"
            style={{ touchAction: "pan-y" }}
            onTouchStart={handleReelTouchStart}
            onTouchEnd={handleReelTouchEnd}
          >
            {/* Prev and Next Floating Buttons (Desktop/Tablet) */}
            <button
              onClick={handlePrevReel}
              aria-label="Previous reel"
              className="absolute -left-2 sm:left-2 lg:left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/95 border border-neutral-300 text-black hover:bg-black hover:text-white hover:border-black shadow-lg flex items-center justify-center transition-all cursor-pointer active:scale-90"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={handleNextReel}
              aria-label="Next reel"
              className="absolute -right-2 sm:right-2 lg:right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/95 border border-neutral-300 text-black hover:bg-black hover:text-white hover:border-black shadow-lg flex items-center justify-center transition-all cursor-pointer active:scale-90"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Tilted Staggered Video Cards (Single focused card on mobile for max GPU speed, 3 cards on desktop) */}
            <div className="relative w-full flex items-center justify-center gap-5 sm:gap-7 lg:gap-10 px-4 sm:px-12">
              {[0, 1, 2].map((offset) => {
                const reelIndex = (activeReelIndex + offset) % clientReels.length;
                const reel = clientReels[reelIndex];
                const rotateClass = offset === 0 ? "sm:-rotate-[4.5deg]" : offset === 1 ? "sm:rotate-[2.5deg]" : "sm:-rotate-[3.5deg]";
                const translateYClass = offset === 1 ? "sm:-translate-y-2 sm:-translate-y-3 z-10" : "sm:translate-y-3 sm:translate-y-6";
                const displayClass = offset > 0 ? "hidden sm:flex" : "flex";

                return (
                  <motion.div
                    key={`${reel.id}-${offset}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: rushEase }}
                    className={`flex-col items-center group transition-transform ${translateYClass} ${rotateClass} ${displayClass}`}
                  >
                    {/* Video Card */}
                    <motion.div
                      whileHover={{ scale: 1.04, y: -4 }}
                      transition={{ type: "spring", stiffness: 280, damping: 22 }}
                      onClick={() => setActiveVideoModal(reel.src)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") setActiveVideoModal(reel.src);
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Open ${reel.title} video`}
                      className="relative aspect-[9/16] w-[210px] sm:w-[220px] lg:w-[250px] xl:w-[270px] rounded-3xl overflow-hidden bg-black shadow-[0_20px_45px_rgba(0,0,0,0.18)] border-2 border-white hover:border-[#12b7d4] focus-visible:border-[#12b7d4] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#12b7d4]/25 transition-colors duration-300 cursor-pointer gpu-smooth"
                    >
                      <ViewportVideo src={reel.src} className="absolute inset-0 h-full w-full object-contain bg-black gpu-smooth" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent pointer-events-none" />

                      {/* Optional Circular Brand Badge */}
                      {reel.badge && (
                        <div className="absolute bottom-5 right-4 w-12 h-12 rounded-full bg-[#12b7d4] border-2 border-white flex items-center justify-center text-white text-[9px] font-bold font-['Outfit'] text-center shadow-lg p-1 select-none pointer-events-none">
                          {reel.badge}
                        </div>
                      )}

                      {/* Overlay Text Inside Card */}
                      <div className={`absolute bottom-5 left-5 text-white pointer-events-none ${reel.badge ? "right-18" : "right-5"}`}>
                        <span className="text-[10px] font-semibold tracking-wide text-[#12b7d4] bg-black/60 px-2 py-0.5 rounded-md mb-1.5 inline-block">
                          {reel.tag}
                        </span>
                        <h4 className="font-bold text-lg sm:text-xl text-white leading-tight font-['Outfit'] drop-shadow-md">
                          {reel.title}
                        </h4>
                      </div>

                    </motion.div>

                    {/* Caption Under Card */}
                    <span className="text-xs font-semibold tracking-widest text-[#777777] font-['Outfit'] mt-2.5 sm:mt-3">
                      {reel.subTag}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Video Carousel Controls (Bottom Pagination Dots & Quick Buttons) */}
            <div className="flex flex-col items-center justify-center gap-2.5 mt-6 sm:mt-8">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={handlePrevReel}
                  className="w-9 h-9 rounded-full border border-black bg-white hover:bg-black hover:text-white flex items-center justify-center transition-all cursor-pointer active:scale-95 shadow-xs"
                  aria-label="Previous reel"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                {/* Dot Indicators */}
                <div className="flex items-center gap-2">
                  {clientReels.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveReelIndex(idx)}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${activeReelIndex === idx
                        ? "w-8 bg-[#12b7d4]"
                        : "w-2.5 bg-[#d1d5db] hover:bg-neutral-400"
                        }`}
                      aria-label={`Go to reel ${idx + 1}`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNextReel}
                  className="w-9 h-9 rounded-full border border-black bg-white hover:bg-black hover:text-white flex items-center justify-center transition-all cursor-pointer active:scale-95 shadow-xs"
                  aria-label="Next reel"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold tracking-wider text-[#888888]">
                  Reel 0{activeReelIndex + 1} / 0{clientReels.length}
                </span>
                <span className="text-xs text-[#bbbbbb]">•</span>
                <span className="text-[11px] font-semibold text-[#12b7d4]">
                  Swipe or use buttons to explore all videos
                </span>
              </div>
            </div>
          </div>

        </div>
      </ScrollSection>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 4: RESULTS SPEAK LOUDER (Left-Aligned + Editorial SVG Stickers)
      ───────────────────────────────────────────────────────────────── */}
      <ScrollSection className="bg-white py-12 sm:py-16 lg:min-h-[calc(100vh-88px)] lg:flex lg:flex-col lg:justify-center border-b border-[#eaeaea] relative overflow-hidden">

        {/* Ambient Blur Color Effect (GPU Accelerated) */}
        <div className="ambient-glow absolute top-1/2 left-0 -translate-y-1/2 w-[550px] h-[340px] bg-gradient-to-r from-[#12b7d4]/15 via-[#38bdf8]/10 to-transparent rounded-full blur-[60px] pointer-events-none" />

        <div className="rush-container relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left Column: Left-Aligned Headline, Copy & CTA */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.02 }}
                transition={{ duration: 0.4, ease: rushEase }}
                className="tag-bubble-cyan mb-4 inline-block"
              >
                Proven Track Record
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.02 }}
                transition={{ duration: 0.45, ease: rushEase }}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.2rem] font-bold tracking-tight text-[#000000] leading-[0.98] font-['Outfit'] mb-6"
              >
                Results<br />
                Speak<br />
                <span className="text-[#12b7d4]">Louder</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.02 }}
                transition={{ duration: 0.45, ease: rushEase }}
                className="font-['Manrope'] font-medium text-base sm:text-lg md:text-xl text-[#555555] mb-8 max-w-lg"
              >
                Real bottom-line growth, viral traction & market dominance.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.02 }}
                transition={{ duration: 0.4, ease: rushEase }}
                className="flex flex-wrap items-center justify-start gap-4"
              >
                <a
                  href={getUrlForPage("works")}
                  onClick={(e) => handleSpaClick(e, "works", setPage)}
                  className="btn-rush-black text-xs sm:text-sm font-['Outfit'] font-semibold px-9 py-4 cursor-pointer hover:bg-[#12b7d4] hover:text-white transition-all shadow-md hover:scale-105 active:scale-95 flex items-center gap-2"
                >
                  <span>View In Case Studies</span>
                  <span className="text-[#12b7d4] group-hover:text-white">→</span>
                </a>
              </motion.div>
            </div>

            {/* Right Column: Editorial SVG Stickers */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, ease: rushEase }}
              className="hidden lg:flex lg:col-span-6 items-center justify-center lg:justify-end"
            >
              <ResultsSvgStickers />
            </motion.div>

          </div>
        </div>
      </ScrollSection>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 5: TRUSTED BY VISIONARIES (The Rush Republic Split 3x3 Auto-Changing Grid)
      ───────────────────────────────────────────────────────────────── */}
      <ScrollSection fullScreen className="bg-white py-10 lg:py-14 border-b border-[#eaeaea] relative overflow-hidden">

        {/* Ambient Blur Color Effect (GPU Accelerated) */}
        <div className="ambient-glow absolute right-0 top-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-[#12b7d4]/10 rounded-full blur-[60px] pointer-events-none" />

        <div className="rush-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left Column: Stacked Massive Headline */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.02 }}
              transition={{ duration: 0.45, ease: rushEase }}
              className="lg:col-span-5 flex flex-col justify-center"
            >
              <span className="tag-bubble-cyan mb-4 inline-block w-fit">
                Client Partners
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.2rem] font-bold tracking-tight text-[#000000] leading-[0.98] font-['Outfit'] mb-4">
                Trusted by<br />
                Top <span className="text-[#12b7d4]">Brands</span>
              </h2>
              <p className="text-base text-[#555555] font-medium leading-relaxed max-w-md mb-6">
                Powering market leaders and fast-growing businesses across South India.
              </p>
              <div>
                <a
                  href={getUrlForPage("clients")}
                  onClick={(e) => handleSpaClick(e, "clients", setPage)}
                  className="text-xs sm:text-sm font-semibold font-['Outfit'] text-black hover:text-[#12b7d4] transition-colors inline-flex items-center gap-2 group cursor-pointer"
                >
                  <span>Explore All Clients</span>
                  <span className="group-hover:translate-x-1 transition-transform text-[#12b7d4]">→</span>
                </a>
              </div>
            </motion.div>

            {/* Right Column: 3-Column Continuous Upward Streaming Logo Wall */}
            <div className="lg:col-span-7 relative h-[340px] sm:h-[400px] lg:h-[460px] xl:h-[490px] overflow-hidden rounded-3xl logo-wall-container select-none">

              {/* Top and Bottom Gradient Fades for Infinite Glass Mask Look */}
              <div className="pointer-events-none absolute top-0 inset-x-0 h-16 sm:h-20 bg-gradient-to-b from-white via-white/80 to-transparent z-20" />
              <div className="pointer-events-none absolute bottom-0 inset-x-0 h-16 sm:h-20 bg-gradient-to-t from-white via-white/80 to-transparent z-20" />

              {/* 3 Columns Streaming Upwards Continuously */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:gap-5 h-full">
                {logoColumns.map((colLogos, colIdx) => {
                  const animClass =
                    colIdx === 0
                      ? "animate-scroll-up-1"
                      : colIdx === 1
                        ? "animate-scroll-up-2"
                        : "animate-scroll-up-3";

                  // Duplicate logos for seamless infinite -50% translation loop
                  const stream = [...colLogos, ...colLogos];

                  return (
                    <div key={colIdx} className="overflow-hidden h-full">
                      <div className={`${animClass} gap-3 sm:gap-4 lg:gap-5`}>
                        {stream.map((logoSrc, logoIdx) => (
                          <div
                            key={logoIdx}
                            className="h-28 sm:h-36 lg:h-40 rounded-2xl sm:rounded-3xl border border-[#eaeaea] bg-white overflow-hidden p-3 sm:p-5 flex items-center justify-center shrink-0 shadow-xs hover:border-[#12b7d4] hover:shadow-md transition-all group/card cursor-pointer"
                          >
                            <img
                              src={logoSrc}
                              alt="Client brand featured by Rise With Media"
                              loading="lazy"
                              className="max-h-12 sm:max-h-16 lg:max-h-20 w-auto max-w-[85%] object-contain group-hover/card:scale-108 transition-transform duration-200"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </ScrollSection>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 6: OUR SATISFIED CLIENTS (The Rush Republic Dark Section)
      ───────────────────────────────────────────────────────────────── */}
      {/* ─────────────────────────────────────────────────────────────────
          SECTION 7: TESTIMONIALS (Staggered Architectural Grid)
      ───────────────────────────────────────────────────────────────── */}
      <section className="flex w-full items-center justify-center bg-[var(--background)] px-6 py-16 sm:py-24 md:pb-32 text-[var(--foreground)] overflow-hidden border-b border-[var(--border)]">
        <div className="w-full">
          <div className="mx-auto mb-10 md:mb-20 max-w-xl text-left md:text-center">
            <p className="font-medium text-[var(--muted-foreground)] text-xs sm:text-sm uppercase tracking-widest font-['Outfit']">
              Testimonials
            </p>
            <h2 className="mt-3 text-balance font-bold text-3xl tracking-tight sm:text-4xl font-['Outfit'] text-[#0a0a0a]">
              Loved by <span className="text-[#12b7d4]">growing brands</span>
            </h2>
            <p className="mt-3 sm:mt-4 text-[var(--muted-foreground)] text-sm sm:text-base font-['Manrope']">
              Don&apos;t take our word for it — here&apos;s what our clients have to say.
            </p>
          </div>
          <TestimonialsSection items={testimonials} />
        </div>
      </section>


      {/* ─────────────────────────────────────────────────────────────────
          SECTION 8: INTERACTIVE CTA (CONNECT WITH US → CONTACT PAGE)
      ───────────────────────────────────────────────────────────────── */}
      <section id="CTA" className="bg-[#000000] text-white py-16 sm:py-24 relative overflow-hidden">

        {/* Ambient Blur Color Effect (GPU-Accelerated) */}
        <div className="ambient-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[340px] bg-gradient-to-r from-[#12b7d4]/20 via-[#38bdf8]/12 to-transparent rounded-full blur-[70px] pointer-events-none" />

        <div className="rush-container relative z-10">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
            <RevenueMotive variant="dark" className="mb-5" />

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 font-['Outfit']">
              Let’s Build Something <span className="text-[#12b7d4]">Great</span>
            </h2>

            <p className="font-['Manrope'] font-medium text-base sm:text-lg text-neutral-300 max-w-xl mb-9 leading-relaxed">
              Ready to turn attention into measurable revenue? Tell us about your brand and let’s make big things happen.
            </p>

            {/* Aesthetic Interactive Connect With Us Button */}
            <motion.a
              href={getUrlForPage("contact")}
              onClick={(e) => handleSpaClick(e, "contact", setPage)}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center gap-3.5 rounded-full bg-[#12b7d4] px-8 sm:px-10 py-4 text-sm sm:text-base font-semibold font-['Outfit'] text-white shadow-[0_12px_35px_rgba(18,183,212,0.4)] hover:bg-white hover:text-[#0a0a0a] hover:shadow-[0_16px_45px_rgba(255,255,255,0.22)] transition-all duration-300 cursor-pointer"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white group-hover:bg-[#12b7d4] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white group-hover:bg-[#12b7d4]" />
              </span>
              <span>Connect With Us</span>
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/20 group-hover:bg-[#12b7d4] group-hover:text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Video Modal Lightbox */}
      <AnimatePresence>
        {activeVideoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setActiveVideoModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-4xl w-full bg-black rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveVideoModal(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white text-black font-bold flex items-center justify-center cursor-pointer hover:bg-[#12b7d4] hover:text-white transition-colors shadow-lg"
              >
                ✕
              </button>
              <video
                src={activeVideoModal}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="w-full h-full max-h-[80vh] object-contain gpu-smooth"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}


