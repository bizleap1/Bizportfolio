import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';

export const SocialDeepDiveSection = () => {
  return (
    <section
      id="social-deepdive"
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

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-10 my-auto py-2">
        {/* Left Column: Heading and Clean Bullet List (1:1 matching Slide) */}
        <div className="w-full lg:w-[52%] flex flex-col justify-center">
          <h2 className="text-[2rem] sm:text-5xl md:text-[3.1rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em] mb-6 sm:mb-9 leading-tight">
            Social-Media Marketing
          </h2>

          <ul className="space-y-4 sm:space-y-5 text-base sm:text-xl md:text-[1.42rem] font-normal text-white font-display leading-[1.35]">
            <li className="flex items-start gap-3.5">
              <span className="w-2 h-2 rounded-full bg-white mt-2.5 shrink-0" />
              <span>
                <span className="text-[#ECE006]">Build, grow &amp; engage brand</span>{" "}
                audience online
              </span>
            </li>

            <li className="flex items-start gap-3.5">
              <span className="w-2 h-2 rounded-full bg-white mt-2.5 shrink-0" />
              <span>
                <span className="text-[#ECE006]">Platforms:</span> Instagram, Facebook,
                LinkedIn, X, YouTube
              </span>
            </li>

            <li className="flex items-start gap-3.5">
              <span className="w-2 h-2 rounded-full bg-white mt-2.5 shrink-0" />
              <span>
                <span className="text-[#ECE006]">Services:</span> Strategy, Content
                Creation, Ads, Community Management
              </span>
            </li>

            <li className="flex items-start gap-3.5">
              <span className="w-2 h-2 rounded-full bg-white mt-2.5 shrink-0" />
              <span>
                <span className="text-[#ECE006]">Focus:</span> Awareness, Leads,
                Conversions
              </span>
            </li>

            <li className="flex items-start gap-3.5">
              <span className="w-2 h-2 rounded-full bg-white mt-2.5 shrink-0" />
              <span>
                <span className="text-[#ECE006]">Approach:</span> Data insights +
                Creative storytelling
              </span>
            </li>
          </ul>
        </div>

        {/* Right Column: Dual Level iPhone Hardware Mockups (no outer wrapper boxes or vertical stagger) */}
        <div className="w-full lg:w-[48%] flex items-center justify-center gap-3 sm:gap-5 relative">
          <img
            src="/assets/social/phone_lord_drinks.png"
            alt="Lord of the Drinks Nagpur Instagram Feed"
            className="w-[47%] max-w-[200px] sm:max-w-none sm:w-56 md:w-64 h-auto object-contain mix-blend-lighten transition-transform duration-300 hover:-translate-y-1.5 will-change-transform"
            loading="lazy"
            decoding="async"
          />

          <img
            src="/assets/social/phone_tunwal.png"
            alt="Tunwal e-Motors Instagram Feed"
            className="w-[47%] max-w-[200px] sm:max-w-none sm:w-56 md:w-64 h-auto object-contain mix-blend-lighten transition-transform duration-300 hover:-translate-y-1.5 will-change-transform"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
};

export default SocialDeepDiveSection;
