import React, { useState } from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { BRAND_CATEGORIES } from '../../data/portfolioData';

export const BrandsSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  const currentCategory = BRAND_CATEGORIES[activeTab];

  return (
    <section
      id="brands"
      className="relative w-full bg-[#030303] flex flex-col justify-between pt-20 sm:pt-24 pb-16 sm:pb-24 px-5 sm:px-10 md:px-14 overflow-hidden z-10"
    >
      <div className="absolute inset-0 hero-grain opacity-40 pointer-events-none z-0" />

      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-20 sm:top-24 right-6 md:right-12 z-20 pointer-events-none">
        <ZigzagMotif width={78} height={36} />
      </div>
      <div className="hidden sm:block absolute -bottom-2 left-4 md:left-8 z-20 pointer-events-none">
        <ZigzagMotif width={74} height={34} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-6 sm:gap-8">
        {/* Top Header + Clean Category Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h2 className="text-[2rem] sm:text-5xl md:text-[3.1rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em] leading-[1.05]">
              Curated Brand Partnerships
            </h2>
            <p className="text-lg sm:text-2xl font-bold text-white font-display mt-1">
              {currentCategory.subtitle}
            </p>
          </div>

          {/* Subtle Category Tabs */}
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {BRAND_CATEGORIES.map((cat, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(idx)}
                  className={`shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 ${
                    isActive
                      ? "bg-[#ECE006] text-black font-bold"
                      : "bg-zinc-900/80 text-zinc-400 hover:text-white border border-zinc-800/80"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Row x 4-Column Floating Borderless Brand Grid (1:1 matching reference slides) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-8 sm:gap-y-12 py-4">
          {currentCategory.brands.map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="flex flex-col items-center justify-between text-center group"
            >
              {/* Floating Brand Logo cleanly blended onto #030303 canvas */}
              <div className="w-full h-24 sm:h-28 md:h-32 flex items-center justify-center p-2">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-h-20 sm:max-h-24 md:max-h-28 w-auto max-w-[180px] object-contain mix-blend-lighten transition-transform duration-300 group-hover:scale-105 will-change-transform"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Clean Serif Captions centered below logo */}
              <div className="mt-2 sm:mt-3 w-full">
                <h4 className="text-[11px] sm:text-xs font-bold text-white tracking-wider uppercase font-serifDisplay leading-snug">
                  {brand.name}
                </h4>
                <p className="text-[10px] sm:text-xs text-zinc-200 font-semibold tracking-wider uppercase font-serifDisplay mt-0.5">
                  ({brand.city})
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
