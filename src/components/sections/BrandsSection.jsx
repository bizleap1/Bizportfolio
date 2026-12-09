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
        {/* Top Header + Clean Single-Line Category Filters */}
        <div className="flex flex-col gap-4 sm:gap-5">
          <div>
            <h2 className="text-[1.95rem] sm:text-4xl lg:text-[3.1rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em] leading-[1.08]">
              Curated Brand Partnerships
            </h2>
            <p className="text-lg sm:text-2xl font-semibold text-white font-display tracking-[-0.02em] mt-1">
              {currentCategory.subtitle}
            </p>
          </div>

          {/* High-visibility Category Filters: wrapped cleanly on mobile, strictly single horizontal line on desktop */}
          <div className="w-full flex flex-wrap lg:flex-nowrap items-center justify-start gap-2.5 sm:gap-3 pb-1">
            {BRAND_CATEGORIES.map((cat, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(idx)}
                  className={`shrink-0 whitespace-nowrap px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] tracking-wide transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#F2E206] text-black font-bold border border-[#F2E206] shadow-[0_0_18px_rgba(242,226,6,0.38)]"
                      : "bg-[#1C1C22] text-white font-semibold border border-zinc-400/70 hover:border-[#F2E206] hover:bg-[#26262E] hover:text-[#F2E206]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Row x 4-Column Centered Borderless Brand Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-8 sm:gap-x-8 sm:gap-y-11 py-2">
          {currentCategory.brands.map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="flex flex-col items-center justify-start text-center group"
            >
              {/* Uniform Centered 7:4 Transparent Stage - Zero Cropping */}
              <div className="w-full max-w-[230px] aspect-[7/4] flex items-center justify-center p-1 mx-auto">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="w-full h-full object-contain object-center transition-transform duration-300 group-hover:scale-105 will-change-transform"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Clean Serif Captions aligned consistently below each logo */}
              <div className="mt-2 sm:mt-3 w-full px-1">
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
