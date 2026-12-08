import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { WEBSITES } from '../../data/portfolioData';

export const WebsitesSection = () => {
  return (
    <section
      id="websites"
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
        {/* Heading */}
        <div>
          <h2 className="text-[2rem] sm:text-5xl md:text-[3.1rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em] leading-tight">
            Website &amp; Application
          </h2>
        </div>

        {/* Sharp Flat Website Screenshot Grid matching Pages 29-30 (no fake browser chrome bars) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 sm:gap-x-8 sm:gap-y-10 my-auto">
          {WEBSITES.map((site, idx) => {
            const hasTopLeftBracket = idx === 0 || idx === 6;
            const hasBottomRightBracket = idx === 5 || idx === 11;

            return (
              <div
                key={`${site.name}-${idx}`}
                className="relative flex flex-col group transition-transform duration-300 hover:-translate-y-1 will-change-transform"
              >
                <div className="relative">
                  {/* Solid Yellow L-Brackets on top-left & bottom-right cards of each 6-grid page */}
                  {hasTopLeftBracket && (
                    <div className="hidden sm:block absolute -top-2.5 -left-2.5 w-20 h-20 border-t-[8px] border-l-[8px] border-[#ECE006] z-0 pointer-events-none" />
                  )}
                  {hasBottomRightBracket && (
                    <div className="hidden sm:block absolute -bottom-2.5 -right-2.5 w-20 h-20 border-b-[8px] border-r-[8px] border-[#ECE006] z-0 pointer-events-none" />
                  )}

                  <div className="relative z-10 aspect-video overflow-hidden bg-black shadow-xl">
                    <img
                      src={site.image}
                      alt={`${site.name} Website`}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500 will-change-transform"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>

                {/* Clean Title Underneath (first 6 match Page-29, second 6 keep clear names cleanly styled) */}
                <h3 className="text-base sm:text-lg font-bold text-white font-display text-center mt-2.5 tracking-tight group-hover:text-[#ECE006] transition-colors">
                  {site.name}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WebsitesSection;
