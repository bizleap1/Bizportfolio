import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';

export const PerformanceSection = () => {
  return (
    <section
      id="performance"
      className="relative w-full bg-[#040404] flex flex-col justify-between pt-20 sm:pt-24 pb-16 sm:pb-24 px-5 sm:px-10 md:px-14 overflow-hidden z-10"
    >
      <div className="absolute inset-0 hero-grain opacity-75 pointer-events-none z-0" />

      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-20 sm:top-24 right-6 md:right-12 z-20 pointer-events-none">
        <ZigzagMotif width={78} height={36} />
      </div>
      <div className="hidden sm:block absolute -bottom-2 left-4 md:left-8 z-20 pointer-events-none">
        <ZigzagMotif width={74} height={34} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-8 sm:gap-10">
        {/* Title */}
        <div>
          <h2 className="text-[2rem] sm:text-5xl md:text-[3.1rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em] leading-tight">
            Performance Marketing
          </h2>
        </div>

        {/* Left Bullets + Right Line-Art Illustration (Page-31) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center my-auto">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <ul className="space-y-4 sm:space-y-6 text-lg sm:text-2xl md:text-[1.6rem] font-normal text-white font-display leading-snug">
              <li className="flex items-start gap-3.5">
                <span className="w-2 h-2 rounded-full bg-white mt-3 shrink-0" />
                <span>Real estate</span>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="w-2 h-2 rounded-full bg-white mt-3 shrink-0" />
                <span>Lead gen for ev company</span>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="w-2 h-2 rounded-full bg-white mt-3 shrink-0" />
                <span>1000+ entrys for new yr party thriough adds</span>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="w-2 h-2 rounded-full bg-white mt-3 shrink-0" />
                <span>Table booking campaings</span>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="w-2 h-2 rounded-full bg-white mt-3 shrink-0" />
                <span>Add mission campagins</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 flex items-center justify-center">
            <img
              src="/assets/illustrations/performance_marketing_illustration.png"
              alt="Performance Marketing Illustration"
              className="w-full max-w-lg h-auto object-contain mix-blend-lighten"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerformanceSection;
