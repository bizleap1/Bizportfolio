import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { TEAM_MEMBERS } from '../../data/portfolioData';

export const TeamSection = () => {
  return (
    <section
      id="team"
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

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-10 sm:gap-14">
        {/* Title */}
        <div>
          <h2 className="text-4xl sm:text-5xl md:text-[3.1rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em]">
            Our Team
          </h2>
        </div>

        {/* Clean Borderless Circular Headshots Grid matching Page-21 */}
        <div className="grid grid-cols-1 sm:grid-cols-3 max-w-5xl mx-auto w-full gap-10 sm:gap-12 my-auto py-4">
          {TEAM_MEMBERS.map((member, idx) => (
            <div
              key={`${member.name}-${idx}`}
              className="flex flex-col items-center text-center group"
            >
              <div className="relative w-40 h-40 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full overflow-hidden mb-3.5 sm:mb-4 transition-transform duration-300 group-hover:scale-105 will-change-transform">
                <img
                  src={member.photo}
                  alt={`${member.name} - ${member.role}`}
                  className="w-full h-full object-cover object-top mix-blend-lighten"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <h3 className="text-base sm:text-lg font-medium text-[#ECE006] font-display tracking-tight">
                {member.name}
              </h3>
              <p className="text-xs sm:text-sm text-white font-normal mt-0.5 font-display">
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
