import React, { useState, useEffect } from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { CONTACT_INFO } from '../../data/portfolioData';
import { Phone, Mail, Instagram, Linkedin, ArrowUp } from 'lucide-react';

export const FooterSection = () => {
  const [isHindi, setIsHindi] = useState(false);

  // Auto toggle between "Thank You.." and "धन्यवाद" every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIsHindi((prev) => !prev);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.3 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="relative min-h-[85svh] sm:min-h-screen w-full flex flex-col justify-between pt-20 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-10 md:px-14 overflow-hidden z-10 border-t border-white/5 bg-[#080808]">
      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-24 right-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>
      <div className="hidden sm:block absolute bottom-4 left-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>

      {/* Grid Pattern Background from Slide 40 */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20 z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Top Row: Left-aligned Back to Top so top-right ZigzagMotif never overlaps */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-start">
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-[#F2E206] uppercase tracking-widest transition-colors py-2 px-4 rounded-full border border-zinc-800 bg-zinc-900/60"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Centerpiece: Large Animated Headline & Waving Figure */}
      <div className="relative z-10 my-auto py-8 sm:py-12 text-center flex flex-col items-center justify-center">
        {/* Heading & Stick Figure Row */}
        <div className="flex items-end justify-center gap-2 sm:gap-3 flex-nowrap">
          {/* Main Headline */}
          <h2 className="text-5xl sm:text-8xl md:text-9xl font-black text-[#F2E206] font-headline tracking-tight leading-[0.85] transition-colors duration-500">
            {isHindi ? "धन्यवाद" : "Thank You.."}
          </h2>

          {/* Crisp upright bowing/gesturing figure aligned to text baseline */}
          <div className="relative w-11 h-16 sm:w-20 sm:h-28 md:w-24 md:h-32 shrink-0 flex items-end justify-center animate-float-slow will-change-transform">
            <svg
              viewBox="0 0 110 130"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full drop-shadow-[0_0_15px_rgba(242,226,6,0.28)]"
              aria-label="Thank You Figure"
            >
              {/* Head */}
              <circle cx="44" cy="22" r="14" fill={isHindi ? "#FFFFFF" : "#F2E206"} />
              {/* Torso & Bowing Left Arm + Extending Right Arm */}
              <path
                d="M 27 50 C 27 40, 35 37, 45 37 C 54 37, 62 42, 72 48 C 82 54, 92 56, 102 55 C 105 55, 106 60, 102 62 C 91 65, 79 62, 67 56 L 60 52 L 60 116 C 60 122, 51 122, 51 116 L 51 82 L 45 82 L 45 116 C 45 122, 36 122, 36 116 L 36 62 L 26 57 C 21 54, 21 48, 27 50 Z"
                fill={isHindi ? "#FFFFFF" : "#F2E206"}
              />
              {/* Folded Arm Accent */}
              <path
                d="M 25 51 L 44 55"
                stroke="#080808"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Social Links Row */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mt-8 sm:mt-10 text-sm sm:text-lg font-bold text-white">
          <span className="text-zinc-400 font-medium">For More:</span>
          
          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#F2E206] transition-colors group"
          >
            <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center group-hover:border-[#F2E206]">
              <Instagram className="w-4 h-4 text-white group-hover:text-[#F2E206]" />
            </div>
            <span>{CONTACT_INFO.instagram}</span>
          </a>

          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#F2E206] transition-colors group"
          >
            <div className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center group-hover:border-[#F2E206]">
              <Linkedin className="w-4 h-4 text-white group-hover:text-[#F2E206]" />
            </div>
            <span>{CONTACT_INFO.linkedin}</span>
          </a>
        </div>
      </div>

      {/* Bottom CTA Row: Call & Email Buttons */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Direct Contact CTAs */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`tel:${CONTACT_INFO.phones[0]}`}
            className="flex items-center gap-2 bg-[#F2E206] text-black font-extrabold px-5 py-2.5 rounded-full text-xs sm:text-sm hover:bg-[#fff01f] transition-colors shadow-lg shadow-[#F2E206]/20"
          >
            <Phone className="w-4 h-4" />
            <span>Call: {CONTACT_INFO.phones[0]}</span>
          </a>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 text-white font-bold px-5 py-2.5 rounded-full text-xs sm:text-sm hover:border-[#F2E206] hover:text-[#F2E206] transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Email Us</span>
          </a>
        </div>

        {/* Copyright */}
        <p className="text-xs text-zinc-500 font-medium">
          © 2026 Bizleap Inc. All Rights Reserved. Leap Beyond Limits.
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;
