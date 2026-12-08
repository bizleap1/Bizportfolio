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
      <div className="absolute top-24 sm:top-24 left-4 sm:left-8 md:left-7 z-30 flex items-stretch gap-1.5 sm:gap-2 select-none">
        <span className="w-1.5 sm:w-2 bg-[#ECE006] -skew-x-[26deg] block" />
        <span className="w-1.5 sm:w-2 bg-[#ECE006] -skew-x-[26deg] block" />
        <div className="bg-[#ECE006] -skew-x-[26deg] px-4 sm:px-6 py-1 sm:py-1.5 shadow-lg">
          <h2 className="skew-x-[26deg] text-xl sm:text-3xl md:text-[2.1rem] font-extrabold text-[#0A0A0A] font-display tracking-tight leading-tight whitespace-nowrap">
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
            className="relative w-full h-[360px] sm:h-[420px] md:h-full overflow-hidden group"
          >
            <img
              src={branch.image}
              alt={branch.name}
              loading="eager"
              decoding="async"
              className={`w-full h-full object-cover ${
                branch.id === 'nagpur' ? 'object-top md:object-center' : 'object-center'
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
      <div className="hidden md:block absolute inset-x-0 bottom-0 h-[210px] pointer-events-none z-20">
        {/* Continuous Sine-Wave Yellow Dashed Connector Line across all 3 columns */}
        <svg
          className="absolute inset-x-0 bottom-3 w-full h-[140px]"
          viewBox="0 0 1200 140"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M 132 104 C 205 98, 255 26, 305 28 C 355 30, 388 126, 445 124 C 502 122, 535 66, 588 66 C 641 66, 675 126, 732 124 C 789 122, 825 28, 880 28 C 935 28, 985 98, 1055 104"
            stroke="#ECE006"
            strokeWidth="2.8"
            strokeDasharray="8 9"
            strokeLinecap="round"
          />
          {/* 3 Oval/Circular Yellow Route Anchors directly beneath Nagpur, Pune, Mumbai */}
          <ellipse cx="132" cy="104" rx="9" ry="4.5" fill="#ECE006" />
          <circle cx="588" cy="66" r="6" fill="#ECE006" />
          <ellipse cx="1055" cy="104" rx="9" ry="4.5" fill="#ECE006" />
        </svg>

        {/* Nagpur Pin & Counter-Clockwise Tilted Label */}
        <div className="absolute left-[11%] bottom-[58px] -translate-x-1/2 flex flex-col items-center">
          <YellowTeardropPin className="w-10 h-[52px] mb-1 -ml-3" />
          <span className="-rotate-[10deg] text-[1.9rem] lg:text-[2.25rem] font-extrabold text-white font-display tracking-tight leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
            Nagpur
          </span>
        </div>

        {/* Pune Pin & Label at Crest */}
        <div className="absolute left-[49%] bottom-[96px] -translate-x-1/2 flex flex-col items-center">
          <YellowTeardropPin className="w-10 h-[52px] mb-1.5" />
          <span className="text-[1.9rem] lg:text-[2.25rem] font-extrabold text-white font-display tracking-tight leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
            Pune
          </span>
        </div>

        {/* Mumbai Pin & Clockwise Tilted Label */}
        <div className="absolute left-[87.9%] bottom-[58px] -translate-x-1/2 flex flex-col items-center">
          <YellowTeardropPin className="w-10 h-[52px] mb-1 ml-3" />
          <span className="rotate-[10deg] text-[1.9rem] lg:text-[2.25rem] font-extrabold text-white font-display tracking-tight leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
            Mumbai
          </span>
        </div>
      </div>
    </section>
  );
};

export default BranchesSection;
