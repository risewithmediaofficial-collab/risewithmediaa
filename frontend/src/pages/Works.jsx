import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollSection, { ScrollText, rushEase } from "../components/ScrollSection";
import ViewportVideo from "../components/ViewportVideo";
import RevenueMotive from "../components/RevenueMotive";

// Video Assets
import reel1 from "../assets/clientvideos/Saran TIles 06.mp4";
import reel2 from "../assets/clientvideos/WhatsApp Video 2026-10-26 at 1.56.35 PM.mp4";
import reel3 from "../assets/clientvideos/WhatsApp Video 2026-10-26 at 2.01.33 PM.mp4";
import reel4 from "../assets/clientvideos/WhatsApp Video 2026-10-26 at 2.02.32 PM.mp4";
import reel5 from "../assets/clientvideos/WhatsApp Video 2026-10-26 at 2.20.36 PM.mp4";

// Campaign Creatives
import campaign1 from "../assets/clientcampaign/1.png";
import campaign2 from "../assets/clientcampaign/2.png";
import campaign3 from "../assets/clientcampaign/3.png";

const clientWebsites = [
  {
    id: "arunamcatering",
    name: "Arunam Catering",
    url: "https://arunamcatering.com",
    domain: "arunamcatering.com",
    category: "Catering & Event Dining",
    tag: "Hospitality & Food",
    description: "Premium wedding and event catering platform with interactive menu previews and fast booking inquiry funnels.",
    image: "/clinet websites images/Arunam.png",
  },
  {
    id: "atrosindia",
    name: "Atros India",
    url: "https://atrosindia.com",
    domain: "atrosindia.com",
    category: "Water Purification Systems",
    tag: "B2B & Industrial",
    description: "High-precision commercial and industrial water purification engineering portal built for domestic and export inquiries.",
    image: "/clinet websites images/atros.png",
  },
  {
    id: "chocodor",
    name: "Choco D'or",
    url: "https://chocodor.in",
    domain: "chocodor.in",
    category: "Cafe, Confectionery & Loyalty",
    tag: "Food & Rewards",
    description: "Signature chocolate, waffles, brownies, and loyalty rewards ordering storefront crafted for instant online orders.",
    image: "/clinet websites images/chocodor.png",
  },
  {
    id: "futurekidsambur",
    name: "Future Kids Ambur",
    url: "https://futurekidsambur.com",
    domain: "futurekidsambur.com",
    category: "Kindergarten & Play School",
    tag: "Early Education",
    description: "Warm, engaging early-learning kindergarten portal featuring digital admissions and parent highlights.",
    image: "/clinet websites images/future kids.png",
  },
  {
    id: "futureschoolambur",
    name: "Future School Ambur",
    url: "https://futureschoolambur.com",
    domain: "futureschoolambur.com",
    category: "CBSE Senior Secondary School",
    tag: "Education Campus",
    description: "Complete CBSE senior secondary institution portal featuring online admissions, curriculum, mandatory disclosure, and events.",
    image: "/clinet websites images/Future school.png",
  },
  {
    id: "gyestraders",
    name: "GYES Traders",
    url: "https://gyestraders.com",
    domain: "gyestraders.com",
    category: "Organic Oils & Natural Store",
    tag: "Organic E-Commerce",
    description: "D2C organic cold-pressed oils, bilona ghee, and natural grocery storefront with direct WhatsApp order routing.",
    image: "/clinet websites images/gyes traders.png",
  },
  {
    id: "hsiehhsuindia",
    name: "Hsieh Hsu India",
    url: "https://hsiehhsuindia.com",
    domain: "hsiehhsuindia.com",
    category: "Industrial Machinery",
    tag: "Manufacturing Leader",
    description: "World-class industrial web experience for a global corrugation machinery manufacturer, delivering +240% qualified inquiries.",
    image: "/clinet websites images/hseishsu.png",
  },
  {
    id: "killisbird",
    name: "Killis Bird",
    url: "https://killisbird.com",
    domain: "killisbird.com",
    category: "Engineering & Innovation",
    tag: "Industrial B2B",
    description: "Precision-engineered industrial manufacturing web platform built to showcase innovations and capture B2B quote requests.",
    image: "/clinet websites images/killis birds.png",
  },
  {
    id: "myhosurproperty",
    name: "My Hosur Property",
    url: "https://myhosurproperty.com",
    domain: "myhosurproperty.com",
    category: "Hyperlocal Property Search",
    tag: "Real Estate Portal",
    description: "Fast, search-driven real estate platform for residential plots, villas, and commercial property listings in Hosur.",
    image: "/clinet websites images/my hosur property.png",
  },
  {
    id: "richifoodproducts",
    name: "Richi Food Products",
    url: "https://richifoodproducts.com",
    domain: "richifoodproducts.com",
    category: "FMCG & Beverages",
    tag: "Food & Retail Brand",
    description: "Vibrant packaged beverage & CILO Juice brand platform highlighting product lines and direct dealership inquiries.",
    image: "/clinet websites images/Richi.png",
  },
  {
    id: "royalsignsnetwork",
    name: "Royal Signs Network",
    url: "https://royalsignsnetwork.com",
    domain: "royalsignsnetwork.com",
    category: "Architectural Signage",
    tag: "Outdoor Branding",
    description: "Architectural signage and commercial branding showcase featuring 4,317+ installed signages and custom studio visuals.",
    image: "/clinet websites images/royal signs.png",
  },
  {
    id: "sanjaysaiassociates",
    name: "Sanjay Sai Associates",
    url: "https://sanjaysaiassociates.com",
    domain: "sanjaysaiassociates.com",
    category: "Global Manpower Consultancy",
    tag: "Enterprise Staffing",
    description: "Government-licensed overseas manpower consultancy platform connecting skilled professionals with global opportunities.",
    image: "/clinet websites images/sky demac.png",
  },
  {
    id: "skydemac",
    name: "Sky Demac",
    url: "https://skydemac.com",
    domain: "skydemac.com",
    category: "Automotive Detailing & Care",
    tag: "Automotive Studio",
    description: "Modern automotive detailing & 9H ceramic coating studio web portal engineered for interactive showcasing and service bookings.",
    image: "/clinet websites images/skey demac.png",
  },
  {
    id: "thenisaisweets",
    name: "Thenisai Sweets",
    url: "https://thenisaisweets.com",
    domain: "thenisaisweets.com",
    category: "Traditional Sweets & Palkova",
    tag: "Sweets & Confectionery",
    description: "Artisanal South Indian pure cow milk palkova, festive gift boxes, and pre-order pickup storefront built for seamless orders.",
    image: "/clinet websites images/thenisai.png",
  },
  {
    id: "valsii",
    name: "Valsii",
    url: "https://valsii.com",
    domain: "valsii.com",
    category: "Bilingual Agro & Lifestyle",
    tag: "E-Commerce & Brand",
    description: "Bilingual Tamil-heritage brand & e-commerce storefront crafted with mobile-first browsing and fast checkout UX.",
    image: "/clinet websites images/valsii.png",
  },
];

const reelVideos = [
  { id: 1, title: "Saran Tiles Film", category: "Retail", src: reel1 },
  { id: 2, title: "Client Campaign Film", category: "Campaign", src: reel2 },
  { id: 3, title: "Social Growth Reel", category: "Social", src: reel3 },
  { id: 4, title: "Performance Creative", category: "Performance", src: reel4 },
  { id: 5, title: "Latest Client Reel", category: "Brand Story", src: reel5 },
];

const campaigns = [
  { id: 1, title: "Festive E-commerce Campaign", brand: "Retail Brand", src: campaign1, metric: "3.4× ROAS" },
  { id: 2, title: "High-Intent Lead Gen Campaign", brand: "Tech Academy", src: campaign2, metric: "₹42 CPL" },
  { id: 3, title: "Brand Launch Creatives", brand: "FMCG Brand", src: campaign3, metric: "4.8× ROAS" },
];

export default function Works({ setPage }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeReel, setActiveReel] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) {
      handleNextSlide();
    } else if (diff < -50) {
      handlePrevSlide();
    }
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % clientWebsites.length);
  };

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + clientWebsites.length) % clientWebsites.length);
  };

  // 3D Card Deck Perspective Style (Identical to Home page Results Speak Louder)
  const get3DCardStyle = (diff) => {
    if (diff === 0) {
      return {
        x: 0,
        rotateY: 0,
        scale: 1,
        opacity: 1,
        zIndex: 30,
        filter: "grayscale(0%)",
        pointerEvents: "auto",
      };
    }

    if (diff === 1) {
      return {
        x: isMobile ? 325 : 465,
        rotateY: isMobile ? -28 : -34,
        scale: isMobile ? 0.88 : 0.9,
        opacity: isMobile ? 0.75 : 0.95,
        zIndex: 20,
        filter: "grayscale(100%)",
        pointerEvents: "auto",
      };
    }

    if (diff === 2) {
      return {
        x: isMobile ? 515 : 790,
        rotateY: isMobile ? -38 : -44,
        scale: isMobile ? 0.78 : 0.8,
        opacity: isMobile ? 0.25 : 0.75,
        zIndex: 10,
        filter: "grayscale(100%)",
        pointerEvents: isMobile ? "none" : "auto",
      };
    }

    if (diff === 3) {
      return {
        x: isMobile ? 660 : 1060,
        rotateY: -54,
        scale: 0.7,
        opacity: isMobile ? 0 : 0.45,
        zIndex: 5,
        filter: "grayscale(100%)",
        pointerEvents: "none",
      };
    }

    if (diff === clientWebsites.length - 1) {
      return {
        x: isMobile ? -260 : -380,
        rotateY: 36,
        scale: 0.85,
        opacity: 0,
        zIndex: 15,
        filter: "grayscale(100%)",
        pointerEvents: "none",
      };
    }

    return {
      x: isMobile ? 700 : 1200,
      rotateY: -60,
      scale: 0.6,
      opacity: 0,
      zIndex: 1,
      filter: "grayscale(100%)",
      pointerEvents: "none",
    };
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentActive = clientWebsites[activeSlide];

  return (
    <main className="bg-white pt-20 sm:pt-[88px]">
      {/* ─────────────────────────────────────────────────────────────────
          PAGE HEADER (Short & Crisp Typography)
      ───────────────────────────────────────────────────────────────── */}
      <ScrollSection fullScreen className="bg-white py-10 sm:py-14 border-b border-[#eaeaea] relative overflow-hidden">
        {/* Ambient Blur Color Effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[700px] h-[300px] bg-[#12b7d4]/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="rush-container text-center max-w-3xl mx-auto relative z-10">
          <ScrollText as="span" direction="up" delay={0} className="tag-bubble-cyan mb-3 inline-block">
            Case Studies
          </ScrollText>
          <ScrollText as="h1" direction="up" delay={0.08} className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#000000] font-['Outfit'] mb-2.5">
            Case Studies & <span className="text-[#12b7d4]">Works</span>
          </ScrollText>
          <ScrollText as="p" direction="up" delay={0.16} className="font-['Manrope'] font-medium text-base sm:text-lg md:text-xl text-[#555555] mb-5">
            Real brands. Measurable growth.
          </ScrollText>

          <div className="mb-5">
            <RevenueMotive variant="inline" />
          </div>

          {/* Quick Navigation Pills Centered */}
          <ScrollText as="div" direction="up" delay={0.24} className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => scrollToSection("client-websites")}
              className="px-5 py-2.5 rounded-full border border-black bg-black text-white text-xs sm:text-sm font-semibold font-['Outfit'] hover:bg-[#12b7d4] hover:border-[#12b7d4] transition-colors cursor-pointer"
            >
              Client Websites
            </button>
            <button
              onClick={() => scrollToSection("reels")}
              className="px-5 py-2.5 rounded-full border border-[#eaeaea] bg-white text-xs sm:text-sm font-semibold font-['Outfit'] text-black hover:bg-[#000000] hover:text-white transition-colors cursor-pointer"
            >
              Reels & Videos
            </button>
            <button
              onClick={() => scrollToSection("campaigns")}
              className="px-5 py-2.5 rounded-full border border-[#eaeaea] bg-white text-xs sm:text-sm font-semibold font-['Outfit'] text-black hover:bg-[#000000] hover:text-white transition-colors cursor-pointer"
            >
              Ad Campaigns
            </button>
            <button
              onClick={() => setPage("softwares")}
              className="px-5 py-2.5 rounded-full border border-[#12b7d4]/40 bg-[#e6f9fc] text-[#087f94] text-xs sm:text-sm font-semibold font-['Outfit'] hover:bg-[#12b7d4] hover:text-white transition-colors cursor-pointer"
            >
              SaaS Softwares →
            </button>
          </ScrollText>
        </div>
      </ScrollSection>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 1: CLIENT WEBSITES (Home Page 3D Card Deck Carousel Style)
      ───────────────────────────────────────────────────────────────── */}
      <ScrollSection fullScreen id="client-websites" className="bg-white py-8 sm:py-12 border-b border-[#eaeaea] relative overflow-hidden">
        {/* Ambient Blur Color Effect */}
        <div className="absolute -top-10 left-10 w-[450px] h-[350px] bg-[#12b7d4]/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 xl:gap-16">

            {/* Left Column: Big Vertically Stacked Title & Tilted Sticker Button */}
            <div className="w-full lg:w-[38%] xl:w-[35%] flex flex-col justify-center select-none flex-shrink-0 mb-6 lg:mb-0">
              <span className="tag-bubble-cyan mb-4 w-fit">
                Client Showcase
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.2rem] font-bold tracking-tight text-[#000000] leading-[0.98] font-['Outfit']">
                Client<br />
                Websites<br />
                <span className="text-[#12b7d4]">Live</span>
              </h2>

              <p className="font-['Manrope'] font-medium text-base sm:text-lg text-[#555555] mt-5 mb-2">
                Crafted for speed, organic search, and high-conversion funnels.
              </p>

              {/* Status and Active Info */}
              <div className="mt-4 flex items-center gap-3">
                <span className="text-xs font-semibold tracking-wide text-[#888888] bg-[#f5f5f5] px-3.5 py-1.5 rounded-full border border-[#eaeaea]">
                  Live Client Deployment
                </span>
                <a
                  href={currentActive.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#12b7d4] hover:underline flex items-center gap-1"
                >
                  <span>{currentActive.domain}</span>
                  <span className="text-sm">↗</span>
                </a>
              </div>

              {/* Prev / Next controls */}
              <div className="flex items-center gap-3 mt-6">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  className="w-11 h-11 rounded-full border border-black bg-white hover:bg-black hover:text-white flex items-center justify-center transition-all cursor-pointer active:scale-95 shadow-sm"
                  aria-label="Previous website"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  className="w-11 h-11 rounded-full border border-black bg-white hover:bg-black hover:text-white flex items-center justify-center transition-all cursor-pointer active:scale-95 shadow-sm"
                  aria-label="Next website"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <span className="text-xs font-medium text-[#888888] ml-1">
                  Swipe or click cards
                </span>
              </div>
            </div>

            {/* Right Column: 3D Perspective Card Deck */}
            <div className="w-full lg:w-[62%] xl:w-[65%] relative h-[450px] sm:h-[490px] lg:h-[520px] flex items-center justify-start overflow-visible [perspective:1400px]">
              <div
                className="relative w-full h-full flex items-center [transform-style:preserve-3d]"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {clientWebsites.map((ws, idx) => {
                  const diff = (idx - activeSlide + clientWebsites.length) % clientWebsites.length;
                  const isCurrent = diff === 0;
                  const cardStyle = get3DCardStyle(diff);

                  return (
                    <motion.div
                      key={ws.id}
                      animate={cardStyle}
                      transition={{
                        type: "spring",
                        stiffness: 280,
                        damping: 28,
                        mass: 0.85,
                      }}
                      style={{
                        transformStyle: "preserve-3d",
                        transformOrigin: "left center",
                      }}
                      onClick={() => {
                        if (!isCurrent) {
                          setActiveSlide(idx);
                        }
                      }}
                      className={`absolute left-0 top-1/2 -translate-y-1/2 w-[290px] sm:w-[355px] lg:w-[400px] xl:w-[425px] h-[410px] sm:h-[445px] lg:h-[470px] xl:h-[485px] rounded-[28px] bg-[#141414] text-white overflow-hidden shadow-2xl select-none flex flex-col border border-neutral-800 ${isCurrent ? "cursor-default" : "cursor-pointer hover:border-[#12b7d4]/60"
                        }`}
                    >
                      {/* Card Top Image with Browser Mockup Header */}
                      <div className="relative w-full h-[200px] sm:h-[235px] lg:h-[260px] xl:h-[275px] bg-[#111111] overflow-hidden flex flex-col shrink-0">

                        {/* Browser Bar Frame */}
                        <div className="w-full bg-[#1c1c1c] px-4 py-2 flex items-center justify-between border-b border-white/10 shrink-0 z-20">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                          </div>
                          <div className="bg-black/60 rounded-full px-3 py-0.5 text-[10px] font-['Manrope'] text-[#bbb] truncate max-w-[180px] sm:max-w-[220px] border border-white/5 flex items-center gap-1">
                            <svg className="w-2.5 h-2.5 text-[#12b7d4] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                            </svg>
                            <span className="truncate">{ws.domain}</span>
                          </div>
                          <div className="w-3" />
                        </div>

                        {/* Website Hero Section Screenshot Stage */}
                        <div className="relative w-full flex-1 overflow-hidden bg-[#111111]">
                          {isCurrent ? (
                            <a
                              href={ws.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="block w-full h-full group/img cursor-pointer"
                              aria-label={`Open ${ws.name} live website (${ws.domain})`}
                            >
                              <img
                                src={encodeURI(ws.image)}
                                alt={`${ws.name} — ${ws.domain} hero section`}
                                loading="eager"
                                className="w-full h-[108%] -translate-y-[5.2%] object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.03]"
                              />
                            </a>
                          ) : (
                            <img
                              src={encodeURI(ws.image)}
                              alt={`${ws.name} — ${ws.domain} hero section`}
                              loading={diff <= 3 ? "eager" : "lazy"}
                              className="w-full h-[108%] -translate-y-[5.2%] object-cover object-top"
                            />
                          )}
                          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#141414]/85 via-[#141414]/30 to-transparent pointer-events-none" />

                          {/* Navigation Arrows on Active Card */}
                          {isCurrent && (
                            <>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handlePrevSlide();
                                }}
                                className="absolute left-3 bottom-3 w-9 h-9 rounded-full bg-black/80 hover:bg-[#12b7d4] text-white flex items-center justify-center transition-all cursor-pointer shadow-lg border border-white/15 active:scale-95 z-30"
                                aria-label="Previous website"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                                </svg>
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleNextSlide();
                                }}
                                className="absolute right-3 bottom-3 w-9 h-9 rounded-full bg-black/80 hover:bg-[#12b7d4] text-white flex items-center justify-center transition-all cursor-pointer shadow-lg border border-white/15 active:scale-95 z-30"
                                aria-label="Next website"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                                </svg>
                              </button>
                            </>
                          )}
                        </div>

                      </div>

                      {/* Card Bottom Content */}
                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[11px] font-semibold tracking-wide text-[#12b7d4] truncate">
                              {ws.category}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-semibold text-[#aaa] shrink-0">
                              {ws.tag}
                            </span>
                          </div>

                          <h3 className="text-xl sm:text-2xl lg:text-[1.65rem] font-bold text-white font-['Outfit'] tracking-tight leading-tight mt-0.5">
                            {ws.name}
                          </h3>
                          <p className="text-xs text-[#999999] font-['Manrope'] line-clamp-2 mt-1.5 leading-relaxed">
                            {ws.description}
                          </p>
                        </div>

                        {/* Bottom Pill Link to Live Website + Slide Index */}
                        <div className="pt-2 flex items-center justify-between gap-2">
                          <a
                            href={ws.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-xs font-semibold font-['Outfit'] shadow-sm hover:bg-[#12b7d4] hover:text-white transition-all cursor-pointer group"
                          >
                            <span>Visit Live Website</span>
                            <span className="text-[#12b7d4] font-black group-hover:text-white transition-colors">↗</span>
                          </a>
                          <span className="text-[11px] font-semibold font-['Outfit'] text-[#666]">
                            {String(idx + 1).padStart(2, "0")} / {String(clientWebsites.length).padStart(2, "0")}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Quick Clickable Website Directory Pills */}
          <div className="mt-12 pt-8 border-t border-[#eaeaea]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold tracking-wide text-[#888888] font-['Outfit']">
                Jump Directly to Any Client Website:
              </span>
              <span className="text-xs font-bold text-[#12b7d4]">
                Live Deployments
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {clientWebsites.map((ws, i) => {
                const isActive = activeSlide === i;
                return (
                  <button
                    key={ws.id}
                    onClick={() => setActiveSlide(i)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${isActive
                        ? "bg-[#12b7d4] text-white shadow-sm scale-105"
                        : "bg-[#f5f5f5] text-[#444444] hover:bg-[#000000] hover:text-white"
                      }`}
                  >
                    {ws.name}
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </ScrollSection>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 2: SHORT-FORM HIGH-RETENTION REELS (Same Tilted UI Alignment)
      ───────────────────────────────────────────────────────────────── */}
      <ScrollSection fullScreen id="reels" className="relative bg-white py-8 sm:py-12 border-b border-[#eaeaea] overflow-hidden">
        
        {/* Background "RISE WITH MEDIA" Stroke Text Blend */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
          <span
            className="text-[5.5rem] sm:text-[10rem] md:text-[14rem] lg:text-[17rem] font-bold tracking-tight whitespace-nowrap leading-none select-none opacity-20"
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
            <ScrollText as="span" direction="up" delay={0} className="tag-bubble-cyan mb-2 inline-block">
              Short-Form Content Engine
            </ScrollText>
            <ScrollText as="h2" direction="up" delay={0.08} className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#000000] font-['Outfit'] leading-tight mb-2">
              High-Retention <span className="text-[#12b7d4]">Reels</span>
            </ScrollText>
            <ScrollText as="p" direction="up" delay={0.16} className="font-['Manrope'] font-medium text-sm sm:text-base md:text-lg text-[#555555]">
              Engineered for algorithmic reach, viral watch-time & high conversion.
            </ScrollText>
          </div>

          {/* Tilted Staggered Video Cards (Same UI Alignment - No Numbers) */}
          <div className="relative w-full flex items-center justify-center gap-5 sm:gap-7 lg:gap-10 flex-wrap lg:flex-nowrap pb-2 pt-2">

            {/* Card 01 - Left Tilted */}
            <motion.div
              initial={{ opacity: 0, y: 35, rotate: -7 }}
              whileInView={{ opacity: 1, y: 0, rotate: -4.5 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.8, ease: rushEase }}
              className="flex flex-col items-center translate-y-3 sm:translate-y-6 group"
            >
              <motion.div
                whileHover={{ scale: 1.04, y: -4 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                onClick={() => setActiveReel(reel1)}
                role="button"
                tabIndex={0}
                aria-label="Open Saran Tiles video"
                onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setActiveReel(reel1); }}
                className="relative aspect-[9/16] w-[190px] sm:w-[220px] lg:w-[250px] xl:w-[270px] rounded-3xl overflow-hidden bg-black shadow-[0_20px_45px_rgba(0,0,0,0.18)] border-2 border-white hover:border-[#12b7d4] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#12b7d4]/25 transition-colors cursor-pointer group-hover:shadow-[0_25px_60px_rgba(18,183,212,0.25)]"
              >
                <ViewportVideo src={reel1} className="absolute inset-0 h-full w-full object-contain bg-black gpu-smooth" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                
                <div className="absolute bottom-5 left-5 right-5 text-white pointer-events-none">
                  <span className="text-[10px] font-semibold tracking-wide text-[#12b7d4] bg-black/60 px-2 py-0.5 rounded-md mb-1.5 inline-block">
                    Creators x Brands
                  </span>
                  <h4 className="font-bold text-lg sm:text-xl text-white leading-tight font-['Outfit'] drop-shadow-md">
                    Beauty & Lifestyle
                  </h4>
                </div>

              </motion.div>

              <span className="text-xs font-semibold tracking-widest text-[#777777] font-['Outfit'] mt-3 sm:mt-4">
                Reels
              </span>
            </motion.div>

            {/* Card 02 - Center Elevated & Right Tilted */}
            <motion.div
              initial={{ opacity: 0, y: 35, rotate: 5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 2.5 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.8, delay: 0.08, ease: rushEase }}
              className="flex flex-col items-center -translate-y-2 sm:-translate-y-3 group z-10"
            >
              <motion.div
                whileHover={{ scale: 1.04, y: -4 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                onClick={() => setActiveReel(reel2)}
                role="button"
                tabIndex={0}
                aria-label="Open client campaign video"
                onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setActiveReel(reel2); }}
                className="relative aspect-[9/16] w-[190px] sm:w-[220px] lg:w-[250px] xl:w-[270px] rounded-3xl overflow-hidden bg-black shadow-[0_25px_55px_rgba(0,0,0,0.22)] border-2 border-white hover:border-[#12b7d4] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#12b7d4]/25 transition-colors cursor-pointer group-hover:shadow-[0_25px_60px_rgba(18,183,212,0.25)]"
              >
                <ViewportVideo src={reel2} className="absolute inset-0 h-full w-full object-contain bg-black gpu-smooth" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                
                <div className="absolute bottom-5 left-5 right-5 text-white pointer-events-none">
                  <span className="text-[10px] font-semibold tracking-wide text-[#12b7d4] bg-black/60 px-2 py-0.5 rounded-md mb-1.5 inline-block">
                    Viral Reach
                  </span>
                  <h4 className="font-bold text-lg sm:text-xl text-white leading-tight font-['Outfit'] drop-shadow-md">
                    Creators x Brands
                  </h4>
                </div>

              </motion.div>

              <span className="text-xs font-semibold tracking-widest text-[#777777] font-['Outfit'] mt-2.5 sm:mt-3">
                Reels
              </span>
            </motion.div>

            {/* Card 03 - Right Tilted */}
            <motion.div
              initial={{ opacity: 0, y: 35, rotate: -5 }}
              whileInView={{ opacity: 1, y: 0, rotate: -3.5 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.8, delay: 0.16, ease: rushEase }}
              className="flex flex-col items-center translate-y-3 sm:translate-y-6 group"
            >
              <motion.div
                whileHover={{ scale: 1.04, y: -4 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                onClick={() => setActiveReel(reel3)}
                role="button"
                tabIndex={0}
                aria-label="Open social growth video"
                onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setActiveReel(reel3); }}
                className="relative aspect-[9/16] w-[190px] sm:w-[220px] lg:w-[250px] xl:w-[270px] rounded-3xl overflow-hidden bg-black shadow-[0_20px_45px_rgba(0,0,0,0.18)] border-2 border-white hover:border-[#12b7d4] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#12b7d4]/25 transition-colors cursor-pointer group-hover:shadow-[0_25px_60px_rgba(18,183,212,0.25)]"
              >
                <ViewportVideo src={reel3} className="absolute inset-0 h-full w-full object-contain bg-black gpu-smooth" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                
                {/* Circular Brand Badge */}
                <div className="absolute bottom-5 right-4 w-12 h-12 rounded-full bg-[#12b7d4] border-2 border-white flex items-center justify-center text-white text-[9px] font-bold font-['Outfit'] text-center shadow-lg p-1 select-none pointer-events-none">
                  Rise Media
                </div>

                <div className="absolute bottom-5 left-5 right-18 text-white pointer-events-none">
                  <span className="text-[10px] font-semibold tracking-wide text-[#12b7d4] bg-black/60 px-2 py-0.5 rounded-md mb-1.5 inline-block">
                    Hospitality
                  </span>
                  <h4 className="font-bold text-lg sm:text-xl text-white leading-tight font-['Outfit'] drop-shadow-md">
                    Brand Influence
                  </h4>
                </div>

              </motion.div>

              <span className="text-xs font-semibold tracking-widest text-[#777777] font-['Outfit'] mt-2.5 sm:mt-3">
                Reels
              </span>
            </motion.div>

          </div>

          {/* Quick Reel Filter Directory Pills */}
          <div className="mt-8 sm:mt-10 pt-4 sm:pt-6 border-t border-[#eaeaea]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold tracking-wide text-[#888888] font-['Outfit']">
                Select Any Reel to Play:
              </span>
              <span className="text-xs font-bold text-[#12b7d4]">
                Production Reels
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {reelVideos.map((reel) => (
                <span
                  key={reel.id}
                  className="px-4 py-2 rounded-full border border-[#eaeaea] bg-white text-[#333333] text-xs font-bold shadow-xs inline-flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#12b7d4]" />
                  <span>{reel.title}</span>
                </span>
              ))}
            </div>
          </div>

        </div>
      </ScrollSection>

      {/* ─────────────────────────────────────────────────────────────────
          SECTION 3: PERFORMANCE CREATIVES & CAMPAIGNS
      ───────────────────────────────────────────────────────────────── */}
      <ScrollSection id="campaigns" className="py-12 sm:py-16 bg-white border-b border-[#eaeaea] relative overflow-hidden">
        {/* Ambient Blur Color Effect */}
        <div className="absolute top-10 left-10 w-[400px] h-[400px] bg-[#12b7d4]/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="rush-container relative z-10 w-full">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <ScrollText as="span" direction="up" delay={0} className="tag-bubble-cyan mb-2 inline-block">
                Performance Creatives
              </ScrollText>
              <ScrollText as="h2" direction="up" delay={0.1} className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-black font-['Outfit']">
                Ad Creatives & <span className="text-[#12b7d4]">Campaigns</span>
              </ScrollText>
            </div>
            <ScrollText as="p" direction="up" delay={0.18} className="font-['Manrope'] font-medium text-sm sm:text-base md:text-lg text-[#555555]">
              Data-backed creative engines crafted to stop the scroll.
            </ScrollText>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {campaigns.map((camp, i) => (
              <motion.div
                key={camp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group rounded-2xl border border-[#eaeaea] p-4 flex flex-col justify-between hover:border-black transition-all bg-white"
              >
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#f9f9f9] border border-[#eaeaea] mb-3">
                  <img
                    src={camp.src}
                    alt={camp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-semibold tracking-wide text-[#888888]">
                      {camp.brand}
                    </span>
                    <span className="tag-bubble text-[10px] py-0.5 px-2">
                      {camp.metric}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-black font-['Outfit']">
                    {camp.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Banner */}
          <ScrollText as="div" direction="up" delay={0.1} className="mt-8 sm:mt-10 text-center flex flex-col items-center gap-4">
            <RevenueMotive variant="inline" />
            <button
              onClick={() => setPage("contact")}
              className="btn-rush-black text-xs sm:text-sm font-['Outfit'] font-semibold px-8 py-3.5 cursor-pointer"
            >
              Start Your Campaign With Us →
            </button>
          </ScrollText>

        </div>
      </ScrollSection>

      {/* Reel Lightbox Modal */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setActiveReel(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-sm w-full bg-black rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveReel(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white text-black font-bold flex items-center justify-center cursor-pointer hover:bg-[#12b7d4] hover:text-white transition-colors shadow-lg"
              >
                ✕
              </button>
              <video
                src={activeReel}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="w-full h-full max-h-[85vh] object-contain bg-black gpu-smooth"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}

