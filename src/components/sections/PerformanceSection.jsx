import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';

export const PerformanceSection = () => {
  return (
    <section id="performance" className="relative w-full flex flex-col justify-between pt-20 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-10 md:px-14 overflow-hidden z-10 border-t border-white/5">
      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-24 right-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>
      <div className="hidden sm:block absolute bottom-6 left-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col gap-6 sm:gap-10">
        {/* Title */}
        <div>
          <h2 className="text-[2.1rem] sm:text-6xl md:text-7xl font-extrabold text-[#F2E206] font-headline tracking-tight leading-tight">
            Performance Marketing
          </h2>
        </div>

        {/* 2-Column Content: Bullets on Left, Illustration on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
          {/* Bullets on Left */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <ul className="space-y-4 sm:space-y-8 text-lg sm:text-2xl md:text-3xl font-extrabold text-white font-headline leading-snug">
              <li className="flex items-start gap-4">
                <span className="w-3 h-3 rounded-full bg-white mt-3 shrink-0" />
                <span>Real estate</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-3 h-3 rounded-full bg-white mt-3 shrink-0" />
                <span>Lead gen for ev company</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-3 h-3 rounded-full bg-white mt-3 shrink-0" />
                <span>1000+ entrys for new yr party thriough adds</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-3 h-3 rounded-full bg-white mt-3 shrink-0" />
                <span>Table booking campaings</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-3 h-3 rounded-full bg-white mt-3 shrink-0" />
                <span>Add mission campagins</span>
              </li>
            </ul>
          </div>

          {/* White Line-Art Megaphone Presenter Illustration on Right */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-lg transition-transform duration-700 hover:scale-105">
              <img
                src="/assets/illustrations/performance_marketing_illustration.png"
                alt="Performance Marketing Illustration"
                className="w-full h-auto object-contain filter drop-shadow-[0_0_30px_rgba(255,255,255,0.15)]"
                loading="eager"
              />
            </div>
          </div>
        </div>

        <div className="h-6" />
      </div>
    </section>
  );
};

export default PerformanceSection;
