import { useState } from "react";
import RevenueMotive from "../components/RevenueMotive";
import { getUrlForPage, handleSpaClick } from "../routes";

export const growthFunnelStages = [
  {
    step: "01",
    title: "Growth Strategy",
    description: "Brand positioning and marketing strategy.",
    icon: "🧭",
    widthClass: "w-full",
    gradient: "from-[#12b7d4] via-[#0ea5c0] to-[#087f94]",
    rimColor: "bg-[#67e8f9]/40",
    accentText: "text-[#087f94]",
    tag: "Foundation & Positioning",
  },
  {
    step: "02",
    title: "Content & Media",
    description: "Reels, videos, creative and social media.",
    icon: "🎬",
    widthClass: "w-[94%] sm:w-[92%]",
    gradient: "from-[#38bdf8] via-[#0284c7] to-[#0369a1]",
    rimColor: "bg-[#bae6fd]/35",
    accentText: "text-[#0284c7]",
    tag: "Attention & Storytelling",
  },
  {
    step: "03",
    title: "Performance Marketing",
    description: "Paid ads and customer acquisition.",
    icon: "🚀",
    widthClass: "w-[88%] sm:w-[84%]",
    gradient: "from-[#e2b857] via-[#c79835] to-[#a17822]",
    rimColor: "bg-[#fde68a]/40",
    accentText: "text-[#9a711c]",
    tag: "Paid Acquisition & ROAS",
  },
  {
    step: "04",
    title: "Sales Funnels",
    description: "Landing pages, lead funnels and conversion optimisation.",
    icon: "🎯",
    widthClass: "w-[82%] sm:w-[76%]",
    gradient: "from-[#64748b] via-[#475569] to-[#334155]",
    rimColor: "bg-[#cbd5e1]/35",
    accentText: "text-[#334155]",
    tag: "Conversion Architecture",
  },
  {
    step: "05",
    title: "Marketing Automation",
    description: "WhatsApp automation, CRM and lead management.",
    icon: "⚙️",
    widthClass: "w-[76%] sm:w-[68%]",
    gradient: "from-[#0f766e] via-[#115e59] to-[#134e4a]",
    rimColor: "bg-[#5eead4]/30",
    accentText: "text-[#0f766e]",
    tag: "Retention & Nurturing",
  },
  {
    step: "06",
    title: "Digital Infrastructure",
    description: "Websites, e-commerce and custom software.",
    icon: "💻",
    widthClass: "w-[70%] sm:w-[60%]",
    gradient: "from-[#1e293b] via-[#0f172a] to-[#020617]",
    rimColor: "bg-[#94a3b8]/25",
    accentText: "text-[#0f172a]",
    tag: "Scalable Core System",
  },
];

export default function DigitalMarketingFunnel({ setPage }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = growthFunnelStages[activeIndex] || growthFunnelStages[0];

  return (
    <main className="bg-[#f5f7f8] pt-20 sm:pt-[88px] min-h-screen lg:h-screen flex items-center relative overflow-hidden">
      <div className="rush-container w-full py-5 sm:py-6 lg:py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center max-w-6xl mx-auto">

          {/* LEFT COLUMN: Editorial Headline + Active Funnel Stage Details Only (No 1-6 List) */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.1rem] font-bold tracking-tight text-[#0a2533] font-['Outfit'] leading-[1.06] mb-3">
              “Meet Your <span className="text-[#12b7d4]">Growth Engine”</span>
            </h1>

            <div className="w-10 h-1 bg-[#12b7d4] rounded-full mb-3" />

            <p className="text-sm sm:text-base text-neutral-600 font-medium leading-relaxed mb-5 max-w-md">
              Turning prospects into paying customers through a connected 6-stage digital marketing architecture.
            </p>

            {/* Focused Active Stage Callout (Desktop only) */}
            <div className="hidden lg:block bg-white rounded-2xl border border-[#12b7d4]/40 p-4 sm:p-5 shadow-[0_10px_30px_rgba(18,183,212,0.08)] mb-5">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className={`text-[11px] font-semibold tracking-wide ${activeStage.accentText}`}>
                  Stage {activeStage.step} · {activeStage.tag}
                </span>
                <span className="text-[10px] font-semibold text-neutral-400">
                  {activeIndex + 1} / 6
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0a0a0a] font-['Outfit'] mb-1 flex items-center gap-2">
                <span>{activeStage.icon}</span>
                <span>{activeStage.title}</span>
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {activeStage.description}
              </p>
            </div>

            {/* Agency Motive Highlight before Action CTAs */}
            <div className="mb-4">
              <RevenueMotive variant="inline" />
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={getUrlForPage("contact")}
                onClick={(e) => handleSpaClick(e, "contact", setPage)}
                className="btn-rush-cyan text-xs sm:text-sm tracking-normal px-7 py-3.5 font-semibold font-['Outfit'] shadow-sm"
              >
                Build This Funnel With Us →
              </a>
              <a
                href={getUrlForPage("works")}
                onClick={(e) => handleSpaClick(e, "works", setPage)}
                className="px-5 py-3 rounded-full border border-neutral-300 bg-white hover:border-black text-xs sm:text-sm font-semibold text-neutral-700 hover:text-black transition-colors font-['Outfit']"
              >
                View Results
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Pure Interactive 6-Stage Tapered Funnel Shape */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center py-2 sm:py-4">
            <span className="hidden lg:block text-[11px] font-semibold tracking-wider text-neutral-400 mb-3 text-center">
              Click or Hover Any Funnel Stage
            </span>

            <div className="w-full flex flex-col items-center gap-2">
              {growthFunnelStages.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`${stage.widthClass} group relative cursor-pointer transition-all duration-200 focus:outline-none ${
                      isActive ? "scale-[1.02] z-10" : "opacity-92 hover:opacity-100 hover:scale-[1.01]"
                    }`}
                  >
                    <div
                      className={`relative bg-gradient-to-b ${stage.gradient} text-white rounded-b-[20px] rounded-t-[8px] px-4 sm:px-6 py-2 sm:py-2.5 shadow-sm border-t border-white/40 transition-shadow ${
                        isActive
                          ? "ring-2 ring-[#12b7d4] ring-offset-2 shadow-[0_10px_24px_rgba(18,183,212,0.25)]"
                          : ""
                      }`}
                      style={{
                        clipPath: "polygon(0% 0%, 100% 0%, 96% 100%, 4% 100%)",
                      }}
                    >
                      {/* Top Rim Shine */}
                      <div className={`absolute top-0 inset-x-0 h-1 ${stage.rimColor}`} />

                      <div className="flex flex-col items-center justify-center text-center relative z-10">
                        <div className="flex items-center justify-center gap-2">
                          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-[11px] sm:text-xs shrink-0">
                            {stage.icon}
                          </span>
                          <span className="text-xs sm:text-[13px] font-semibold tracking-tight font-['Outfit'] leading-tight">
                            {stage.step}. {stage.title}
                          </span>
                        </div>
                        <span className="text-[10px] sm:text-[11px] text-white/85 font-normal leading-snug mt-0.5 max-w-[92%]">
                          {stage.description}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
