import React, { useState } from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { BRAND_CATEGORIES } from '../../data/portfolioData';

export const BrandsSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  const currentCategory = BRAND_CATEGORIES[activeTab];

  return (
    <section id="brands" className="relative w-full flex flex-col justify-between pt-24 sm:pt-28 pb-20 px-6 sm:px-10 md:px-14 overflow-hidden z-10 border-t border-white/5">
      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-24 right-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>
      <div className="hidden sm:block absolute bottom-6 left-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col gap-6 sm:gap-8">
        {/* Section Heading & Subtitle */}
        <div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#F2E206] font-headline tracking-tight leading-none mb-2">
            Curated Brand Partnerships
          </h2>
          <p className="text-xl sm:text-2xl font-bold text-white font-headline capitalize">
            {currentCategory.subtitle}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-8 pb-3 border-b border-zinc-800">
          {BRAND_CATEGORIES.map((cat, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(idx)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-[#F2E206] text-black shadow-lg shadow-[#F2E206]/20 font-bold"
                    : "bg-zinc-900/90 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 2-Row x 4-Column Grid of Brand Logos */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 my-auto">
          {currentCategory.brands.map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="bg-black/60 rounded-2xl p-4 sm:p-6 border border-zinc-900 flex flex-col items-center justify-between text-center group hover:border-[#F2E206]/40 hover:bg-zinc-900/40 transition-all duration-300"
              style={{ minHeight: "180px" }}
            >
              {/* Brand Logo Crop */}
              <div className="w-full flex-1 flex items-center justify-center p-2 overflow-hidden">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="max-h-24 sm:max-h-28 w-auto max-w-full object-contain filter brightness-95 group-hover:brightness-110 group-hover:scale-105 transition-all duration-300"
                  loading="eager"
                />
              </div>

              {/* Brand Caption */}
              <div className="pt-2 border-t border-white/5 w-full">
                <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase font-headline">
                  {brand.name}
                </h4>
                <p className="text-[10px] sm:text-xs text-zinc-400 font-semibold tracking-wider uppercase mt-0.5">
                  ({brand.city})
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="h-4" />
      </div>
    </section>
  );
};

export default BrandsSection;
