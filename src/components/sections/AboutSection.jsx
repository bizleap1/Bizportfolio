import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { CurvedDashedArrow } from '../common/Motifs';

export const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative w-full bg-[#030303] flex flex-col justify-between pt-24 sm:pt-24 md:pt-24 pb-8 md:pb-0 overflow-hidden z-10"
    >
      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-24 right-6 md:right-12 z-20">
        <ZigzagMotif width={82} height={38} />
      </div>
      <div className="hidden md:block absolute -bottom-1 -left-8 z-30">
        <ZigzagMotif width={88} height={40} />
      </div>

      {/* Top Content: Heading & Full-Width Copy */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-5 sm:px-10 md:px-14">
        <h2 className="text-4xl sm:text-5xl md:text-[3.35rem] font-bold text-[#F2E206] mb-3 sm:mb-4 font-cover tracking-[-0.02em]">
          About Us
        </h2>

        <div className="max-w-[1120px] text-sm sm:text-base md:text-[1.06rem] lg:text-[1.12rem] text-white leading-[1.48] font-normal font-display">
          <p>
            <span className="text-[#DED032]">Bizleap</span> is a dynamic{" "}
            <span className="text-[#DED032]">Digital Marketing Agency</span> specializing in turning
            business challenges into measurable growth opportunities. Based in Nagpur, Maharashtra,
            we leverage a blend of technical expertise and innovative creativity to deliver bespoke,
            results-driven strategies for every client.
          </p>
          <p>
            Our core focus is to elevate your brand&apos;s digital presence through a comprehensive
            suite of services, including SEO, SMM, Content Creation, Web Development, and PPC. We are
            committed to being your expert partner for sustained online success.
          </p>
        </div>
      </div>

      {/* Desktop 1:1 Stage Layout matching exact reference slide composition */}
      <div className="hidden md:block relative w-full max-w-[1380px] mx-auto md:h-[400px] lg:h-[445px] mt-2">
        {/* Left: Akshat Soni (CEO) flush bottom */}
        <img
          src="/assets/team/akshat_about.png"
          alt="Akshat Soni - Chief Executive Officer (CEO)"
          loading="eager"
          decoding="async"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 14%, black 100%), linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
            WebkitMaskComposite: "source-in",
            maskImage: "linear-gradient(to bottom, transparent 0%, black 14%, black 100%), linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
            maskComposite: "intersect",
          }}
          className="absolute bottom-0 left-[2%] lg:left-[4%] w-[330px] lg:w-[395px] h-auto object-contain object-bottom mix-blend-lighten contrast-[1.06] select-none z-10 pointer-events-none"
        />

        {/* Akshat Label + Looped Arrow staggered higher */}
        <div className="absolute top-[23%] lg:top-[21%] left-[31%] lg:left-[32%] z-20 flex flex-col items-center text-center">
          <h3 className="text-[1.45rem] lg:text-[1.75rem] font-semibold text-white font-display tracking-tight leading-tight whitespace-nowrap">
            Akshat Soni
          </h3>
          <p className="text-[#E2D228] font-normal text-xs lg:text-[0.84rem] font-display whitespace-nowrap mt-0.5">
            Chief Executive Officer (CEO)
          </p>
          <CurvedDashedArrow
            width={78}
            height={78}
            className="mt-1.5 -ml-14 text-[#E2D228]"
          />
        </div>

        {/* Kaushal Label + Looped Arrow staggered lower-middle */}
        <div className="absolute bottom-5 lg:bottom-6 right-[31%] lg:right-[30.5%] z-20 flex flex-col items-center text-center">
          <h3 className="text-[1.45rem] lg:text-[1.75rem] font-semibold text-white font-display tracking-tight leading-tight whitespace-nowrap">
            Kaushal Banginwar
          </h3>
          <p className="text-[#E2D228] font-normal text-xs lg:text-[0.84rem] font-display whitespace-nowrap mt-0.5">
            Chief Technology Officer (CTO)
          </p>
          <CurvedDashedArrow
            width={86}
            height={82}
            flip
            className="mt-1.5 ml-20 text-[#E2D228]"
          />
        </div>

        {/* Right: Kaushal Banginwar (CTO) flush bottom-right */}
        <img
          src="/assets/team/kaushal_about.png"
          alt="Kaushal Banginwar - Chief Technology Officer (CTO)"
          loading="eager"
          decoding="async"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 12%, black 100%), linear-gradient(to right, transparent 0%, black 16%, black 100%)",
            WebkitMaskComposite: "source-in",
            maskImage: "linear-gradient(to bottom, transparent 0%, black 12%, black 100%), linear-gradient(to right, transparent 0%, black 16%, black 100%)",
            maskComposite: "intersect",
          }}
          className="absolute bottom-0 right-0 w-[370px] lg:w-[445px] h-auto object-contain object-bottom mix-blend-lighten contrast-[1.06] select-none z-10 pointer-events-none"
        />
      </div>

      {/* Mobile Clean Responsive Stack (< 768px) */}
      <div className="md:hidden relative w-full px-5 mt-8 flex flex-col items-center gap-8 z-20">
        <div className="flex flex-col items-center text-center">
          <img
            src="/assets/team/akshat_about.png"
            alt="Akshat Soni - Chief Executive Officer (CEO)"
            loading="eager"
            decoding="async"
            style={{
              WebkitMaskImage: "radial-gradient(ellipse 84% 88% at 50% 56%, black 66%, transparent 100%)",
              maskImage: "radial-gradient(ellipse 84% 88% at 50% 56%, black 66%, transparent 100%)",
            }}
            className="w-60 h-auto object-contain mix-blend-lighten contrast-[1.06] mb-2"
          />
          <h3 className="text-xl font-semibold text-white font-display">Akshat Soni</h3>
          <p className="text-[#E2D228] text-xs font-normal font-display">
            Chief Executive Officer (CEO)
          </p>
        </div>

        <div className="flex flex-col items-center text-center">
          <img
            src="/assets/team/kaushal_about.png"
            alt="Kaushal Banginwar - Chief Technology Officer (CTO)"
            loading="eager"
            decoding="async"
            style={{
              WebkitMaskImage: "radial-gradient(ellipse 86% 88% at 50% 56%, black 68%, transparent 100%)",
              maskImage: "radial-gradient(ellipse 86% 88% at 50% 56%, black 68%, transparent 100%)",
            }}
            className="w-64 h-auto object-contain mix-blend-lighten contrast-[1.06] mb-2"
          />
          <h3 className="text-xl font-semibold text-white font-display">Kaushal Banginwar</h3>
          <p className="text-[#E2D228] text-xs font-normal font-display">
            Chief Technology Officer (CTO)
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
