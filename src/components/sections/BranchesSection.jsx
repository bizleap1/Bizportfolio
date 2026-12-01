import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { MapPin } from 'lucide-react';
import { BRANCHES } from '../../data/portfolioData';

export const BranchesSection = () => {
  return (
    <section id="branches" className="relative w-full flex flex-col justify-between pt-20 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-10 md:px-14 overflow-hidden z-10 border-t border-white/5">
      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-24 right-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>
      <div className="hidden sm:block absolute bottom-6 left-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col gap-6 sm:gap-10">
        {/* Clean Section Heading matching portfolio typography */}
        <div className="z-20">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-zinc-400 font-semibold mb-2">
            <MapPin className="w-3.5 h-3.5 text-[#F2E206]" />
            <span>3 Cities · India</span>
          </div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#F2E206] font-headline tracking-tight leading-none">
            Our Branches
          </h2>
        </div>

        {/* 3-Way Split Images Container */}
        <div className="relative w-full flex flex-col md:flex-row items-stretch justify-center gap-4 md:gap-0 rounded-2xl sm:rounded-3xl overflow-hidden border border-zinc-800/80 shadow-2xl">
          {BRANCHES.map((branch) => (
            <div
              key={branch.id}
              className="relative flex-1 min-h-[260px] sm:min-h-[380px] md:min-h-[500px] overflow-hidden group rounded-2xl md:rounded-none border border-zinc-800/60 md:border-0 md:border-r md:last:border-none"
            >
              {/* Background Image with Hover Zoom */}
              <img
                src={branch.image}
                alt={`${branch.name} Branch - ${branch.description}`}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
                loading="eager"
                decoding="async"
              />
              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/25 group-hover:from-black/85 transition-colors duration-300" />

              {/* City Pin and Label at Bottom */}
              <div className="relative mt-auto h-full flex flex-col items-center justify-end text-center z-10 px-4 pb-6 md:pb-16 pt-28 md:pt-40">
                <div className="w-11 h-11 rounded-full bg-[#F2E206] text-black flex items-center justify-center mb-2 shadow-xl transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-110">
                  <MapPin className="w-5 h-5 fill-black text-black" />
                </div>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-wide font-headline drop-shadow-lg">
                  {branch.name}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 font-medium mt-1 uppercase tracking-widest">
                  {branch.description}
                </p>
              </div>
            </div>
          ))}

          {/* Yellow Dashed Connector Line Flowing Cleanly Below Branch Labels */}
          <div className="hidden md:block absolute bottom-3 inset-x-0 pointer-events-none z-20">
            <svg className="w-full h-10" viewBox="0 0 1000 40" fill="none" preserveAspectRatio="none">
              <path
                d="M 166.67 12 Q 333.33 36, 500 12 Q 666.67 36, 833.33 12"
                stroke="#F2E206"
                strokeWidth="3"
                strokeDasharray="8 8"
                strokeLinecap="round"
                className="opacity-85"
              />
              <circle cx="166.67" cy="12" r="5" fill="#F2E206" />
              <circle cx="500" cy="12" r="5" fill="#F2E206" />
              <circle cx="833.33" cy="12" r="5" fill="#F2E206" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BranchesSection;
