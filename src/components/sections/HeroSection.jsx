import React, { useRef } from 'react';
import { AsteriskStar } from '../common/Motifs';
import { CONTACT_INFO } from '../../data/portfolioData';
import { Phone, Mail, ArrowDown } from 'lucide-react';

export const HeroSection = () => {
  const headlineRef = useRef(null);

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-10 md:pb-12 px-6 sm:px-10 md:px-14 overflow-hidden z-10">
      {/* Center Hero Block */}
      <div className="w-full flex-1 flex flex-col items-center justify-center pt-14 sm:pt-20 pb-4 text-center z-20">
        {/* Main 3D Title with Asterisk */}
        <div className="relative inline-block mb-3 sm:mb-4">
          <div className="absolute -top-6 -left-8 sm:-top-10 sm:-left-12 z-10 animate-spin-slow">
            <AsteriskStar size={window.innerWidth < 640 ? 44 : 64} />
          </div>
          
          <h1
            ref={headlineRef}
            className="text-7xl sm:text-9xl md:text-[11.5rem] lg:text-[13.5rem] font-black tracking-tight leading-none text-3d-portfolio font-headline select-none"
          >
            Portfolio
          </h1>
        </div>

        {/* Tagline */}
        <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-white tracking-wide mt-2 sm:mt-4">
          Let's make your <span className="text-[#F2E206] font-bold">socials</span> sell for you
        </p>

        {/* Subtle scroll cue */}
        <a
          href="#about"
          className="mt-8 sm:mt-12 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-400 hover:text-[#F2E206] transition-colors"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </a>
      </div>

      {/* Bottom Information Row */}
      <footer className="w-full flex flex-col sm:flex-row items-center justify-between gap-6 z-20 pt-8 border-t border-white/5 sm:border-transparent">
        {/* Contact info bottom-left */}
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
          <span className="text-base sm:text-lg font-bold text-white mb-1 flex items-center gap-2">
            <Phone className="w-4 h-4 text-[#F2E206]" />
            Contact :
          </span>
          <div className="flex items-center gap-2 text-zinc-300 font-medium text-sm sm:text-base">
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
        <div className="flex flex-col items-center sm:items-end text-center sm:text-right">
          <span className="text-base sm:text-lg font-bold text-white mb-1 flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#F2E206]" />
            Email:
          </span>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="text-zinc-300 hover:text-[#F2E206] transition-colors font-medium text-sm sm:text-base"
          >
            {CONTACT_INFO.email}
          </a>
        </div>
      </footer>

      {/* Bottom-Left Warm Orange/Yellow Radial Blob (From Page-01) */}
      <div
        className="absolute -bottom-24 -left-24 sm:-bottom-36 sm:-left-36 w-80 h-80 sm:w-[28rem] sm:h-[28rem] rounded-full pointer-events-none z-10 animate-pulse-glow"
        style={{
          background: "radial-gradient(circle, #e59724 0%, #d48316 45%, transparent 75%)",
          filter: "blur(28px)",
          opacity: 0.72,
        }}
      />
    </section>
  );
};

export default HeroSection;
