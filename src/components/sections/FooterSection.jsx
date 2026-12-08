import React, { useState, useEffect } from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { CONTACT_INFO } from '../../data/portfolioData';
import { Phone, Mail, Instagram, Linkedin, ArrowUp } from 'lucide-react';

export const FooterSection = () => {
  const [isHindi, setIsHindi] = useState(false);

  // Auto toggle between Page-39 ("Thank You..") and Page-40 ("धन्यवाद")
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
    <footer
      id="contact"
      className="relative min-h-[85svh] sm:min-h-screen w-full bg-[#040404] flex flex-col justify-between pt-20 sm:pt-24 pb-12 sm:pb-16 px-5 sm:px-10 md:px-14 overflow-hidden z-10"
    >
      {/* Fine dark grain overlay */}
      <div className="absolute inset-0 hero-grain opacity-75 pointer-events-none z-0" />

      {/* Page-40 Grid Pattern appears subtly during Hindi slide ("धन्यवाद") */}
      <div
        className={`absolute inset-0 pointer-events-none z-0 transition-opacity duration-500 ${
          isHindi ? 'opacity-25' : 'opacity-0'
        }`}
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.14) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.14) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Corner Zigzags */}
      <div className="hidden sm:block absolute top-20 sm:top-24 right-6 md:right-12 z-20 pointer-events-none">
        <ZigzagMotif width={78} height={36} />
      </div>
      <div className="hidden sm:block absolute bottom-2 left-4 md:left-8 z-20 pointer-events-none">
        <ZigzagMotif width={74} height={34} />
      </div>

      {/* Top Left Back to Top */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex items-center justify-start">
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 text-xs font-bold text-zinc-400 hover:text-[#ECE006] uppercase tracking-widest transition-colors py-2 px-4 rounded-full border border-zinc-800 bg-black/70"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Centerpiece: Large Bold "Thank You.." / "धन्यवाद" + Bowing Figure (Pages 39 & 40) */}
      <div className="relative z-10 my-auto py-8 sm:py-12 text-center flex flex-col items-center justify-center">
        <div className="flex items-end justify-center gap-2 sm:gap-3 flex-nowrap">
          <h2 className="text-5xl sm:text-8xl md:text-[7.5rem] font-bold text-[#ECE006] font-cover tracking-[-0.03em] leading-[0.85] transition-colors duration-500">
            {isHindi ? 'धन्यवाद' : 'Thank You..'}
          </h2>

          <div className="relative w-12 h-16 sm:w-20 sm:h-28 md:w-24 md:h-32 shrink-0 flex items-end justify-center">
            <svg
              viewBox="0 0 110 130"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
              aria-label="Thank You Figure"
            >
              <circle cx="44" cy="22" r="14" fill={isHindi ? '#FFFFFF' : '#ECE006'} />
              <path
                d="M 27 50 C 27 40, 35 37, 45 37 C 54 37, 62 42, 72 48 C 82 54, 92 56, 102 55 C 105 55, 106 60, 102 62 C 91 65, 79 62, 67 56 L 60 52 L 60 116 C 60 122, 51 122, 51 116 L 51 82 L 45 82 L 45 116 C 45 122, 36 122, 36 116 L 36 62 L 26 57 C 21 54, 21 48, 27 50 Z"
                fill={isHindi ? '#FFFFFF' : '#ECE006'}
              />
              <path
                d="M 25 51 L 44 55"
                stroke="#040404"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Social Links Row */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7 mt-10 sm:mt-14 text-sm sm:text-lg font-medium text-white font-display">
          <span className="text-zinc-300 font-normal">For More:</span>

          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#ECE006] transition-colors"
          >
            <Instagram className="w-5 h-5 text-white" />
            <span>{CONTACT_INFO.instagram}</span>
          </a>

          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#ECE006] transition-colors"
          >
            <Linkedin className="w-5 h-5 text-white" />
            <span>{CONTACT_INFO.linkedin}</span>
          </a>
        </div>
      </div>

      {/* Bottom Direct Action Bar & Copyright */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`tel:${CONTACT_INFO.phones[0]}`}
            className="flex items-center gap-2 bg-[#ECE006] text-black font-bold px-5 py-2 rounded-full text-xs sm:text-sm hover:bg-[#fff01f] transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>Call: {CONTACT_INFO.phones[0]}</span>
          </a>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-white font-semibold px-5 py-2 rounded-full text-xs sm:text-sm hover:border-[#ECE006] hover:text-[#ECE006] transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Email Us</span>
          </a>
        </div>

        <p className="text-xs text-zinc-500 font-medium">
          © 2026 Bizleap Inc. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;
