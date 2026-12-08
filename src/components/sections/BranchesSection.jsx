import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { BRANCHES } from '../../data/portfolioData';

const YellowTeardropPin = ({ className = "" }) => (
  <svg
    viewBox="0 0 40 52"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)] ${className}`}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M20 0C8.954 0 0 8.954 0 20c0 13.75 17.5 30.2 18.245 30.892a2.55 2.55 0 003.51 0C22.5 50.2 40 33.75 40 20 40 8.954 31.046 0 20 0zm0 28a8 8 0 100-16 8 8 0 000 16z"
      fill="#ECE006"
    />
  </svg>
);

export const BranchesSection = () => {
  return (
    <section
      id="branches"
      className="relative w-full min-h-[100svh] md:min-h-[720px] md:h-screen bg-[#030303] overflow-hidden z-10"
    >
      {/* Top-Left Skewed Yellow Slashes + Parallelogram Badge ("// [ Our Branches ]") */}
      <div className="absolute top-20 sm:top-24 left-3 sm:left-6 md:left-7 z-30 flex items-stretch gap-1.5 sm:gap-2 select-none">
        <span className="w-1.5 sm:w-2 bg-[#ECE006] -skew-x-[26deg] block" />
        <span className="w-1.5 sm:w-2 bg-[#ECE006] -skew-x-[26deg] block" />
        <div className="bg-[#ECE006] -skew-x-[26deg] px-4 sm:px-6 py-0.5 sm:py-1 shadow-lg">
          <h2 className="skew-x-[26deg] text-lg sm:text-2xl md:text-[1.85rem] font-extrabold text-[#0A0A0A] font-display tracking-tight leading-tight whitespace-nowrap">
            Our Branches
          </h2>
        </div>
      </div>

      {/* Top-Right Zigzag Motif over Mumbai Sky */}
      <div className="hidden sm:block absolute top-24 right-6 md:right-12 z-30 pointer-events-none">
        <ZigzagMotif width={78} height={36} />
      </div>

      {/* Bottom-Left Peeking Zigzag Motif */}
      <div className="hidden md:block absolute -bottom-3 left-4 lg:left-6 z-30 pointer-events-none">
        <ZigzagMotif width={74} height={34} />
      </div>

      {/* Full-Bleed 3-Split Branch Panels */}
      <div className="relative w-full h-full grid grid-cols-1 md:grid-cols-3 gap-0">
        {BRANCHES.map((branch) => (
          <div
            key={branch.id}
            className={`relative w-full ${
              branch.id === 'nagpur' ? 'h-[450px] sm:h-[480px]' : 'h-[360px] sm:h-[420px]'
            } md:h-full overflow-hidden group`}
          >
            <img
              src={branch.image}
              alt={branch.name}
              loading="eager"
              decoding="async"
              className={`w-full h-full object-cover ${
                branch.id === 'nagpur' ? 'object-top' : 'object-center'
              } transition-transform duration-700 ease-out group-hover:scale-[1.03] will-change-transform`}
            />
            {/* Subtle bottom vignette matching slide depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15 pointer-events-none" />

            {/* Mobile Pin + City Overlay */}
            <div className="md:hidden absolute bottom-7 inset-x-0 flex flex-col items-center z-20 pointer-events-none">
              <YellowTeardropPin className="w-9 h-12 mb-1" />
              <span className="text-3xl font-extrabold text-white font-display tracking-tight drop-shadow-[0_3px_10px_rgba(0,0,0,0.85)]">
                {branch.name}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Overlay: Wavy Yellow Dashed Route + Aligned Pins & Tilted City Labels */}
      <div className="hidden md:block absolute inset-x-0 bottom-0 h-[215px] pointer-events-none z-20">
        {/* Continuous Smooth Sine-Wave Yellow Dashed Connector across all 3 columns */}
        <svg
          className="absolute inset-x-0 bottom-2 w-full h-[145px]"
          viewBox="0 0 1200 145"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M 124 118 C 195 118, 225 58, 286 58 C 348 58, 372 116, 434 116 C 505 116, 540 58, 600 58 C 660 58, 695 116, 766 116 C 828 116, 852 58, 914 58 C 975 58, 1005 118, 1068 118"
            stroke="#ECE006"
            strokeWidth="2.8"
            strokeDasharray="8 9"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          {/* 3 Anchor Dots sitting cleanly BELOW Nagpur, Pune, and Mumbai */}
          <ellipse cx="124" cy="118" rx="9" ry="4" fill="#ECE006" />
          <circle cx="600" cy="58" r="6" fill="#ECE006" />
          <ellipse cx="1068" cy="118" rx="9" ry="4" fill="#ECE006" />
        </svg>

        {/* Nagpur Pin & Counter-Clockwise Tilted Label directly above dot x=10.3% (124/1200) */}
        <div className="absolute left-[10.3%] bottom-[44px] -translate-x-1/2 flex flex-col items-center">
          <YellowTeardropPin className="w-10 h-[52px] mb-1 -ml-4" />
          <span className="-rotate-[11deg] text-[1.95rem] lg:text-[2.25rem] font-extrabold text-white font-display tracking-tight leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
            Nagpur
          </span>
        </div>

        {/* Pune Pin & Level Label directly above crest dot x=50% (600/1200) */}
        <div className="absolute left-[50%] bottom-[103px] -translate-x-1/2 flex flex-col items-center">
          <YellowTeardropPin className="w-10 h-[52px] mb-1.5" />
          <span className="text-[1.95rem] lg:text-[2.25rem] font-extrabold text-white font-display tracking-tight leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
            Pune
          </span>
        </div>

        {/* Mumbai Pin & Clockwise Tilted Label directly above dot x=89% (1068/1200) */}
        <div className="absolute left-[89%] bottom-[44px] -translate-x-1/2 flex flex-col items-center">
          <YellowTeardropPin className="w-10 h-[52px] mb-1 ml-4" />
          <span className="rotate-[11deg] text-[1.95rem] lg:text-[2.25rem] font-extrabold text-white font-display tracking-tight leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
            Mumbai
          </span>
        </div>
      </div>
    </section>
  );
};

export default BranchesSection;
