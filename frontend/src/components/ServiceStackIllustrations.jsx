// Editorial flat-line + duotone SVG illustrations for each pillar in ServiceStackSection.
// Zero raster image dependencies: crisp, instant-rendering vector artwork at all DPIs.

export function ServiceIllustration({ type }) {
  switch (type) {
    case "digital-marketing":
      return (
        <svg
          viewBox="0 0 460 240"
          className="w-full max-w-[400px] h-auto drop-shadow-[0_14px_28px_rgba(0,0,0,0.22)]"
          fill="none"
          aria-hidden="true"
        >
          {/* Soft backdrop card */}
          <rect x="132" y="34" width="165" height="145" rx="18" fill="#BAE6FD" stroke="#0F172A" strokeWidth="2.2" />

          {/* Floating Heart Reaction Badge */}
          <g transform="translate(215 10) rotate(-10)">
            <rect x="0" y="0" width="42" height="42" rx="10" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
            <path
              d="M21 30C21 30 11 23.2 11 16.5C11 13.4 13.4 11 16.5 11C18.3 11 20 11.9 21 13.3C22 11.9 23.7 11 25.5 11C28.6 11 31 13.4 31 16.5C31 23.2 21 30 21 30Z"
              fill="#38BDF8"
              stroke="#0F172A"
              strokeWidth="1.6"
            />
          </g>

          {/* Diagonal Phone / Tablet Frame */}
          <g transform="translate(232 42) rotate(14)">
            <rect x="0" y="0" width="84" height="142" rx="14" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="7" y="10" width="70" height="122" rx="9" fill="#FFFFFF" />
            <rect x="15" y="24" width="54" height="10" rx="4" fill="#0EA5E9" />
            <rect x="15" y="44" width="38" height="7" rx="3.5" fill="#CBD5E1" />
            <path d="M16 108 L32 88 L46 97 L66 70" stroke="#0EA5E9" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="66" cy="70" r="4" fill="#0F172A" />
          </g>

          {/* Audience / Profile Icon Tile */}
          <g transform="translate(285 26) rotate(18)">
            <rect x="0" y="0" width="48" height="48" rx="12" fill="#0284C7" stroke="#0F172A" strokeWidth="2.2" />
            <circle cx="24" cy="17" r="6" fill="#FFFFFF" />
            <path d="M12 36C12 29.8 17.4 26 24 26C30.6 26 36 29.8 36 36" fill="#FFFFFF" />
          </g>

          {/* Editorial Strategist Figure Holding Megaphone */}
          <path d="M98 182C98 135 128 112 162 112C196 112 218 136 218 182H98Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
          <path d="M144 126L162 172L180 126C172 122 152 122 144 126Z" fill="#0EA5E9" stroke="#0F172A" strokeWidth="2" />
          {/* Stylist Sleeve & Hand */}
          <path d="M114 142C82 148 64 132 58 106L74 96C80 116 94 122 118 118" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="162" cy="84" r="18" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
          <path d="M146 78C144 62 164 54 176 64C185 72 182 88 174 90" fill="#0F172A" />

          {/* Bold Megaphone */}
          <g transform="translate(24 48) rotate(-22)">
            <rect x="26" y="34" width="12" height="24" rx="4" fill="#0284C7" stroke="#0F172A" strokeWidth="2.2" />
            <path d="M12 18L66 2V52L12 36V18Z" fill="#7DD3FC" stroke="#0F172A" strokeWidth="2.2" strokeLinejoin="round" />
            <ellipse cx="12" cy="27" rx="7" ry="11" fill="#0284C7" stroke="#0F172A" strokeWidth="2" />
            <ellipse cx="66" cy="27" rx="5" ry="25" fill="#E0F2FE" stroke="#0F172A" strokeWidth="2" />
          </g>

          {/* Bullseye Target + Growth Arrow */}
          <g transform="translate(348 142)">
            <circle cx="0" cy="0" r="64" fill="#0284C7" stroke="#0F172A" strokeWidth="2.4" />
            <circle cx="0" cy="0" r="46" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <circle cx="0" cy="0" r="29" fill="#0284C7" stroke="#0F172A" strokeWidth="2" />
            <circle cx="0" cy="0" r="13" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <circle cx="0" cy="0" r="5" fill="#0F172A" />
            {/* Arrow hitting bullseye */}
            <line x1="2" y1="-2" x2="72" y2="-48" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="0,0 12,-3 8,-13" fill="#0F172A" />
            <path d="M52 -35 L68 -55 L82 -48 L66 -28 Z" fill="#7DD3FC" stroke="#0F172A" strokeWidth="1.8" />
          </g>

          {/* Envelope / Lead Card Foreground */}
          <g transform="translate(152 178) rotate(-11)">
            <rect x="0" y="0" width="108" height="62" rx="8" fill="#F1F5F9" stroke="#0F172A" strokeWidth="2.2" />
            <path d="M2 4L54 36L106 4" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
            <line x1="3" y1="58" x2="40" y2="28" stroke="#0F172A" strokeWidth="1.6" />
            <line x1="105" y1="58" x2="68" y2="28" stroke="#0F172A" strokeWidth="1.6" />
          </g>
        </svg>
      );

    case "social-media":
      return (
        <svg
          viewBox="0 0 460 240"
          className="w-full max-w-[400px] h-auto drop-shadow-[0_14px_28px_rgba(0,0,0,0.22)]"
          fill="none"
          aria-hidden="true"
        >
          {/* Soft Accent Backdrop */}
          <circle cx="230" cy="122" r="88" fill="#FECACA" stroke="#0F172A" strokeWidth="2.2" />

          {/* Left Social Analytics Card */}
          <g transform="translate(48 56) rotate(-7)">
            <rect x="0" y="0" width="128" height="106" rx="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
            <rect x="16" y="16" width="52" height="9" rx="4.5" fill="#EF4444" />
            <rect x="16" y="33" width="84" height="6" rx="3" fill="#E2E8F0" />
            <rect x="20" y="64" width="14" height="26" rx="4" fill="#FCA5A5" stroke="#0F172A" strokeWidth="1.5" />
            <rect x="44" y="52" width="14" height="38" rx="4" fill="#EF4444" stroke="#0F172A" strokeWidth="1.5" />
            <rect x="68" y="44" width="14" height="46" rx="4" fill="#0F172A" />
            <rect x="92" y="36" width="14" height="54" rx="4" fill="#EF4444" stroke="#0F172A" strokeWidth="1.5" />
          </g>

          {/* Center Main Social Mobile Frame */}
          <rect x="172" y="20" width="116" height="198" rx="22" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.5" />
          <rect x="180" y="30" width="100" height="178" rx="15" fill="#FFFFFF" />
          <rect x="212" y="36" width="36" height="5" rx="2.5" fill="#0F172A" />
          {/* Avatar & post */}
          <circle cx="200" cy="58" r="10" fill="#EF4444" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="216" y="52" width="48" height="6" rx="3" fill="#0F172A" />
          <rect x="216" y="62" width="32" height="5" rx="2.5" fill="#CBD5E1" />
          <rect x="190" y="76" width="80" height="80" rx="12" fill="#FEE2E2" stroke="#0F172A" strokeWidth="2" />
          <path
            d="M230 132C230 132 212 120 212 108C212 102.5 216.5 98 222 98C225.5 98 228.5 99.8 230 102.4C231.5 99.8 234.5 98 238 98C243.5 98 248 102.5 248 108C248 120 230 132 230 132Z"
            fill="#EF4444"
            stroke="#0F172A"
            strokeWidth="2"
          />
          <rect x="190" y="168" width="44" height="8" rx="4" fill="#0F172A" />
          <rect x="190" y="182" width="76" height="6" rx="3" fill="#CBD5E1" />

          {/* Floating Notification Pill Top Right */}
          <g transform="translate(296 42) rotate(8)">
            <rect x="0" y="0" width="112" height="50" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
            <circle cx="24" cy="25" r="12" fill="#EF4444" stroke="#0F172A" strokeWidth="1.8" />
            <path d="M19 25L23 29L30 21" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="44" y="15" width="52" height="8" rx="4" fill="#0F172A" />
            <rect x="44" y="28" width="38" height="6" rx="3" fill="#CBD5E1" />
          </g>

          {/* Floating Share / Comment Bubble Bottom Right */}
          <g transform="translate(306 126) rotate(-6)">
            <rect x="0" y="0" width="102" height="64" rx="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
            <circle cx="24" cy="32" r="9" fill="#FCA5A5" stroke="#0F172A" strokeWidth="1.8" />
            <circle cx="50" cy="32" r="9" fill="#EF4444" stroke="#0F172A" strokeWidth="1.8" />
            <circle cx="76" cy="32" r="9" fill="#0F172A" />
          </g>
        </svg>
      );

    case "content-reels":
      return (
        <svg
          viewBox="0 0 460 240"
          className="w-full max-w-[400px] h-auto drop-shadow-[0_14px_28px_rgba(0,0,0,0.22)]"
          fill="none"
          aria-hidden="true"
        >
          {/* Decorative Circle Stage */}
          <rect x="112" y="34" width="236" height="172" rx="28" fill="#FEF3C7" stroke="#0F172A" strokeWidth="2.2" />

          {/* Studio Clapperboard Left */}
          <g transform="translate(46 58) rotate(-12)">
            <rect x="0" y="20" width="106" height="78" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
            <rect x="0" y="0" width="106" height="22" rx="6" fill="#0F172A" />
            <path d="M14 0L28 22M44 0L58 22M74 0L88 22" stroke="#FBBF24" strokeWidth="6" />
            <rect x="16" y="38" width="74" height="8" rx="4" fill="#F59E0B" />
            <rect x="16" y="54" width="54" height="6" rx="3" fill="#CBD5E1" />
            <rect x="16" y="68" width="40" height="6" rx="3" fill="#CBD5E1" />
          </g>

          {/* Center Vertical 9:16 Reels Player */}
          <rect x="176" y="16" width="108" height="196" rx="20" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.4" />
          <rect x="184" y="26" width="92" height="176" rx="13" fill="#FFFFFF" />
          <rect x="192" y="36" width="76" height="122" rx="10" fill="#FEF3C7" stroke="#0F172A" strokeWidth="1.8" />
          {/* Play Triangle Circle */}
          <circle cx="230" cy="97" r="22" fill="#F59E0B" stroke="#0F172A" strokeWidth="2.2" />
          <polygon points="224,87 242,97 224,107" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Timeline Scrubber */}
          <rect x="192" y="170" width="76" height="6" rx="3" fill="#E2E8F0" />
          <rect x="192" y="170" width="48" height="6" rx="3" fill="#F59E0B" />
          <circle cx="240" cy="173" r="5" fill="#0F172A" />
          <rect x="192" y="185" width="46" height="6" rx="3" fill="#0F172A" />

          {/* Studio Camera / Lens Module Right */}
          <g transform="translate(306 66) rotate(9)">
            <rect x="0" y="0" width="104" height="84" rx="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
            <circle cx="52" cy="42" r="26" fill="#FDE68A" stroke="#0F172A" strokeWidth="2.2" />
            <circle cx="52" cy="42" r="15" fill="#0F172A" />
            <circle cx="58" cy="36" r="4" fill="#FFFFFF" />
            <rect x="76" y="10" width="16" height="8" rx="4" fill="#F59E0B" stroke="#0F172A" strokeWidth="1.5" />
          </g>

          {/* Viral Spark Accent */}
          <path
            d="M356 26L362 40L376 46L362 52L356 66L350 52L336 46L350 40L356 26Z"
            fill="#FFFFFF"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "web-design":
      return (
        <svg
          viewBox="0 0 460 240"
          className="w-full max-w-[400px] h-auto drop-shadow-[0_14px_28px_rgba(0,0,0,0.22)]"
          fill="none"
          aria-hidden="true"
        >
          {/* Main Browser Frame */}
          <rect x="70" y="28" width="290" height="184" rx="18" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          {/* Browser Chrome Header */}
          <path d="M70 46C70 36 78 28 88 28H342C352 28 360 36 360 46V60H70V46Z" fill="#0F172A" />
          <circle cx="92" cy="44" r="4.5" fill="#F87171" />
          <circle cx="107" cy="44" r="4.5" fill="#FBBF24" />
          <circle cx="122" cy="44" r="4.5" fill="#34D399" />
          <rect x="148" y="38" width="144" height="12" rx="6" fill="#1E293B" />

          {/* Inside Browser Hero Block */}
          <rect x="92" y="78" width="140" height="62" rx="12" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2" />
          <rect x="106" y="92" width="84" height="10" rx="4" fill="#2563EB" />
          <rect x="106" y="110" width="110" height="7" rx="3.5" fill="#64748B" />
          <rect x="106" y="122" width="60" height="7" rx="3.5" fill="#64748B" />

          {/* Conversion Cards Row */}
          <rect x="92" y="154" width="66" height="42" rx="10" fill="#EFF6FF" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="166" y="154" width="66" height="42" rx="10" fill="#EFF6FF" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="240" y="154" width="98" height="42" rx="10" fill="#2563EB" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="256" y="170" width="66" height="10" rx="5" fill="#FFFFFF" />

          {/* Floating Code Window Tile */}
          <g transform="translate(274 72) rotate(7)">
            <rect x="0" y="0" width="130" height="84" rx="14" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.2" />
            <text x="18" y="34" fill="#38BDF8" fontSize="18" fontWeight="700" fontFamily="Outfit, sans-serif">
              {"</>"}
            </text>
            <rect x="18" y="46" width="86" height="7" rx="3.5" fill="#60A5FA" />
            <rect x="18" y="60" width="64" height="7" rx="3.5" fill="#94A3B8" />
          </g>

          {/* Left Speed Lightning Pill */}
          <g transform="translate(26 112) rotate(-8)">
            <rect x="0" y="0" width="80" height="62" rx="14" fill="#DBEAFE" stroke="#0F172A" strokeWidth="2.2" />
            <path d="M44 14L28 34H40L36 48L52 28H40L44 14Z" fill="#2563EB" stroke="#0F172A" strokeWidth="1.6" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case "saas-automation":
    default:
      return (
        <svg
          viewBox="0 0 460 240"
          className="w-full max-w-[400px] h-auto drop-shadow-[0_14px_28px_rgba(0,0,0,0.22)]"
          fill="none"
          aria-hidden="true"
        >
          {/* Soft Canvas Frame */}
          <rect x="52" y="28" width="356" height="184" rx="24" fill="#CCFBF1" stroke="#0F172A" strokeWidth="2.2" />

          {/* Connecting Automation Flow Lines */}
          <path d="M138 90 C176 90 176 130 212 130" stroke="#0F172A" strokeWidth="2.8" strokeDasharray="6 4" />
          <path d="M268 130 C304 130 304 88 334 88" stroke="#0F172A" strokeWidth="2.8" strokeDasharray="6 4" />
          <path d="M240 156 L240 184" stroke="#0F172A" strokeWidth="2.8" />

          {/* Node 1: Lead Trigger Card */}
          <g transform="translate(68 54)">
            <rect x="0" y="0" width="84" height="72" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
            <circle cx="24" cy="24" r="10" fill="#14B8A6" stroke="#0F172A" strokeWidth="1.8" />
            <rect x="14" y="42" width="56" height="7" rx="3.5" fill="#0F172A" />
            <rect x="14" y="54" width="40" height="6" rx="3" fill="#94A3B8" />
          </g>

          {/* Center Core Engine Card */}
          <g transform="translate(184 78)">
            <rect x="0" y="0" width="96" height="86" rx="18" fill="#0F172A" stroke="#FFFFFF" strokeWidth="2.2" />
            {/* Stylized Gear Circle */}
            <circle cx="48" cy="36" r="18" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="48" cy="36" r="7" fill="#0F172A" />
            <rect x="20" y="64" width="56" height="8" rx="4" fill="#5EEAD4" />
          </g>

          {/* Node 3: WhatsApp / CRM Pipeline */}
          <g transform="translate(306 50)">
            <rect x="0" y="0" width="94" height="76" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
            <circle cx="26" cy="26" r="11" fill="#25D366" stroke="#0F172A" strokeWidth="1.8" />
            <path d="M21 26L25 30L32 22" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="44" y="20" width="38" height="7" rx="3.5" fill="#0F172A" />
            <rect x="14" y="46" width="66" height="7" rx="3.5" fill="#CBD5E1" />
            <rect x="14" y="58" width="44" height="6" rx="3" fill="#14B8A6" />
          </g>

          {/* Bottom Telemetry Status Pill */}
          <rect x="148" y="176" width="184" height="32" rx="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.2" />
          <circle cx="170" cy="192" r="5" fill="#10B981" />
          <rect x="184" y="187" width="84" height="9" rx="4.5" fill="#0F172A" />
          <rect x="278" y="187" width="38" height="9" rx="4.5" fill="#14B8A6" />
        </svg>
      );
  }
}

/**
 * Die-cut editorial SVG sticker cluster for the left-aligned Results Speak Louder section.
 */
export function ResultsSvgStickers() {
  return (
    <div className="relative w-full max-w-[520px] mx-auto select-none">
      <svg
        viewBox="0 0 500 320"
        className="w-full h-auto drop-shadow-[0_14px_30px_rgba(15,23,42,0.12)]"
        fill="none"
        aria-hidden="true"
      >
        {/* Subtle decorative dot/orbit arcs */}
        <circle cx="255" cy="160" r="128" fill="#E6F9FC" />
        <circle cx="255" cy="160" r="128" stroke="#12B7D4" strokeWidth="1.5" strokeDasharray="6 6" />

        {/* Sparkle Stars */}
        <path d="M430 44L435 56L447 61L435 66L430 78L425 66L413 61L425 56L430 44Z" fill="#12B7D4" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M68 242L72 250L80 254L72 258L68 266L64 258L56 254L64 250L68 242Z" fill="#FBBF24" stroke="#0F172A" strokeWidth="1.8" strokeLinejoin="round" />

        {/* Center Hero Sticker: Revenue Growth Card (5.3x ROAS) */}
        <g transform="translate(115 62) rotate(-2)">
          <rect x="4" y="5" width="276" height="186" rx="22" fill="#0F172A" />
          <rect x="0" y="0" width="276" height="186" rx="22" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.6" />
          {/* Header Row */}
          <rect x="20" y="20" width="96" height="22" rx="11" fill="#E6F9FC" stroke="#12B7D4" strokeWidth="1.5" />
          <text x="68" y="35" textAnchor="middle" fill="#087F94" fontSize="11" fontWeight="700" fontFamily="Outfit, sans-serif">
            Average ROAS
          </text>
          <text x="20" y="72" fill="#0F172A" fontSize="27" fontWeight="700" fontFamily="Outfit, sans-serif">
            5.3× Revenue
          </text>
          {/* Ascending Growth Bars & Trend Line */}
          <rect x="24" y="132" width="26" height="32" rx="6" fill="#BAE6FD" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="64" y="118" width="26" height="46" rx="6" fill="#7DD3FC" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="104" y="102" width="26" height="62" rx="6" fill="#38BDF8" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="144" y="88" width="26" height="76" rx="6" fill="#12B7D4" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="184" y="68" width="26" height="96" rx="6" fill="#0EA5C0" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M234 94L250 76M250 76H236M250 76V90" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="242" cy="144" r="14" fill="#10B981" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M236 144L240 148L249 139" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Top-Left Die-Cut Sticker: 1.4M+ Reach Target */}
        <g transform="translate(22 24) rotate(-6)">
          <rect x="3" y="4" width="166" height="64" rx="18" fill="#0F172A" />
          <rect x="0" y="0" width="166" height="64" rx="18" fill="#12B7D4" stroke="#0F172A" strokeWidth="2.4" />
          {/* Target Bullseye Icon */}
          <circle cx="32" cy="32" r="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <circle cx="32" cy="32" r="9" fill="#12B7D4" stroke="#0F172A" strokeWidth="1.6" />
          <circle cx="32" cy="32" r="3.5" fill="#0F172A" />
          <text x="58" y="29" fill="#FFFFFF" fontSize="16" fontWeight="700" fontFamily="Outfit, sans-serif">
            1.4M+ Reach
          </text>
          <text x="58" y="47" fill="#E6F9FC" fontSize="11" fontWeight="600" fontFamily="Manrope, sans-serif">
            Viral Brand Scale
          </text>
        </g>

        {/* Top-Right Die-Cut Sticker: 30+ Brands */}
        <g transform="translate(338 118) rotate(7)">
          <rect x="3" y="4" width="146" height="64" rx="18" fill="#0F172A" />
          <rect x="0" y="0" width="146" height="64" rx="18" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.4" />
          {/* Trophy / Crown / Rocket Accent */}
          <circle cx="30" cy="32" r="15" fill="#FEF3C7" stroke="#0F172A" strokeWidth="1.8" />
          <path d="M30 21L33 27L39 28L34.5 32L35.5 38L30 35L24.5 38L25.5 32L21 28L27 27L30 21Z" fill="#F59E0B" stroke="#0F172A" strokeWidth="1.5" strokeLinejoin="round" />
          <text x="53" y="29" fill="#0F172A" fontSize="15" fontWeight="700" fontFamily="Outfit, sans-serif">
            30+ Brands
          </text>
          <text x="53" y="47" fill="#64748B" fontSize="11" fontWeight="600" fontFamily="Manrope, sans-serif">
            Proven Delivery
          </text>
        </g>

        {/* Bottom-Right Die-Cut Sticker: Revenue First Badge */}
        <g transform="translate(210 226) rotate(3)">
          <rect x="3" y="4" width="194" height="58" rx="29" fill="#12B7D4" />
          <rect x="0" y="0" width="194" height="58" rx="29" fill="#0F172A" stroke="#0F172A" strokeWidth="2.4" />
          <circle cx="29" cy="29" r="14" fill="#12B7D4" />
          <path d="M29 20L32 27H37L31 37L32 30H26L29 20Z" fill="#FFFFFF" />
          <text x="52" y="26" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Outfit, sans-serif">
            20+ Scaled Systems
          </text>
          <text x="52" y="43" fill="#7DD3FC" fontSize="10.5" fontWeight="600" fontFamily="Manrope, sans-serif">
            Performance + Automation
          </text>
        </g>
      </svg>
    </div>
  );
}
