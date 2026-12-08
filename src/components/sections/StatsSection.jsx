import React, { useState, useEffect, useRef } from 'react';
import ZigzagMotif from '../common/ZigzagMotif';

export const StatsSection = () => {
  const [inView, setInView] = useState(false);
  const [counts, setCounts] = useState({ clients: 150, spend: 10, students: 10 });
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    let c = 125;
    const timerC = setInterval(() => {
      c += 5;
      if (c >= 150) {
        c = 150;
        clearInterval(timerC);
      }
      setCounts((prev) => ({ ...prev, clients: c }));
    }, 25);

    return () => clearInterval(timerC);
  }, [inView]);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="relative w-full bg-[#060606] flex flex-col justify-between pt-20 sm:pt-24 pb-16 sm:pb-24 px-5 sm:px-10 md:px-14 overflow-hidden z-10"
    >
      {/* Exact Mottled Charcoal Canvas Grain extracted from Slide */}
      <div className="absolute inset-0 hero-grain opacity-100 pointer-events-none z-0" />

      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-20 sm:top-24 right-6 md:right-12 z-20 pointer-events-none">
        <ZigzagMotif width={78} height={36} />
      </div>
      <div className="hidden sm:block absolute -bottom-2 left-4 md:left-8 z-20 pointer-events-none">
        <ZigzagMotif width={74} height={34} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-10 md:gap-12">
        {/* Heading: Poppins SemiBold with tight tracking & clean tall red loop around Brands */}
        <div className="max-w-3xl">
          <h2 className="text-[1.85rem] sm:text-4xl md:text-[2.65rem] font-semibold text-[#E8D826] font-display tracking-[-0.03em] leading-[1.08]">
            About Empowering{" "}
            <span className="relative inline-block text-[#E8D826] px-1">
              Brands
              <svg
                className="absolute -inset-x-4 -inset-y-3 w-[calc(100%+32px)] h-[calc(100%+24px)] pointer-events-none select-none overflow-visible"
                viewBox="0 0 240 100"
                fill="none"
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <ellipse
                  cx="120"
                  cy="50"
                  rx="112"
                  ry="40"
                  stroke="#E52E2E"
                  strokeWidth="2.4"
                  vectorEffect="non-scaling-stroke"
                  transform="rotate(-2 120 50)"
                />
                <path
                  d="M 16 62 C 62 94, 198 88, 228 40 C 238 16, 178 6, 102 11"
                  stroke="#E52E2E"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
            <br />
            Inspiring Entrepreneurs
          </h2>
        </div>

        {/* Desktop Stair-Stepped Stage + Exact Slide White Dashed Label-to-Label Connectors */}
        <div className="hidden md:block relative w-full h-[360px] lg:h-[400px] mt-2">
          {/* Fine Dashed White Connectors linking tightly between Clients Served . -> Ads Spend -> Students */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox="0 0 1200 400"
            fill="none"
            preserveAspectRatio="none"
          >
            {/* Curve 1: Clients Served. (x=285,y=46) -> deep dip -> gentle flat entry to Ads Spend (x=526,y=84) */}
            <path
              d="M 285 46 C 325 2, 362 12, 378 64 C 394 114, 438 106, 526 84"
              stroke="#FFFFFF"
              strokeWidth="2.3"
              strokeDasharray="4 6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="285" cy="46" r="4" fill="#FFFFFF" />
            <circle cx="526" cy="84" r="4" fill="#FFFFFF" />

            {/* Curve 2: Ads Spend (x=706,y=86) -> flat-right arch -> sharp S-dip -> Students (x=906,y=244) */}
            <path
              d="M 706 86 C 774 70, 824 80, 812 134 C 800 186, 822 214, 906 244"
              stroke="#FFFFFF"
              strokeWidth="2.3"
              strokeDasharray="4 6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="706" cy="86" r="4" fill="#FFFFFF" />
            <circle cx="906" cy="244" r="4" fill="#FFFFFF" />
          </svg>

          {/* Stat 1: Top-Left */}
          <div className="absolute top-[7%] left-[4%] lg:left-[5%] flex flex-col items-center text-center z-10">
            <span className="text-xl lg:text-[1.55rem] font-semibold text-white mb-1 font-display tracking-[-0.02em] whitespace-nowrap">
              Clients Served .
            </span>
            <div className="text-5xl lg:text-[4.15rem] font-normal text-white font-condensed tracking-[-0.015em] leading-[0.95]">
              {counts.clients}+
            </div>
          </div>

          {/* Stat 2: Center Step Down (tight dots flanking "Ads Spend") */}
          <div className="absolute top-[16.5%] left-[51.5%] -translate-x-1/2 flex flex-col items-center text-center z-10">
            <span className="text-xl lg:text-[1.55rem] font-semibold text-white mb-1 font-display tracking-[-0.02em] whitespace-nowrap">
              Ads Spend
            </span>
            <div className="text-5xl lg:text-[4.15rem] font-normal text-white font-condensed tracking-[-0.015em] leading-[0.95] whitespace-nowrap">
              {counts.spend}million+
            </div>
          </div>

          {/* Stat 3: Bottom-Right Step Down */}
          <div className="absolute bottom-[4%] right-[4%] lg:right-[6%] flex flex-col items-center text-center z-10">
            <span className="text-xl lg:text-[1.5rem] font-semibold text-white mb-1 font-display tracking-[-0.02em] leading-[1.05]">
              Students
              <br />
              Mentored
            </span>
            <div className="text-5xl lg:text-[4.15rem] font-normal text-white font-condensed tracking-[-0.015em] leading-[0.95] mt-1">
              {counts.students}k+
            </div>
          </div>
        </div>

        {/* Mobile Clean Vertical Stack (< md) */}
        <div className="md:hidden grid grid-cols-1 gap-10 py-2">
          <div className="flex flex-col items-center text-center">
            <span className="text-lg font-semibold text-white mb-1 font-display tracking-tight">
              Clients Served .
            </span>
            <div className="text-6xl font-normal text-white font-condensed">
              {counts.clients}+
            </div>
          </div>

          <div className="flex flex-col items-center text-center">
            <span className="text-lg font-semibold text-white mb-1 font-display tracking-tight">
              Ads Spend
            </span>
            <div className="text-6xl font-normal text-white font-condensed">
              {counts.spend}million+
            </div>
          </div>

          <div className="flex flex-col items-center text-center">
            <span className="text-lg font-semibold text-white mb-1 font-display tracking-tight">
              Students Mentored
            </span>
            <div className="text-6xl font-normal text-white font-condensed">
              {counts.students}k+
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
