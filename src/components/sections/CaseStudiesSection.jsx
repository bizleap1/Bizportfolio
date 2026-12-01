import React, { useState } from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { CASE_STUDIES } from '../../data/portfolioData';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const CaseStudiesSection = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const total = CASE_STUDIES.length;
  const current = CASE_STUDIES[currentIdx];

  const prevSlide = () => setCurrentIdx((prev) => (prev - 1 + total) % total);
  const nextSlide = () => setCurrentIdx((prev) => (prev + 1) % total);

  return (
    <section id="case-studies" className="relative w-full flex flex-col justify-between pt-20 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-10 md:px-14 overflow-hidden z-10 border-t border-white/5">
      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-24 right-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>
      <div className="hidden sm:block absolute bottom-6 left-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col gap-6 sm:gap-8">
        {/* Intro Divider slide treatment (Page-12) */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="flex items-center justify-center gap-1.5 sm:gap-3 flex-nowrap">
            <h2 className="text-[2.25rem] sm:text-6xl md:text-7xl font-extrabold text-[#F2E206] font-headline tracking-tight">
              Case Stud
            </h2>
            {/* Crisp transparent red magnifying glass SVG */}
            <div className="relative inline-flex items-center justify-center w-10 h-10 sm:w-20 sm:h-20 shrink-0">
              <svg viewBox="0 0 100 100" fill="none" className="w-full h-full drop-shadow-[0_0_12px_rgba(229,46,46,0.5)]">
                <circle cx="46" cy="44" r="28" stroke="#E52E2E" strokeWidth="7" />
                <line x1="27" y1="67" x2="12" y2="88" stroke="#E52E2E" strokeWidth="10" strokeLinecap="round" />
                <polyline points="28,50 40,39 48,46 60,33 69,41 86,24" stroke="#E52E2E" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points="75,24 86,24 86,35" stroke="#E52E2E" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-[2.25rem] sm:text-6xl md:text-7xl font-extrabold text-[#F2E206] font-headline">
              's
            </span>
          </div>

          {/* 5 Indicator Dots */}
          <div className="flex items-center gap-2 mt-3 sm:mt-4">
            {[0, 1, 2, 3, 4].map((d) => (
              <div
                key={d}
                className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-zinc-600 transition-colors duration-300"
              />
            ))}
          </div>
        </div>

        {/* Active Case Study Presentation Card */}
        <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-zinc-800 bg-[#0C0C0C] my-2 sm:my-4 shadow-2xl min-h-[440px] sm:min-h-[520px] flex flex-col justify-between">
          {/* Background Image if available (Hotel Anantara, Lord of the Drinks) */}
          {current.bgType === "image" && (
            <div className="absolute inset-0 pointer-events-none z-0">
              <img
                src={current.bgImage}
                alt={current.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-25 filter blur-[1px]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/60" />
            </div>
          )}

          {/* Content Layout */}
          <div className="relative z-10 p-5 sm:p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 h-full">
            {/* Left: Yellow bar + circular client badge */}
            <div className="flex items-center gap-4 sm:gap-6 shrink-0">
              {/* Yellow vertical bar */}
              <div className="w-10 sm:w-24 h-36 sm:h-64 bg-[#F2E206] rounded-l-xl sm:rounded-l-2xl -ml-5 sm:-ml-10 md:-ml-14 flex items-center justify-center shadow-lg" />

              {/* Circular Client Logo Badge */}
              <div className="relative w-36 h-36 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-[#F2E206] bg-black flex items-center justify-center shadow-2xl -ml-8 sm:-ml-16">
                <img
                  src={current.logo}
                  alt={current.category}
                  decoding="async"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>

            {/* Center / Right: Copy & Visual Elements */}
            <div className="flex-1 max-w-2xl text-center md:text-left">
              {/* Category */}
              <span className="text-sm sm:text-2xl font-black text-[#F2E206] tracking-wide uppercase font-headline">
                {current.category}
              </span>

              {/* Title with Red Underline */}
              <h3 className="text-2xl sm:text-4xl md:text-5xl font-black text-white font-headline mt-1.5 sm:mt-2 mb-3 leading-tight">
                {current.title}
              </h3>
              <div className="w-28 sm:w-36 h-1 bg-[#E52E2E] mb-4 sm:mb-6 rounded-full mx-auto md:mx-0" />

              {/* Description */}
              <p className="text-zinc-200 text-sm sm:text-lg md:text-xl leading-relaxed font-normal">
                {current.description}
              </p>

              {/* Custom Extra Graphics Per Slide */}
              {current.id === "tuli" && (
                <div className="mt-6 sm:mt-8 flex items-center justify-center md:justify-start gap-3 sm:gap-4">
                  <img
                    src={current.topImages}
                    alt="Tuli Food Preview"
                    decoding="async"
                    className="h-16 sm:h-28 object-contain rounded-xl"
                  />
                  <img
                    src={current.bottomImages}
                    alt="Tuli Dining Preview"
                    decoding="async"
                    className="h-16 sm:h-28 object-contain rounded-xl"
                  />
                </div>
              )}

              {current.id === "rasoi" && (
                <div className="mt-6">
                  <img
                    src={current.bottomPhones}
                    alt="Rasoi Express App Screens"
                    className="max-h-24 object-contain"
                  />
                </div>
              )}

              {current.id === "solar_ark" && (
                <div className="mt-6">
                  <img
                    src={current.solarImage}
                    alt="Solar Ark Panels"
                    className="max-h-28 object-contain rounded-lg"
                  />
                </div>
              )}
            </div>

            {/* Rasoi Main Phone if rasoi */}
            {current.id === "rasoi" && (
              <div className="hidden lg:block shrink-0 w-44">
                <img
                  src={current.mainPhone}
                  alt="Rasoi Main Screen"
                  className="w-full h-auto object-contain drop-shadow-2xl"
                />
              </div>
            )}
          </div>

          {/* Bottom Slider Controls & Carousel Dots */}
          <div className="relative z-10 px-4 sm:px-8 py-3.5 sm:py-4 bg-black/60 border-t border-zinc-800 flex items-center justify-between gap-2">
            {/* Arrows */}
            <div className="flex items-center gap-3">
              <button
                onClick={prevSlide}
                className="w-10 h-10 rounded-full border border-zinc-700 bg-zinc-900 text-white hover:border-[#F2E206] hover:text-[#F2E206] flex items-center justify-center transition-colors"
                aria-label="Previous case study"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="w-10 h-10 rounded-full border border-zinc-700 bg-zinc-900 text-white hover:border-[#F2E206] hover:text-[#F2E206] flex items-center justify-center transition-colors"
                aria-label="Next case study"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Pagination Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto max-w-md py-1">
              {CASE_STUDIES.map((cs, idx) => (
                <button
                  key={cs.id}
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIdx
                      ? "w-8 bg-[#F2E206]"
                      : "w-2.5 bg-zinc-700 hover:bg-zinc-500"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Counter */}
            <span className="text-zinc-400 text-xs sm:text-sm font-mono">
              0{currentIdx + 1} / 0{total}
            </span>
          </div>
        </div>

        <div className="h-4" />
      </div>
    </section>
  );
};

export default CaseStudiesSection;
