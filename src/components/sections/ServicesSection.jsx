import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { SERVICES } from '../../data/portfolioData';

const ServiceIllustration = ({ id }) => {
  switch (id) {
    case 'web-dev':
      return (
        <svg viewBox="0 0 140 120" fill="none" className="w-28 h-24 sm:w-32 sm:h-28 text-white">
          <circle cx="70" cy="64" r="50" stroke="white" strokeWidth="1.4" strokeOpacity="0.6" />
          {/* Browser wireframe */}
          <rect x="24" y="24" width="92" height="58" rx="3" stroke="white" strokeWidth="2.2" fill="#050505" />
          <line x1="24" y1="34" x2="116" y2="34" stroke="white" strokeWidth="1.6" />
          <circle cx="31" cy="29" r="1.5" fill="white" />
          <circle cx="37" cy="29" r="1.5" fill="white" />
          <circle cx="43" cy="29" r="1.5" fill="white" />
          {/* Wireframe cards inside browser */}
          <rect x="33" y="40" width="24" height="16" stroke="white" strokeWidth="1.5" />
          <line x1="33" y1="40" x2="57" y2="56" stroke="white" strokeWidth="1.2" />
          <line x1="57" y1="40" x2="33" y2="56" stroke="white" strokeWidth="1.2" />
          <rect x="64" y="40" width="42" height="6" stroke="white" strokeWidth="1.5" />
          <rect x="64" y="50" width="42" height="10" stroke="white" strokeWidth="1.5" />
          {/* Minimal designer figures silhouette */}
          <circle cx="32" cy="62" r="5" fill="#050505" stroke="white" strokeWidth="1.8" />
          <path d="M22 92 C22 76, 42 76, 44 92" stroke="white" strokeWidth="2" fill="#050505" />
          <circle cx="106" cy="58" r="5" fill="#050505" stroke="white" strokeWidth="1.8" />
          <path d="M92 92 C94 74, 114 74, 116 92" stroke="white" strokeWidth="2" fill="#050505" />
        </svg>
      );
    case 'media-prod':
      return (
        <svg viewBox="0 0 130 120" fill="none" className="w-24 h-24 sm:w-28 sm:h-28 text-white">
          {/* Top-left clapperboard with play */}
          <rect x="14" y="34" width="46" height="30" rx="3" stroke="white" strokeWidth="2.8" />
          <path d="M12 28 L56 14 L60 24 L16 36 Z" stroke="white" strokeWidth="2.6" />
          <polygon points="33,43 33,55 44,49" stroke="white" strokeWidth="2.2" fill="none" />
          {/* Top-right retro TV */}
          <line x1="86" y1="18" x2="94" y2="28" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="104" y1="18" x2="96" y2="28" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="74" y="28" width="42" height="30" rx="5" stroke="white" strokeWidth="2.8" />
          <rect x="80" y="34" width="24" height="18" rx="2" stroke="white" strokeWidth="2" />
          {/* Bottom-left TV monitor */}
          <rect x="12" y="70" width="54" height="34" rx="4" stroke="white" strokeWidth="2.8" />
          <text x="27" y="93" fill="white" fontSize="16" fontWeight="700" fontFamily="sans-serif">TV</text>
          <line x1="30" y1="104" x2="26" y2="112" stroke="white" strokeWidth="2.6" />
          <line x1="48" y1="104" x2="52" y2="112" stroke="white" strokeWidth="2.6" />
          <line x1="20" y1="112" x2="58" y2="112" stroke="white" strokeWidth="2.8" strokeLinecap="round" />
          {/* Bottom-right phone with wifi */}
          <rect x="76" y="64" width="38" height="50" rx="5" stroke="white" strokeWidth="2.8" />
          <line x1="82" y1="71" x2="108" y2="71" stroke="white" strokeWidth="2" />
          <line x1="82" y1="105" x2="108" y2="105" stroke="white" strokeWidth="2" />
          <path d="M87 86 Q95 79 103 86" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M90 91 Q95 86 100 91" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="95" cy="96" r="2" fill="white" />
        </svg>
      );
    case 'smm':
      return (
        <svg viewBox="0 0 140 130" fill="none" className="w-28 h-28 sm:w-32 sm:h-32 text-white">
          {/* Center Smartphone */}
          <rect x="44" y="14" width="52" height="104" rx="8" stroke="white" strokeWidth="3.2" />
          <rect x="50" y="24" width="40" height="76" rx="2" stroke="white" strokeWidth="2.2" />
          <line x1="64" y1="19" x2="76" y2="19" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="64" y="106" width="12" height="4" rx="2" stroke="white" strokeWidth="2" />
          {/* Left Heart Bubble */}
          <circle cx="34" cy="54" r="22" fill="#050505" stroke="white" strokeWidth="3" />
          <path d="M22 71 L18 78 L27 74" fill="#050505" stroke="white" strokeWidth="2.8" strokeLinejoin="round" />
          <path
            d="M34 62 C34 62 24 55 24 49 C24 45 27 43 30 43 C32 43 33.5 44.5 34 46 C34.5 44.5 36 43 38 43 C41 43 44 45 44 49 C44 55 34 62 34 62 Z"
            stroke="white"
            strokeWidth="2.4"
            fill="none"
          />
          {/* Right Thumbs-up Bubble */}
          <circle cx="104" cy="64" r="22" fill="#050505" stroke="white" strokeWidth="3" />
          <path d="M90 79 L84 85 L95 82" fill="#050505" stroke="white" strokeWidth="2.8" strokeLinejoin="round" />
          <path
            d="M99 61 V72 H109 C110.5 72 111.5 71 112 69.5 L113.5 63.5 C114 62 113 60.5 111.5 60.5 H106 V55.5 C106 54 104.8 53 103.5 53 L100 61 Z"
            stroke="white"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="94" y="61" width="5" height="11" stroke="white" strokeWidth="2.2" />
        </svg>
      );
    case 'event-mgmt':
      return (
        <svg viewBox="0 0 130 120" fill="none" className="w-24 h-24 sm:w-28 sm:h-28 text-white">
          {/* Calendar body */}
          <rect x="18" y="22" width="76" height="72" rx="8" fill="white" />
          <rect x="18" y="22" width="76" height="20" rx="8" fill="white" stroke="#050505" strokeWidth="2" />
          <line x1="18" y1="42" x2="94" y2="42" stroke="#050505" strokeWidth="3" />
          {/* Rings */}
          <rect x="32" y="14" width="6" height="14" rx="3" fill="white" stroke="#050505" strokeWidth="2" />
          <rect x="74" y="14" width="6" height="14" rx="3" fill="white" stroke="#050505" strokeWidth="2" />
          {/* Star inside calendar */}
          <polygon
            points="56,50 61,61 73,62 64,70 67,82 56,76 45,82 48,70 39,62 51,61"
            stroke="#050505"
            strokeWidth="3"
            fill="none"
            strokeLinejoin="round"
          />
          {/* Check circle bottom-left */}
          <circle cx="34" cy="92" r="11" fill="white" stroke="#050505" strokeWidth="3" />
          <polyline points="29,92 33,96 40,88" stroke="#050505" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Gear bottom-right */}
          <circle cx="96" cy="92" r="15" fill="white" stroke="#050505" strokeWidth="3" />
          <circle cx="96" cy="92" r="6" fill="#050505" />
          {/* Sparkle */}
          <path d="M110 54 L112 60 L118 62 L112 64 L110 70 L108 64 L102 62 L108 60 Z" fill="white" />
        </svg>
      );
    case 'perf-mktg':
    default:
      return (
        <svg viewBox="0 0 130 120" fill="none" className="w-24 h-24 sm:w-28 sm:h-28 text-white">
          {/* Growth Arrow */}
          <path d="M16 102 Q62 84 102 22" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
          <polyline points="90,26 102,22 103,35" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Ascending bars */}
          <rect x="44" y="88" width="14" height="16" stroke="white" strokeWidth="2.8" />
          <rect x="64" y="74" width="14" height="30" stroke="white" strokeWidth="2.8" />
          <rect x="84" y="56" width="14" height="48" stroke="white" strokeWidth="2.8" />
          {/* Rocket angled parallel to curve */}
          <g transform="translate(38, 22) rotate(-32)">
            <path d="M18 0 C26 10, 26 26, 22 34 H14 C10 26, 10 10, 18 0 Z" stroke="white" strokeWidth="2.8" fill="#050505" />
            <circle cx="18" cy="17" r="4" stroke="white" strokeWidth="2.2" />
            <path d="M12 28 L6 36 L14 34" stroke="white" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M24 28 L30 36 L22 34" stroke="white" strokeWidth="2.4" strokeLinejoin="round" />
          </g>
        </svg>
      );
  }
};

export const ServicesSection = () => {
  const heightClassForIndex = (idx) => {
    if (idx === 2) return 'lg:h-[455px]';
    if (idx === 1 || idx === 3) return 'lg:h-[395px]';
    return 'lg:h-[345px]';
  };

  return (
    <section
      id="services"
      className="relative w-full bg-[#030303] flex flex-col justify-center pt-20 sm:pt-24 pb-16 sm:pb-24 px-5 sm:px-10 md:px-14 overflow-hidden z-10"
    >
      <div className="absolute inset-0 hero-grain opacity-40 pointer-events-none z-0" />

      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-20 sm:top-24 right-6 md:right-12 z-20 pointer-events-none">
        <ZigzagMotif width={78} height={36} />
      </div>
      <div className="hidden sm:block absolute -bottom-2 left-4 md:left-8 z-20 pointer-events-none">
        <ZigzagMotif width={74} height={34} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-6 sm:gap-10">
        {/* Title */}
        <div>
          <h2 className="text-4xl sm:text-5xl md:text-[3.2rem] font-bold text-[#F2E206] font-cover tracking-[-0.02em]">
            Our services
          </h2>
        </div>

        {/* Stepped 5 Yellow-Bordered Cards Row (exact pyramid heights on desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5 items-stretch lg:items-center">
          {SERVICES.map((service, idx) => (
            <div
              key={service.id}
              className={`relative rounded-[1.35rem] p-5 sm:p-5 bg-[#050505] border border-[#ECE006]/85 hover:border-[#F2E206] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5 will-change-transform group ${heightClassForIndex(
                idx
              )}`}
            >
              {/* Top: Heading + Yellow Underline + Copy */}
              <div>
                <h3 className="text-xl lg:text-[1.22rem] font-bold text-white font-cover leading-[1.15] tracking-tight mb-2.5">
                  {service.title}
                </h3>
                <div className="w-full h-[1.5px] bg-[#ECE006] mb-3.5" />
                <p className="text-zinc-200 text-sm lg:text-[0.84rem] leading-[1.45] font-normal font-display">
                  {service.description}
                </p>
              </div>

              {/* Bottom: Custom Reference Line-Art Illustration */}
              <div className="pt-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <ServiceIllustration id={service.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
