import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { TEAM_FOUNDERS, TEAM_MEMBERS } from '../../data/portfolioData';

export const TeamSection = () => {
  return (
    <section
      id="team"
      className="relative w-full bg-[#040404] flex flex-col justify-between pt-20 sm:pt-24 pb-20 sm:pb-24 px-5 sm:px-10 md:px-14 overflow-x-clip z-10"
    >
      <div className="absolute inset-0 hero-grain opacity-75 pointer-events-none z-0" />

      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-20 sm:top-24 right-6 md:right-12 z-20 pointer-events-none">
        <ZigzagMotif width={78} height={36} />
      </div>
      <div className="hidden sm:block absolute bottom-2 left-4 md:left-8 z-20 pointer-events-none">
        <ZigzagMotif width={74} height={34} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-10 sm:gap-14">
        {/* Heading */}
        <div>
          <h2 className="text-4xl sm:text-5xl md:text-[3.1rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em]">
            Our Team
          </h2>
        </div>

        {/* Row 1: Co-Founders — Clean Borderless Circles + Name & Role Only */}
        <div className="grid grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto w-full gap-10 sm:gap-16">
          {TEAM_FOUNDERS.map((founder) => (
            <div
              key={founder.name}
              className="flex flex-col items-center text-center group"
            >
              <div className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full overflow-hidden ring-2 ring-[#ECE006]/90 mb-4 transition-transform duration-300 group-hover:scale-105 will-change-transform bg-black">
                <img
                  src={founder.photo}
                  alt={`${founder.name} - ${founder.role}`}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-[#ECE006] font-display tracking-tight">
                {founder.name}
              </h3>
              <p className="text-xs sm:text-sm text-white font-normal mt-0.5 font-display">
                {founder.role}
              </p>
            </div>
          ))}
        </div>

        {/* Row 2 & 3: Core Team — Clean Circles + Name & Role Only (4x2 Grid) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 max-w-6xl mx-auto w-full gap-x-6 gap-y-10 sm:gap-x-10 sm:gap-y-12">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.name}
              className="flex flex-col items-center text-center group"
            >
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full overflow-hidden ring-1 ring-white/20 mb-3.5 sm:mb-4 transition-transform duration-300 group-hover:scale-105 will-change-transform bg-white">
                <img
                  src={member.photo}
                  alt={`${member.name} - ${member.role}`}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <h3 className="text-sm sm:text-base font-medium text-[#ECE006] font-display tracking-tight leading-snug">
                {member.name}
              </h3>
              <p className="text-[11px] sm:text-xs text-zinc-200 font-normal mt-0.5 leading-snug font-display">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
