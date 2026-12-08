import React, { useRef } from 'react';
import { AsteriskStar } from '../common/Motifs';
import BizleapLogo from '../common/BizleapLogo';
import { CONTACT_INFO } from '../../data/portfolioData';

export const HeroSection = () => {
  const headlineRef = useRef(null);

  return (
    <section className="relative min-h-[100svh] sm:min-h-screen w-full bg-[#090909] flex flex-col justify-between pt-6 sm:pt-9 md:pt-10 pb-6 sm:pb-9 md:pb-11 px-5 sm:px-10 md:px-14 overflow-hidden z-10">
      {/* Subtle monochrome film grain background matching reference texture */}
      <div className="absolute inset-0 hero-grain opacity-45 pointer-events-none z-0" />

      {/* Top Bar: Logo top-left & 2026 top-right (as in cover design) */}
      <header className="relative z-20 w-full flex items-start justify-between">
        <a href="#" aria-label="Bizleap Home" className="inline-block">
          <BizleapLogo size="normal" />
        </a>
        <span className="text-white font-display font-bold text-sm sm:text-base md:text-lg tracking-wide select-none pt-1">
          2026
        </span>
      </header>

      {/* Center Hero Block: *Portfolio + right-aligned tagline */}
      <div className="relative z-20 w-full flex-1 flex flex-col items-center justify-center my-auto py-8">
        <div className="inline-flex flex-col items-center sm:items-end max-w-full">
          {/* Main 3D Title with Asterisk tucked behind top-left of 'P' */}
          <div className="relative inline-block">
            <div className="absolute -top-2.5 -left-3 sm:-top-5 sm:-left-6 md:-top-7 md:-left-9 z-0 w-9 h-9 sm:w-14 sm:h-14 md:w-[70px] md:h-[70px] pointer-events-none">
              <AsteriskStar size="100%" className="w-full h-full" />
            </div>

            <h1
              ref={headlineRef}
              className="relative z-10 text-[4.15rem] xs:text-[5rem] sm:text-[8.5rem] md:text-[11.5rem] lg:text-[13.5rem] font-black tracking-[-0.02em] leading-[0.95] text-3d-portfolio font-display select-none"
            >
              Portfolio
            </h1>
          </div>

          {/* Tagline right-aligned under right half of Portfolio */}
          <p className="text-sm xs:text-base sm:text-xl md:text-2xl lg:text-[1.7rem] font-bold text-white tracking-normal mt-2 sm:mt-2.5 text-center sm:text-right font-display">
            Let&apos;s make your <span className="text-[#F2E206] font-extrabold">socials</span> sell for you
          </p>
        </div>
      </div>

      {/* Bottom Information Row */}
      <footer className="relative z-20 w-full flex flex-row items-end justify-between gap-4 pt-4">
        {/* Contact info bottom-left sitting over the amber dome */}
        <div className="flex flex-col items-start text-left">
          <span className="text-sm sm:text-lg md:text-xl font-bold text-white leading-tight mb-0.5 font-display">
            Contact :
          </span>
          <div className="flex flex-wrap items-center gap-1 text-white/95 font-normal text-xs sm:text-base md:text-[1.05rem] tracking-wide">
            <a href={`tel:${CONTACT_INFO.phones[0]}`} className="hover:text-[#F2E206] transition-colors">
              {CONTACT_INFO.phones[0]}
            </a>
            <span>,</span>
            <a href={`tel:${CONTACT_INFO.phones[1]}`} className="hover:text-[#F2E206] transition-colors">
              {CONTACT_INFO.phones[1]}
            </a>
          </div>
        </div>

        {/* Email info bottom-right */}
        <div className="flex flex-col items-end text-right">
          <span className="text-sm sm:text-lg md:text-xl font-bold text-white leading-tight mb-0.5 font-display">
            Email:
          </span>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="text-white/95 hover:text-[#F2E206] transition-colors font-normal text-xs sm:text-base md:text-[1.05rem] tracking-wide"
          >
            {CONTACT_INFO.email}
          </a>
        </div>
      </footer>

      {/* Bottom-Left Crisp Solid Amber/Orange Dome (exact 1:1 shape from cover image) */}
      <div
        className="absolute -bottom-[160px] -left-[32px] w-[285px] h-[265px] sm:-bottom-[235px] sm:-left-[40px] sm:w-[430px] sm:h-[390px] md:-bottom-[270px] md:-left-[25px] md:w-[515px] md:h-[455px] rounded-[50%] pointer-events-none z-10"
        style={{
          background: "linear-gradient(155deg, #f3a11a 0%, #dc8a14 55%, #bf6f0d 100%)",
        }}
      />
    </section>
  );
};

export default HeroSection;
