import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { WEBSITES } from '../../data/portfolioData';

export const WebsitesSection = () => {
  return (
    <section id="websites" className="relative w-full flex flex-col justify-between pt-20 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-10 md:px-14 overflow-hidden z-10 border-t border-white/5">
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
            Website & Application
          </h2>
          <p className="text-zinc-300 font-medium text-sm sm:text-lg mt-2">
            Selected Web Platforms, Portals & Brand Applications
          </p>
        </div>

        {/* 12 Browser Mockup Frames */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 my-auto">
          {WEBSITES.map((site, idx) => (
            <div
              key={`${site.name}-${idx}`}
              className="flex flex-col group transition-transform duration-300 hover:-translate-y-1.5 will-change-transform"
            >
              {/* Browser Window Frame */}
              <div className="rounded-2xl overflow-hidden border-2 border-zinc-800 bg-[#121212] shadow-2xl group-hover:border-[#F2E206]/70 transition-colors duration-200">
                {/* Browser Chrome Header */}
                <div className="bg-zinc-900 px-4 py-2.5 flex items-center gap-2 border-b border-zinc-800">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  <div className="ml-2 flex-1 bg-black/40 rounded-full h-4 px-3 flex items-center">
                    <span className="text-[9px] text-zinc-500 font-mono truncate">
                      https://{site.name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com
                    </span>
                  </div>
                </div>

                {/* Website Preview Image */}
                <div className="relative aspect-video overflow-hidden bg-zinc-950">
                  <img
                    src={site.image}
                    alt={`${site.name} Website`}
                    className="w-full h-full object-cover object-top filter brightness-95 group-hover:brightness-105 group-hover:scale-103 transition-transform duration-500 will-change-transform"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>

              {/* Title Underneath */}
              <h3 className="text-base sm:text-xl font-bold text-white font-headline text-center mt-2.5 sm:mt-3 group-hover:text-[#F2E206] transition-colors">
                {site.name}
              </h3>
            </div>
          ))}
        </div>

        <div className="h-6" />
      </div>
    </section>
  );
};

export default WebsitesSection;
