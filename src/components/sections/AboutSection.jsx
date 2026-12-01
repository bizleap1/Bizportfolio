import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { CurvedDashedArrow } from '../common/Motifs';

export const AboutSection = () => {
  return (
    <section id="about" className="relative w-full flex flex-col justify-between pt-20 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-10 md:px-14 overflow-hidden z-10 border-t border-white/5">
      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-24 right-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>
      <div className="hidden sm:block absolute bottom-6 left-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col gap-8 sm:gap-10">
        {/* Top Content: Heading & Mission Copy */}
        <div className="max-w-4xl">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#F2E206] mb-4 sm:mb-6 font-headline tracking-tight">
            About Us
          </h2>

          <div className="space-y-3.5 sm:space-y-4 text-sm sm:text-lg md:text-xl text-zinc-200 leading-relaxed font-normal">
            <p>
              <strong className="text-[#F2E206] font-bold">Bizleap</strong> is a dynamic{" "}
              <strong className="text-[#F2E206] font-bold">Digital Marketing Agency</strong> specializing
              in turning business challenges into measurable growth opportunities. Based in Nagpur,
              Maharashtra, we leverage a blend of technical expertise and innovative creativity to
              deliver bespoke, results-driven strategies for every client.
            </p>
            <p className="text-zinc-300">
              Our core focus is to elevate your brand's digital presence through a comprehensive suite of
              services, including SEO, SMM, Content Creation, Web Development, and PPC. We are committed
              to being your expert partner for sustained online success.
            </p>
          </div>
        </div>

        {/* Bottom Content: Leadership Team Photos & Labels */}
        <div className="relative w-full grid grid-cols-1 md:grid-cols-2 items-end gap-8 lg:gap-10 pt-2">
          {/* Akshat Soni (CEO) on Left */}
          <div className="relative flex flex-col sm:flex-row items-center sm:items-end gap-4 sm:gap-5 group">
            <div className="relative w-48 sm:w-60 md:w-64 shrink-0 overflow-hidden rounded-2xl bg-[#0A0A0A]">
              <img
                src="/assets/team/akshat_about.png"
                alt="Akshat Soni - Chief Executive Officer (CEO)"
                loading="eager"
                decoding="async"
                className="w-full h-auto object-cover object-top transition-transform duration-500 group-hover:scale-102"
              />
            </div>

            {/* Label and dashed curved arrow */}
            <div className="flex flex-col items-center sm:items-start text-center sm:text-left pb-2 sm:pb-4">
              <CurvedDashedArrow width={60} height={46} className="hidden sm:block mb-1 text-[#F2E206]" />
              <div className="bg-black/80 px-3.5 py-2.5 rounded-xl border border-zinc-800/70">
                <h3 className="text-lg sm:text-2xl font-bold text-white font-headline sm:whitespace-nowrap">
                  Akshat Soni
                </h3>
                <p className="text-[#F2E206] font-semibold text-xs sm:text-base sm:whitespace-nowrap">
                  Chief Executive Officer (CEO)
                </p>
              </div>
            </div>
          </div>

          {/* Kaushal Banginwar (CTO) on Right */}
          <div className="relative flex flex-col-reverse sm:flex-row items-center sm:items-end justify-end gap-4 sm:gap-5 group">
            {/* Label and dashed curved arrow */}
            <div className="flex flex-col items-center sm:items-end text-center sm:text-right pb-2 sm:pb-4">
              <CurvedDashedArrow width={60} height={46} flip className="hidden sm:block mb-1 text-[#F2E206]" />
              <div className="bg-black/80 px-3.5 py-2.5 rounded-xl border border-zinc-800/70">
                <h3 className="text-lg sm:text-2xl font-bold text-white font-headline sm:whitespace-nowrap">
                  Kaushal Banginwar
                </h3>
                <p className="text-[#F2E206] font-semibold text-xs sm:text-base sm:whitespace-nowrap">
                  Chief Technology Officer (CTO)
                </p>
              </div>
            </div>

            <div className="relative w-48 sm:w-60 md:w-64 shrink-0 overflow-hidden rounded-2xl bg-[#0A0A0A]">
              <img
                src="/assets/team/kaushal_about.png"
                alt="Kaushal Banginwar - Chief Technology Officer (CTO)"
                loading="eager"
                decoding="async"
                className="w-full h-auto object-cover object-top transition-transform duration-500 group-hover:scale-102"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
