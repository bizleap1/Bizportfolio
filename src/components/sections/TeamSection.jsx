import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { TEAM_FOUNDERS, TEAM_MEMBERS } from '../../data/portfolioData';
import { Linkedin } from 'lucide-react';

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

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-10 sm:gap-12">
        {/* Heading */}
        <div>
          <h2 className="text-4xl sm:text-5xl md:text-[3.1rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em]">
            Our Team
          </h2>
        </div>

        {/* Row 1: Co-Founders (2 Cards with Gold Ring + Tagline matching reference Image 5) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto w-full gap-6 sm:gap-8">
          {TEAM_FOUNDERS.map((founder) => (
            <div
              key={founder.name}
              className="bg-[#161618]/95 border border-zinc-800/90 hover:border-[#E5A922]/60 rounded-2xl px-6 py-8 flex flex-col items-center text-center transition-all duration-300 shadow-xl group"
            >
              <div className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full overflow-hidden ring-[2.5px] ring-[#E5A922] mb-5 transition-transform duration-300 group-hover:scale-105 will-change-transform bg-black">
                <img
                  src={founder.photo}
                  alt={`${founder.name} - ${founder.role}`}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <h3 className="text-2xl font-bold text-white font-serifDisplay tracking-tight">
                {founder.name}
              </h3>
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#E5A922] mt-1.5 font-display">
                {founder.role}
              </p>
              <p className="text-xs text-zinc-400 font-display mt-3 leading-relaxed max-w-[250px]">
                {founder.tagline}
              </p>
            </div>
          ))}
        </div>

        {/* Row 2 & 3: Core Team Members (8 Cards in clean 4-column symmetrical grid matching Images 2-4) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 w-full">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.name}
              className="bg-[#161618]/95 border border-zinc-800/90 hover:border-zinc-600 rounded-2xl px-5 py-7 flex flex-col items-center justify-between text-center transition-all duration-300 shadow-lg group"
            >
              <div className="flex flex-col items-center w-full">
                <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden ring-1 ring-white/25 mb-5 transition-transform duration-300 group-hover:scale-105 will-change-transform bg-white">
                  <img
                    src={member.photo}
                    alt={`${member.name} - ${member.role}`}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <h3 className="text-lg sm:text-[1.2rem] font-bold text-white font-serifDisplay leading-snug">
                  {member.name}
                </h3>
                <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.11em] uppercase text-[#D89B22] mt-1.5 leading-snug font-display">
                  {member.role}
                </p>
              </div>

              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-1.5 text-[10px] tracking-[0.14em] uppercase text-zinc-400 hover:text-white transition-colors font-semibold font-display"
                aria-label={`Connect with ${member.name}`}
              >
                <Linkedin className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>CONNECT</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
