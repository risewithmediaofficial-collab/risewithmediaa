import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useIsMobile } from "./ScrollSection";
import { ServiceIllustration } from "./ServiceStackIllustrations";

const stackServices = [
  {
    id: 1,
    num: "01",
    title: "Digital Marketing",
    badge: "10x ROI Ads",
    icon: "🚀",
    illustration: "digital-marketing",
    description:
      "Full-funnel brand positioning, high-ROAS Meta advertising, and revenue-first acquisition systems built to turn clicks into customers.",
    ctaLabel: "Explore Growth Funnel →",
    targetPage: "digital-marketing",
    bgClass: "bg-gradient-to-br from-[#0ea5c0] via-[#0d8ca3] to-[#086274]",
    borderClass: "border-[#67e8f9]/35",
    pillClass: "bg-black/25 text-white border-white/25",
  },
  {
    id: 2,
    num: "02",
    title: "Social Media Management",
    badge: "Viral Reach",
    icon: "📱",
    illustration: "social-media",
    description:
      "Strategic multi-platform content calendars, audience retention systems, and daily brand presence across Instagram, YouTube, and LinkedIn.",
    ctaLabel: "Explore Social Suite →",
    targetPage: "service-content-social",
    bgClass: "bg-gradient-to-br from-[#e23b2a] via-[#cb2d1e] to-[#9b1c11]",
    borderClass: "border-white/25",
    pillClass: "bg-black/25 text-white border-white/25",
  },
  {
    id: 3,
    num: "03",
    title: "Content Production & Reels",
    badge: "4K Viral Reels",
    icon: "🎬",
    illustration: "content-reels",
    description:
      "Scroll-stopping vertical videos, studio shoots, crisp pacing, sound design, and storytelling engineered for algorithmic growth.",
    ctaLabel: "Watch Client Reels →",
    targetPage: "works",
    bgClass: "bg-gradient-to-br from-[#ed9a35] via-[#d9811d] to-[#b2620c]",
    borderClass: "border-white/25",
    pillClass: "bg-black/25 text-white border-white/25",
  },
  {
    id: 4,
    num: "04",
    title: "Web Design & Development",
    badge: "High-Speed Funnels",
    icon: "💻",
    illustration: "web-design",
    description:
      "High-converting business websites, fast e-commerce storefronts, and SEO-ready sales funnels crafted with modern React architecture.",
    ctaLabel: "Explore Web Builds →",
    targetPage: "service-websites-funnels",
    bgClass: "bg-gradient-to-br from-[#2563eb] via-[#1d4ed8] to-[#172554]",
    borderClass: "border-white/25",
    pillClass: "bg-black/25 text-white border-white/25",
  },
  {
    id: 5,
    num: "05",
    title: "SaaS & Business Automation",
    badge: "Smart Automation",
    icon: "⚙️",
    illustration: "saas-automation",
    description:
      "Custom CRM platforms, automated WhatsApp Cloud API lead routing, and cloud SaaS infrastructure designed to scale operations.",
    ctaLabel: "Explore SaaS Platforms →",
    targetPage: "softwares",
    bgClass: "bg-gradient-to-br from-[#0f766e] via-[#115e59] to-[#0a3633]",
    borderClass: "border-[#5eead4]/30",
    pillClass: "bg-black/25 text-white border-white/25",
  },
];

function StackingServiceCard({
  item,
  index,
  total,
  progress,
  targetScale,
  isMobile,
  onSelect,
}) {
  const startRange = index / total;
  const scale = useTransform(progress, [startRange, 1], [1, targetScale]);

  const stickyTop = isMobile ? 86 + index * 12 : 96 + index * 18;

  return (
    <div
      data-stack-card-index={index}
      className="sticky w-full"
      style={{
        top: `${stickyTop}px`,
        zIndex: index + 1,
        marginBottom: index < total - 1 ? (isMobile ? "24px" : "36px") : "0px",
      }}
    >
      <motion.div
        onClick={() => onSelect(item)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(item);
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`${item.title} - ${item.ctaLabel}`}
        style={{
          scale,
          transformOrigin: "top center",
          willChange: "transform",
        }}
        className={`relative w-full rounded-xl sm:rounded-2xl border ${item.borderClass} ${item.bgClass} text-white shadow-[0_24px_60px_rgba(0,0,0,0.55)] overflow-hidden cursor-pointer group select-none min-h-[360px] sm:min-h-[430px] lg:min-h-[460px] flex flex-col justify-between p-5 sm:p-8 lg:p-10`}
      >
        {/* Top Row: Step Number + Sticker Pill + CTA */}
        <div className="relative z-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="text-xs sm:text-sm font-bold font-['Outfit'] px-2.5 py-1 rounded-full bg-black/25 border border-white/20">
              {item.num}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold font-['Manrope'] border ${item.pillClass}`}
            >
              <span>{item.icon}</span>
              <span>{item.badge}</span>
            </span>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold font-['Outfit'] bg-white text-black px-4 py-1.5 rounded-full shadow-sm group-hover:bg-black group-hover:text-white transition-colors">
            {item.ctaLabel}
          </span>
        </div>

        {/* Center Editorial SVG Illustration Stage (Zero Raster Images) */}
        <div className="relative my-3 sm:my-4 flex-1 flex items-center justify-center pointer-events-none transition-transform duration-300 group-hover:scale-[1.03]">
          <ServiceIllustration type={item.illustration} />
        </div>

        {/* Bottom Row: Editorial Outfit Title + Manrope Description + Mobile CTA */}
        <div className="relative z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-3 border-t border-white/20">
          <div className="max-w-xl">
            <h3 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white font-['Outfit'] leading-[1.08] mb-1.5">
              {item.title}
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-white/90 font-['Manrope'] font-medium leading-relaxed">
              {item.description}
            </p>
          </div>

          <span className="sm:hidden inline-flex items-center self-start gap-1.5 text-xs font-semibold font-['Outfit'] bg-white text-black px-4 py-2 rounded-full shadow-sm">
            {item.ctaLabel}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default function ServiceStackSection({ setPage }) {
  const containerRef = useRef(null);
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const handleSelect = (item) => {
    if (setPage && item.targetPage) {
      setPage(item.targetPage);
    }
  };

  return (
    <section
      className="bg-[#000000] text-white py-14 sm:py-20 md:py-24 relative border-b border-neutral-900"
      style={{
        overflowX: "clip",
        backgroundImage:
          "radial-gradient(circle at 15% 15%, rgba(18, 183, 212, 0.14), transparent 45%), radial-gradient(circle at 85% 80%, rgba(2, 132, 199, 0.12), transparent 45%)",
      }}
    >
      <div className="rush-container relative z-10 w-full">
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span className="tag-bubble-cyan mb-3 inline-block">
            What We Cover
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white font-['Outfit'] leading-[1.08] mb-3">
            Full-Stack Growth <span className="text-[#12b7d4]">Capabilities</span>
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 font-['Manrope'] font-medium">
            Scroll through our core revenue pillars — click any card to explore details.
          </p>
        </div>
      </div>

      {/* Sticky Stacking Cards Container (Wider across Mobile & Desktop) */}
      <div
        ref={containerRef}
        className="relative z-10 w-full max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 pb-8 sm:pb-14"
      >
        {stackServices.map((item, idx) => {
          const targetScale = 1 - (stackServices.length - 1 - idx) * 0.032;
          return (
            <StackingServiceCard
              key={item.id}
              item={item}
              index={idx}
              total={stackServices.length}
              progress={scrollYProgress}
              targetScale={targetScale}
              isMobile={isMobile}
              onSelect={handleSelect}
            />
          );
        })}
      </div>

      <div className="rush-container relative z-10 w-full">
        {/* Bottom Micro CTA */}
        <div className="text-center mt-8 sm:mt-12">
          <button
            type="button"
            onClick={() => setPage && setPage("contact")}
            className="btn-rush-cyan text-xs sm:text-sm px-8 py-3.5 cursor-pointer shadow-lg hover:scale-105 active:scale-95 font-semibold font-['Outfit']"
          >
            Start A Project With Us →
          </button>
        </div>
      </div>
    </section>
  );
}
