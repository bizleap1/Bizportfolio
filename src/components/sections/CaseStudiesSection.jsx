import React, { useState, useEffect, useRef, useCallback } from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { CASE_STUDIES } from '../../data/portfolioData';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const AUTO_INTERVAL_MS = 4200;

export const CaseStudiesSection = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isShowcaseInView, setIsShowcaseInView] = useState(false);

  const stageWrapperRef = useRef(null);
  const stickyViewportRef = useRef(null);
  const lastScrolledIdxRef = useRef(-1);

  const total = CASE_STUDIES.length;

  const prevSlide = useCallback(() => {
    setCurrentIdx((prev) => (prev - 1 + total) % total);
  }, [total]);

  const nextSlide = useCallback(() => {
    setCurrentIdx((prev) => (prev + 1) % total);
  }, [total]);

  // Helper to scroll window smoothly to a specific section step inside the sticky track
  const jumpToCaseStudy = (idx) => {
    setCurrentIdx(idx);
    const wrapper = stageWrapperRef.current;
    if (!wrapper) return;
    const rect = wrapper.getBoundingClientRect();
    const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight);
    const wrapperTopDoc = window.scrollY + rect.top;
    const targetY = wrapperTopDoc + ((idx + 0.15) / total) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  // Detect when Case Studies stage is active on screen
  useEffect(() => {
    const target = stickyViewportRef.current;
    if (!target) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsShowcaseInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    obs.observe(target);
    return () => obs.disconnect();
  }, []);

  // Section-wise vertical scroll binding: scrolling down advances 01 -> 08 smoothly
  useEffect(() => {
    let rafId = null;
    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const wrapper = stageWrapperRef.current;
        if (!wrapper) return;
        const rect = wrapper.getBoundingClientRect();
        const scrollable = wrapper.offsetHeight - window.innerHeight;
        if (scrollable <= 0) return;

        // Only update from scroll while user is inside the sticky scroll range
        if (rect.top <= 40 && rect.bottom >= window.innerHeight - 40) {
          const progress = Math.min(0.9999, Math.max(0, -rect.top / scrollable));
          const stepIdx = Math.min(total - 1, Math.max(0, Math.floor(progress * total)));
          if (stepIdx !== lastScrolledIdxRef.current) {
            lastScrolledIdxRef.current = stepIdx;
            setCurrentIdx(stepIdx);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [total]);

  // Smooth Auto-Scroll timer while showcase is visible & unpaused
  useEffect(() => {
    if (!isShowcaseInView || isPaused) return;
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % total);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isShowcaseInView, isPaused, total]);

  return (
    <section
      id="case-studies"
      className="relative w-full bg-[#030303] flex flex-col overflow-x-clip z-10"
    >
      {/* Part 1: Full-Bleed Intro Cover ("Case Stud [magnifier] 's") matching Slide 12 */}
      <div className="relative w-full min-h-[82vh] sm:min-h-[88vh] py-28 sm:py-36 px-5 sm:px-10 md:px-14 flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 hero-grain opacity-40 pointer-events-none z-0" />

        {/* Top-Left Pastel Yellow & Slate-Blue Circles Motif */}
        <svg
          className="hidden sm:block absolute top-14 left-0 w-32 h-32 md:w-44 md:h-44 pointer-events-none z-10"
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
        <div className="hidden sm:block absolute top-24 right-6 md:right-12 z-20 pointer-events-none">
          <ZigzagMotif width={78} height={36} />
        </div>
        <div className="hidden sm:block absolute bottom-3 left-4 md:left-8 z-20 pointer-events-none">
          <ZigzagMotif width={74} height={34} />
        </div>

        {/* Center Title with Red Growth Magnifier */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center">
          <div className="flex items-center justify-center gap-0 flex-nowrap">
            <h2 className="text-[2.4rem] sm:text-6xl md:text-[4.5rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em] leading-none">
              Case Stud
            </h2>

            <div className="relative inline-flex items-center justify-center w-11 h-11 sm:w-20 sm:h-20 md:w-24 md:h-24 shrink-0 -ml-1 -mr-1">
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

            <span className="text-[2.4rem] sm:text-6xl md:text-[4.5rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em] leading-none">
              &apos;s
            </span>
          </div>

          {/* 5 Indicator Dots matching Cover Slide (click jumps into Showcase) */}
          <button
            type="button"
            onClick={() => jumpToCaseStudy(0)}
            className="flex items-center gap-2.5 mt-5 sm:mt-7 group cursor-pointer"
            aria-label="Scroll to case studies"
          >
            {[0, 1, 2, 3, 4].map((dot) => (
              <span
                key={dot}
                className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-zinc-400/80 group-hover:bg-[#F2E206] transition-colors"
              />
            ))}
          </button>
        </div>
      </div>

      {/* Part 2: Sticky Scroll-Driven + Auto-Scrolling Section-Wise Case Study Stage */}
      <div
        ref={stageWrapperRef}
        className="relative w-full md:h-[420vh]"
        id="case-studies-showcase"
      >
        <div
          ref={stickyViewportRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="md:sticky md:top-0 w-full min-h-[600px] sm:min-h-[640px] md:h-[100dvh] bg-[#030303] flex flex-col justify-between overflow-hidden border-t border-zinc-900/60"
        >
          {/* Horizontal Full-Width Sliding Track across all 8 Case Studies */}
          <div
            className="flex-1 flex w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{ transform: `translateX(-${currentIdx * 100}%)` }}
          >
            {CASE_STUDIES.map((cs, idx) => {
              const parenIndex = cs.category.indexOf('(');
              const mainCategory =
                parenIndex !== -1 ? cs.category.slice(0, parenIndex).trim() : cs.category;
              const cityCategory =
                parenIndex !== -1 ? cs.category.slice(parenIndex).trim() : '';

              return (
                <div
                  key={cs.id}
                  className="relative w-full shrink-0 h-full min-h-[560px] sm:min-h-[620px] flex flex-col justify-between bg-[#030303] overflow-hidden"
                >
                  <div className="absolute inset-0 hero-grain opacity-40 pointer-events-none z-0" />

                  {/* Atmospheric Background Image (Hotel Anantara, Lord of the Drinks) */}
                  {cs.bgType === 'image' && (
                    <div className="absolute inset-0 pointer-events-none z-0">
                      <img
                        src={cs.bgImage}
                        alt={cs.title}
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="w-full h-full object-cover opacity-45"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#030303]/85 via-[#030303]/50 to-[#030303]/65" />
                    </div>
                  )}

                  {/* Corner Zigzags safely clear of edge media */}
                  <div
                    className={`hidden sm:block absolute right-6 md:right-12 z-20 pointer-events-none ${
                      cs.id === 'tuli'
                        ? 'top-[43%]'
                        : cs.id === 'rasoi'
                        ? 'top-[76px] md:top-[82px]'
                        : 'top-20 md:top-24'
                    }`}
                  >
                    <ZigzagMotif width={74} height={34} />
                  </div>
                  <div className="hidden sm:block absolute bottom-2 left-2 md:left-4 z-20 pointer-events-none">
                    <ZigzagMotif width={70} height={32} />
                  </div>

                  {/* Tuli The Grand Edge Cutouts (top-right clear below floating navbar & bottom-left arch trios) */}
                  {cs.id === 'tuli' && (
                    <>
                      <img
                        src={cs.topImages}
                        alt="Tuli Culinary Showcase"
                        decoding="async"
                        className="hidden md:block absolute top-[88px] right-10 lg:right-20 w-[250px] lg:w-[325px] h-auto object-contain z-10 pointer-events-none"
                      />
                      <img
                        src={cs.bottomImages}
                        alt="Tuli Plating Showcase"
                        decoding="async"
                        className="hidden md:block absolute bottom-0 left-12 lg:left-24 w-[275px] lg:w-[355px] h-auto object-contain z-10 pointer-events-none"
                      />
                    </>
                  )}

                  {/* Rasoi Express Edge Phones (right main screen below top zigzag + bottom 4-phone strip) */}
                  {cs.id === 'rasoi' && (
                    <>
                      <img
                        src={cs.mainPhone}
                        alt="Rasoi Express App UI"
                        decoding="async"
                        className="hidden md:block absolute top-[54%] -translate-y-1/2 right-6 lg:right-12 w-40 lg:w-52 h-auto object-contain z-10 pointer-events-none drop-shadow-2xl"
                      />
                      <img
                        src={cs.bottomPhones}
                        alt="Rasoi Express Screens"
                        decoding="async"
                        className="hidden md:block absolute bottom-0 left-1/2 -translate-x-[54%] w-[330px] lg:w-[410px] h-auto object-contain z-10 pointer-events-none"
                      />
                    </>
                  )}

                  {/* Solar Ark Bottom-Right Panels (Clean Transparent RGBA) */}
                  {cs.id === 'solar_ark' && (
                    <img
                      src={cs.solarImage}
                      alt="Solar Ark Panels"
                      decoding="async"
                      className="hidden md:block absolute bottom-0 right-4 lg:right-12 w-72 lg:w-[430px] h-auto object-contain z-10 pointer-events-none"
                    />
                  )}

                  {/* Main Case Study Foreground Stage (with top navbar clearance) */}
                  <div className="relative z-20 flex-1 w-full max-w-[1400px] mx-auto flex flex-col justify-between pt-[82px] sm:pt-[92px] pb-16 sm:pb-20">
                    {/* Top-Left Category & Optional City */}
                    <div className="px-5 sm:px-10 md:px-14">
                      <h3 className="text-xl sm:text-3xl md:text-[2.2rem] font-bold text-[#F2E206] font-cover tracking-tight leading-none uppercase">
                        {mainCategory}
                      </h3>
                      {cityCategory && (
                        <p className="text-base sm:text-xl md:text-2xl font-bold text-white font-display mt-1 leading-tight">
                          {cityCategory}
                        </p>
                      )}
                    </div>

                    {/* Middle Row: Flush Left Yellow Ribbon + Circular Logo Ring | Headline + Red Line + Copy */}
                    <div
                      className={`relative w-full flex flex-col md:flex-row items-center gap-6 md:gap-12 my-auto ${
                        cs.id === 'rasoi' ? 'pt-2 pb-20 md:pb-28' : 'py-4 sm:py-6'
                      }`}
                    >
                      {/* Flush Yellow Ribbon + Seamless Circular Badge */}
                      <div className="relative self-start md:self-center flex items-center shrink-0">
                        <div className="w-10 sm:w-20 md:w-28 lg:w-32 h-[70px] sm:h-[104px] md:h-[120px] bg-[#ECE006]" />
                        <div className="relative z-10 -ml-3 sm:-ml-4 w-36 h-36 sm:w-52 sm:h-52 md:w-64 md:h-64 rounded-full overflow-hidden flex items-center justify-center shrink-0">
                          <img
                            src={cs.logo}
                            alt={cs.category}
                            decoding="async"
                            className="w-full h-full object-contain rounded-full"
                          />
                        </div>
                      </div>

                      {/* Right: Headline, Thin Red Rule & Paragraph */}
                      <div
                        className={`flex-1 px-5 sm:px-8 md:px-0 text-left ${
                          cs.id === 'rasoi' ? 'max-w-lg lg:max-w-xl md:pr-44 lg:pr-52' : 'max-w-xl'
                        }`}
                      >
                        <h4 className="text-xl sm:text-3xl md:text-[2.15rem] font-bold text-white font-cover leading-[1.15] tracking-tight">
                          {cs.title}
                        </h4>
                        <div className="w-40 sm:w-60 h-[2px] bg-[#E52E2E] mt-2 mb-3.5" />
                        <p className="text-zinc-200 text-sm sm:text-base md:text-[1.05rem] leading-[1.52] font-normal font-display">
                          {cs.description}
                        </p>

                        {/* Mobile inline preview imagery (< md) */}
                        {cs.id === 'tuli' && (
                          <div className="md:hidden mt-4 flex items-center gap-3">
                            <img
                              src={cs.topImages}
                              alt="Tuli Food"
                              className="h-20 object-contain"
                            />
                            <img
                              src={cs.bottomImages}
                              alt="Tuli Dishes"
                              className="h-20 object-contain"
                            />
                          </div>
                        )}
                        {cs.id === 'rasoi' && (
                          <div className="md:hidden mt-4 flex items-center gap-3">
                            <img
                              src={cs.bottomPhones}
                              alt="Rasoi Screens"
                              className="h-20 object-contain"
                            />
                          </div>
                        )}
                        {cs.id === 'solar_ark' && (
                          <div className="md:hidden mt-4">
                            <img
                              src={cs.solarImage}
                              alt="Solar Panels"
                              className="h-24 object-contain"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Navigation Bar + Auto-Scroll Progress Cue */}
          <div className="relative z-30 w-full px-5 sm:px-10 md:px-14 pb-4 sm:pb-5 flex items-center justify-between gap-3 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-zinc-700 bg-black/85 text-white hover:border-[#F2E206] hover:text-[#F2E206] flex items-center justify-center transition-colors"
                aria-label="Previous case study"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-zinc-700 bg-black/85 text-white hover:border-[#F2E206] hover:text-[#F2E206] flex items-center justify-center transition-colors"
                aria-label="Next case study"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-1">
              {CASE_STUDIES.map((cs, idx) => (
                <button
                  type="button"
                  key={cs.id}
                  onClick={() => jumpToCaseStudy(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentIdx
                      ? 'w-7 sm:w-8 bg-[#F2E206]'
                      : 'w-2 bg-zinc-700 hover:bg-zinc-500'
                  }`}
                  aria-label={`View ${cs.category}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <span className="hidden sm:inline-block text-[10px] uppercase tracking-widest text-zinc-400">
                {isPaused ? 'Paused' : 'Auto / Scroll'}
              </span>
              <span className="text-zinc-300 text-xs font-mono">
                0{currentIdx + 1} / 0{total}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
