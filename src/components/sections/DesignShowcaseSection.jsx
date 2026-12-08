import React, { useState } from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { DESIGN_SHOWCASE } from '../../data/portfolioData';

export const DesignShowcaseSection = () => {
  const [activeBrandId, setActiveBrandId] = useState('masato');
  const brand = DESIGN_SHOWCASE.find((b) => b.id === activeBrandId) || DESIGN_SHOWCASE[0];

  return (
    <section
      id="design-showcase"
      className="relative w-full bg-[#040404] flex flex-col overflow-hidden z-10"
    >
      {/* Part 1: Full-Bleed Intro Cover ("Our Designs & More's" — Page-32) */}
      <div className="relative w-full py-20 sm:py-28 px-5 sm:px-10 md:px-14 overflow-hidden">
        <div className="absolute inset-0 hero-grain opacity-75 pointer-events-none z-0" />

        {/* Top-Left Yellow Organic Wave Shape */}
        <svg
          className="hidden sm:block absolute top-0 left-0 w-36 h-24 md:w-48 md:h-28 pointer-events-none z-10"
          viewBox="0 0 200 110"
          fill="none"
        >
          <path
            d="M0 0 H185 C155 48, 120 35, 85 68 C55 96, 22 84, 0 110 Z"
            fill="#F8B818"
          />
        </svg>

        {/* Corner Zigzags */}
        <div className="hidden sm:block absolute top-20 sm:top-24 right-6 md:right-12 z-20 pointer-events-none">
          <ZigzagMotif width={78} height={36} />
        </div>
        <div className="hidden sm:block absolute bottom-2 left-4 md:left-8 z-20 pointer-events-none">
          <ZigzagMotif width={74} height={34} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Left: Stacked Title + 3 Red Sparkle Stars at 'O' */}
          <div className="relative inline-block">
            <svg
              className="absolute -top-6 -left-6 sm:-top-8 sm:-left-8 w-14 h-14 sm:w-20 sm:h-20 pointer-events-none z-0"
              viewBox="0 0 100 100"
              fill="none"
            >
              <path
                d="M52 24 L58 46 L80 52 L58 58 L52 80 L46 58 L24 52 L46 46 Z"
                fill="#E52E2E"
              />
              <path
                d="M22 14 L25 23 L34 26 L25 29 L22 38 L19 29 L10 26 L19 23 Z"
                fill="#E52E2E"
              />
              <path
                d="M78 16 L80 23 L87 25 L80 27 L78 34 L76 27 L69 25 L76 23 Z"
                fill="#E52E2E"
              />
            </svg>

            <h2 className="relative z-10 text-[2.75rem] sm:text-6xl md:text-[4.5rem] font-bold text-[#F2E206] font-cover tracking-[-0.03em] leading-[0.98]">
              Our
              <br />
              Designs &amp;
              <br />
              More&apos;s
            </h2>
          </div>

          {/* Right: Designers Illustration cleanly blended */}
          <div className="w-60 sm:w-80 md:w-[390px] shrink-0">
            <img
              src="/assets/illustrations/designs_team_illustration.png"
              alt="Designers illustration"
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-contain mix-blend-lighten"
            />
          </div>
        </div>
      </div>

      {/* Part 2: Interactive Brand Board Showcase (Pages 33-38) */}
      <div className="relative w-full py-12 sm:py-16 px-5 sm:px-10 md:px-14">
        <div className="absolute inset-0 hero-grain opacity-75 pointer-events-none z-0" />

        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-6 sm:gap-8">
          {/* Switcher Tabs */}
          <div className="flex flex-nowrap items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar pb-1">
            {DESIGN_SHOWCASE.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveBrandId(item.id)}
                className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-colors duration-200 ${
                  activeBrandId === item.id
                    ? 'bg-[#ECE006] text-black'
                    : 'bg-zinc-900/80 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {item.name} ({item.subtitle})
              </button>
            ))}
          </div>

          {/* Crisp Presentation Board with Yellow L-Brackets matching Pages 33-38 */}
          <div className="relative">
            <div className="hidden sm:block absolute -top-2.5 -left-2.5 w-24 h-24 border-t-[8px] border-l-[8px] border-[#ECE006] z-20 pointer-events-none" />
            <div className="hidden sm:block absolute -bottom-2.5 -right-2.5 w-24 h-24 border-b-[8px] border-r-[8px] border-[#ECE006] z-20 pointer-events-none" />

            {brand.id === 'masato' && (
              <div className="overflow-hidden bg-black">
                <img
                  src={brand.fullBoard}
                  alt="Masato Brand Identity Presentation"
                  className="w-full h-auto object-cover"
                />
              </div>
            )}

            {brand.id === 'padharo_sa' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 bg-black p-1">
                <img
                  src={brand.showcaseImg}
                  alt="Padharo Sa Menu & Ordering App"
                  className="w-full h-auto object-cover"
                />
                <img
                  src={brand.identityImg}
                  alt="Padharo Sa Identity Guidelines & Typography"
                  className="w-full h-auto object-cover"
                />
              </div>
            )}

            {brand.id === 'ny_postcards' && (
              <div className="overflow-hidden bg-black">
                <img
                  src={brand.showcaseImg}
                  alt="N.Y Postcards Website Archive"
                  className="w-full h-auto object-cover"
                />
              </div>
            )}

            {brand.id === 'coca_cola' && (
              <div className="overflow-hidden bg-black">
                <img
                  src={brand.showcaseImg}
                  alt="Coca-Cola Crafted Seltzers Storefront Window"
                  className="w-full h-auto object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignShowcaseSection;
