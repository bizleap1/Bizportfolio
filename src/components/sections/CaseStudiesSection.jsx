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

  // Split category string into main uppercase label and optional "(City)" subtitle
  const parenIndex = current.category.indexOf('(');
  const mainCategory =
    parenIndex !== -1 ? current.category.slice(0, parenIndex).trim() : current.category;
  const cityCategory = parenIndex !== -1 ? current.category.slice(parenIndex).trim() : '';

  return (
    <section
      id="case-studies"
      className="relative w-full bg-[#030303] flex flex-col overflow-hidden z-10"
    >
      {/* Part 1: Full-Bleed Intro Cover ("Case Stud [magnifier] 's") matching Slide 1:1 */}
      <div className="relative w-full py-24 sm:py-32 px-5 sm:px-10 md:px-14 flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 hero-grain opacity-40 pointer-events-none z-0" />

        {/* Top-Left Pastel Yellow & Slate-Blue Circles Motif */}
        <svg
          className="hidden sm:block absolute top-14 left-0 w-32 h-32 md:w-40 md:h-40 pointer-events-none z-10"
          viewBox="0 0 180 180"
          fill="none"
        >
          <circle cx="80" cy="20" r="64" fill="#6F869F" fillOpacity="0.85" />
          <circle cx="15" cy="18" r="46" fill="#CBD5E1" fillOpacity="0.9" />
          <circle cx="145" cy="22" r="22" fill="#ECE006" />
          <circle cx="10" cy="88" r="44" fill="#ECE006" />
          <circle cx="28" cy="122" r="52" stroke="#6F869F" strokeWidth="2.5" />
          <circle cx="102" cy="70" r="24" stroke="#E2E8F0" strokeWidth="3.5" />
        </svg>

        {/* Top-Right & Bottom-Left Corner Zigzags */}
        <div className="hidden sm:block absolute top-20 sm:top-24 right-6 md:right-12 z-20 pointer-events-none">
          <ZigzagMotif width={78} height={36} />
        </div>
        <div className="hidden sm:block absolute bottom-2 left-4 md:left-8 z-20 pointer-events-none">
          <ZigzagMotif width={74} height={34} />
        </div>

        {/* Center Title with Red Growth Magnifier */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center">
          <div className="flex items-center justify-center gap-1 sm:gap-2 flex-nowrap">
            <h2 className="text-[2.35rem] sm:text-6xl md:text-[4.5rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em] leading-none">
              Case Stud
            </h2>

            <div className="relative inline-flex items-center justify-center w-11 h-11 sm:w-20 sm:h-20 md:w-24 md:h-24 shrink-0 -mx-0.5 sm:mx-0">
              <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                <circle cx="48" cy="44" r="26" stroke="#E52E2E" strokeWidth="7" />
                <line
                  x1="31"
                  y1="65"
                  x2="13"
                  y2="87"
                  stroke="#E52E2E"
                  strokeWidth="11"
                  strokeLinecap="round"
                />
                <polyline
                  points="29,51 40,40 49,47 61,35 70,43 87,26"
                  stroke="#E52E2E"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="30" cy="50" r="3" fill="#E52E2E" />
                <circle cx="40" cy="40" r="3" fill="#E52E2E" />
                <circle cx="49" cy="47" r="3" fill="#E52E2E" />
                <circle cx="61" cy="35" r="3" fill="#E52E2E" />
                <circle cx="70" cy="43" r="3" fill="#E52E2E" />
                <polyline
                  points="76,26 87,26 87,37"
                  stroke="#E52E2E"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <span className="text-[2.35rem] sm:text-6xl md:text-[4.5rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em] leading-none">
              &apos;s
            </span>
          </div>

          {/* 5 Indicator Dots below title */}
          <div className="flex items-center gap-2.5 mt-4 sm:mt-6">
            {[0, 1, 2, 3, 4].map((dot) => (
              <span
                key={dot}
                className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-zinc-400/80"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Part 2: Full-Width Case Study Slide Stage */}
      <div className="relative w-full min-h-[540px] sm:min-h-[600px] md:min-h-[640px] bg-[#030303] flex flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 hero-grain opacity-40 pointer-events-none z-0" />

        {/* Atmospheric Background Image (Hotel Anantara, Lord of the Drinks) */}
        {current.bgType === 'image' && (
          <div className="absolute inset-0 pointer-events-none z-0">
            <img
              src={current.bgImage}
              alt={current.title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black/75" />
          </div>
        )}

        {/* Corner Zigzags on active slide */}
        <div className="hidden sm:block absolute top-10 right-6 md:right-12 z-20 pointer-events-none">
          <ZigzagMotif width={78} height={36} />
        </div>
        <div className="hidden sm:block absolute -bottom-2 left-4 md:left-8 z-20 pointer-events-none">
          <ZigzagMotif width={74} height={34} />
        </div>

        {/* Tuli The Grand Edge Cutouts (top-right & bottom-left arch trios) */}
        {current.id === 'tuli' && (
          <>
            <img
              src={current.topImages}
              alt="Tuli Culinary Showcase"
              decoding="async"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 90%, 91% 100%, 0 100%)' }}
              className="hidden md:block absolute top-0 right-16 lg:right-24 w-[310px] lg:w-[390px] h-auto object-contain z-10 pointer-events-none"
            />
            <img
              src={current.bottomImages}
              alt="Tuli Plating Showcase"
              decoding="async"
              className="hidden md:block absolute bottom-0 left-8 lg:left-24 w-[310px] lg:w-[390px] h-auto object-contain z-10 pointer-events-none"
            />
          </>
        )}

        {/* Rasoi Express Edge Phones (right main screen + bottom 4-phone strip) */}
        {current.id === 'rasoi' && (
          <>
            <img
              src={current.mainPhone}
              alt="Rasoi Express App UI"
              decoding="async"
              className="hidden md:block absolute top-14 lg:top-16 right-8 lg:right-14 w-44 lg:w-56 h-auto object-contain z-10 pointer-events-none drop-shadow-2xl"
            />
            <img
              src={current.bottomPhones}
              alt="Rasoi Express Screens"
              decoding="async"
              className="hidden md:block absolute bottom-0 left-1/2 -translate-x-[58%] w-[360px] lg:w-[430px] h-auto object-contain z-10 pointer-events-none"
            />
          </>
        )}

        {/* Solar Ark Bottom-Right Panels */}
        {current.id === 'solar_ark' && (
          <img
            src={current.solarImage}
            alt="Solar Ark Panels"
            decoding="async"
            className="hidden md:block absolute bottom-0 right-4 lg:right-12 w-72 lg:w-[440px] h-auto object-contain mix-blend-lighten z-10 pointer-events-none"
          />
        )}

        {/* Main Case Study Foreground Stage */}
        <div className="relative z-20 flex-1 w-full max-w-[1400px] mx-auto flex flex-col justify-between pt-10 sm:pt-14 pb-20">
          {/* Top-Left Category & Optional City */}
          <div className="px-5 sm:px-10 md:px-14">
            <h3 className="text-2xl sm:text-3xl md:text-[2.25rem] font-bold text-[#F2E206] font-cover tracking-tight leading-none uppercase">
              {mainCategory}
            </h3>
            {cityCategory && (
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-white font-display mt-1 leading-tight">
                {cityCategory}
              </p>
            )}
          </div>

          {/* Middle Row: Flush Left Yellow Ribbon + Circular Logo  |  Right Heading + Red Line + Copy */}
          <div className="relative w-full flex flex-col md:flex-row items-center gap-8 md:gap-12 my-auto py-8">
            {/* Left: Yellow Strip Extending From Screen Edge + Native Yellow-Ring Emblem */}
            <div className="relative self-start md:self-center flex items-center shrink-0">
              <div className="w-12 sm:w-20 md:w-28 h-[76px] sm:h-[108px] md:h-[124px] bg-[#ECE006]" />
              <div className="relative -ml-2 sm:-ml-3 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 flex items-center justify-center">
                <img
                  src={current.logo}
                  alt={current.category}
                  decoding="async"
                  className="w-full h-full object-contain mix-blend-lighten"
                />
              </div>
            </div>

            {/* Right: Headline, Thin Red Rule & Paragraph */}
            <div className="flex-1 max-w-xl px-5 sm:px-8 md:px-0 text-left">
              <h4 className="text-2xl sm:text-3xl md:text-[2.2rem] font-bold text-white font-cover leading-[1.15] tracking-tight">
                {current.title}
              </h4>
              <div className="w-40 sm:w-60 h-[2px] bg-[#E52E2E] mt-2 mb-4" />
              <p className="text-zinc-200 text-sm sm:text-base md:text-[1.08rem] leading-[1.5] font-normal font-display">
                {current.description}
              </p>

              {/* Mobile inline extra preview images (< md) */}
              {current.id === 'tuli' && (
                <div className="md:hidden mt-5 flex items-center gap-3">
                  <img
                    src={current.topImages}
                    alt="Tuli Food"
                    className="h-20 object-contain rounded-lg"
                  />
                  <img
                    src={current.bottomImages}
                    alt="Tuli Dishes"
                    className="h-20 object-contain rounded-lg"
                  />
                </div>
              )}
              {current.id === 'rasoi' && (
                <div className="md:hidden mt-5 flex items-center gap-4">
                  <img
                    src={current.bottomPhones}
                    alt="Rasoi Screens"
                    className="h-20 object-contain"
                  />
                </div>
              )}
              {current.id === 'solar_ark' && (
                <div className="md:hidden mt-5">
                  <img
                    src={current.solarImage}
                    alt="Solar Panels"
                    className="h-24 object-contain mix-blend-lighten"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Floating Minimal Carousel Switcher Bar */}
        <div className="relative z-30 w-full px-5 sm:px-10 md:px-14 pb-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              onClick={prevSlide}
              className="w-9 h-9 rounded-full border border-zinc-700 bg-black/80 text-white hover:border-[#F2E206] hover:text-[#F2E206] flex items-center justify-center transition-colors"
              aria-label="Previous case study"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              className="w-9 h-9 rounded-full border border-zinc-700 bg-black/80 text-white hover:border-[#F2E206] hover:text-[#F2E206] flex items-center justify-center transition-colors"
              aria-label="Next case study"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {CASE_STUDIES.map((cs, idx) => (
              <button
                key={cs.id}
                onClick={() => setCurrentIdx(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentIdx
                    ? 'w-7 bg-[#F2E206]'
                    : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                }`}
                aria-label={`Go to case study ${idx + 1}`}
              />
            ))}
          </div>

          <span className="text-zinc-400 text-xs font-mono shrink-0">
            0{currentIdx + 1} / 0{total}
          </span>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
