import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ScrollSection, { ScrollText, rushEase } from "../components/ScrollSection";
import RevenueMotive from "../components/RevenueMotive";
import { logoColumns } from "../data/clientLogos";

const stats = [
  { num: "30+", label: "Projects Completed" },
  { num: "20+", label: "Brands Scaled" },
  { num: "1.4M+", label: "Audience Reach" },
  { num: "5.3×", label: "Average ROAS" },
];

const clientReviews = [
  {
    name: "Saranya",
    initial: "S",
    company: "saranyaelitebridalstudio",
    role: "Founder",
    quote: "High-intent leads surged within weeks. WhatsApp automation saved hours.",
    bg: "from-[#12b7d4] to-[#0ea5c0]",
  },
  {
    name: "Prem Charlesr",
    initial: "P",
    company: "Allinov",
    role: "Founder",
    quote: "A completely different caliber of speed, creative quality, and execution.",
    bg: "from-[#12b7d4] to-[#38bdf8]",
  },
];

export default function Clients({ setPage }) {

  return (
    <main className="bg-white pt-20 sm:pt-[88px]">

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 1: HEADER & KEY STATS (Full Screen Hero)
      ───────────────────────────────────────────────────────────────── */}
      <ScrollSection fullScreen className="bg-white py-8 sm:py-12 border-b border-[#eaeaea] relative overflow-hidden">
        {/* Ambient Blur Color Effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[700px] h-[300px] bg-[#12b7d4]/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="rush-container text-left md:text-center relative z-10 w-full">
          <ScrollText as="span" direction="up" delay={0} className="tag-bubble-cyan mb-2.5 inline-block">
            Network & Partners
          </ScrollText>
          <ScrollText as="h1" direction="up" delay={0.08} className="text-[1.75rem] sm:text-4xl md:text-5xl lg:text-[3.2rem] font-bold tracking-tight text-[#000000] font-['Outfit'] leading-[1.1] md:leading-[1.08] mb-2.5">
            Our Clients &<br />
            Brand <span className="text-[#12b7d4]">Partners</span>
          </ScrollText>
          <ScrollText as="p" direction="up" delay={0.16} className="font-['Manrope'] font-medium text-sm sm:text-lg md:text-xl text-[#555555] mb-4 sm:mb-5">
            Powering South India's high-growth brands.
          </ScrollText>
          <div className="mb-6 sm:mb-8 flex justify-start md:justify-center">
            <RevenueMotive variant="inline" />
          </div>

          {/* Key Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
            {stats.map((st, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: rushEase }}
                className="text-center p-4 sm:p-6 rounded-2xl border border-[#eaeaea] bg-white hover:border-[#12b7d4] transition-colors shadow-xs"
              >
                <div className="text-2xl sm:text-4xl lg:text-5xl font-black text-black font-['Outfit'] mb-1 sm:mb-2">
                  {st.num}
                </div>
                <div className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#777777]">
                  {st.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </ScrollSection>


      {/* ─────────────────────────────────────────────────────────────────
          CLIENT PORTFOLIO (Home Screen 3x3 Auto-Changing Animated Grid)
      ───────────────────────────────────────────────────────────────── */}
      <ScrollSection fullScreen className="bg-white py-8 sm:py-12 border-b border-[#eaeaea] relative overflow-hidden">
        {/* Ambient Blur Color Effect */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-[#12b7d4]/10 rounded-full blur-[110px] pointer-events-none" />

        <div className="rush-container relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left Column: Stacked Massive Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.7, ease: rushEase }}
              className="lg:col-span-5 flex flex-col justify-center"
            >
              <span className="tag-bubble-cyan mb-4 inline-block w-fit self-start">
                Client Brands
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.2rem] font-bold tracking-tight text-[#000000] leading-[0.98] font-['Outfit'] mb-4">
                Trusted by<br />
                Top <span className="text-[#12b7d4]">Brands</span>
              </h2>
              <p className="text-base text-[#555555] font-medium leading-relaxed max-w-md">
                Built on accountability, retention, and real revenue growth.
              </p>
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
          CLIENT REVIEWS (The Rush Republic Card Layout)
      ───────────────────────────────────────────────────────────────── */}
      <ScrollSection className="bg-white py-12 sm:py-16 border-b border-[#eaeaea] relative overflow-hidden">
        {/* Ambient Blur Color Effect */}
        <div className="absolute top-10 left-10 w-[400px] h-[400px] bg-[#12b7d4]/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="rush-container relative z-10 w-full">
          
          <div className="max-w-3xl mb-6 sm:mb-8">
            <ScrollText as="span" direction="up" delay={0} className="tag-bubble-cyan mb-3 inline-block">
              Direct Feedback
            </ScrollText>
            <ScrollText as="h2" direction="up" delay={0.1} className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-black font-['Outfit']">
              What Founders <span className="text-[#12b7d4]">Say</span>
            </ScrollText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl gap-6">
            {clientReviews.map((rev, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl border border-[#eaeaea] p-8 flex flex-col justify-between hover:border-[#12b7d4] transition-all bg-white"
              >
                <div>
                  {/* 5 Stars Rating */}
                  <div className="flex items-center gap-1 mb-5 text-[#12b7d4] text-sm">
                    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                  </div>

                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${rev.bg} flex items-center justify-center text-white text-xl font-black font-['Outfit'] shadow-sm flex-shrink-0`}>
                      {rev.initial}
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-black font-['Outfit']">
                        {rev.name}
                      </h4>
                      <p className="text-xs text-[#777777]">
                        {rev.role}, {rev.company}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-[#444444] leading-relaxed">
                    "{rev.quote}"
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-[#f0f0f0] flex items-center justify-between text-xs font-bold text-[#888888]">
                  <span>Verified Client Partner</span>
                  <span className="text-[#12b7d4]">★★★★★</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <ScrollText as="div" direction="up" delay={0.1} className="mt-8 sm:mt-10 text-center flex flex-col items-center gap-4">
            <RevenueMotive variant="inline" />
            <button
              onClick={() => setPage("contact")}
              className="btn-rush-cyan text-xs sm:text-sm font-['Outfit'] font-semibold px-8 py-3.5 cursor-pointer"
            >
              Partner With Us →
            </button>
          </ScrollText>

        </div>
      </ScrollSection>

    </main>
  );
}
