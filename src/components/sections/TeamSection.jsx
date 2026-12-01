import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { TEAM_MEMBERS } from '../../data/portfolioData';

export const TeamSection = () => {
  return (
    <section id="team" className="relative w-full flex flex-col justify-between pt-20 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-10 md:px-14 overflow-hidden z-10 border-t border-white/5">
      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-24 right-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>
      <div className="hidden sm:block absolute bottom-6 left-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col gap-8 sm:gap-12">
        {/* Title */}
        <div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#F2E206] font-headline tracking-tight">
            Our Team
          </h2>
        </div>

        {/* Leadership Headshots Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 max-w-4xl mx-auto w-full gap-8 sm:gap-12 my-auto py-2 sm:py-4">
          {TEAM_MEMBERS.map((member, idx) => (
            <div
              key={`${member.name}-${idx}`}
              className="flex flex-col items-center text-center group cursor-default"
            >
              {/* Circular Headshot Frame */}
              <div className="relative w-36 h-36 sm:w-40 sm:h-40 md:w-44 md:h-44 rounded-full overflow-hidden border-2 border-zinc-800 bg-[#0E0E0E] group-hover:border-[#F2E206] transition-transform duration-300 shadow-xl group-hover:shadow-[0_0_25px_rgba(242,226,6,0.25)] group-hover:scale-105 will-change-transform mb-3.5 sm:mb-4">
                <img
                  src={member.photo}
                  alt={`${member.name} - ${member.role}`}
                  className="w-full h-full object-cover object-top filter brightness-95 group-hover:brightness-105 transition-opacity duration-300"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Member Name in Yellow */}
              <h3 className="text-base sm:text-lg font-extrabold text-[#F2E206] font-headline tracking-wide">
                {member.name}
              </h3>

              {/* Member Designation in White */}
              <p className="text-xs sm:text-sm text-white font-medium mt-0.5 font-sans">
                {member.role}
              </p>
            </div>
          ))}
        </div>

        <div className="h-6" />
      </div>
    </section>
  );
};

export default TeamSection;
