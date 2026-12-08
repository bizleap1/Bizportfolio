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
      className="relative w-full bg-[#040404] flex flex-col justify-between pt-20 sm:pt-24 pb-16 sm:pb-24 px-5 sm:px-10 md:px-14 overflow-hidden z-10"
    >
      {/* Fine Organic Black Paper Grain Texture */}
      <div className="absolute inset-0 hero-grain opacity-75 pointer-events-none z-0" />

      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-20 sm:top-24 right-6 md:right-12 z-20 pointer-events-none">
        <ZigzagMotif width={78} height={36} />
      </div>
      <div className="hidden sm:block absolute -bottom-2 left-4 md:left-8 z-20 pointer-events-none">
        <ZigzagMotif width={74} height={34} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-10 md:gap-12">
        {/* Heading: Poppins SemiBold with tight letter-spacing & clean double-loop red oval */}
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

        {/* Desktop Stair-Stepped Stage + Fine White Dashed Label-to-Label Curves */}
        <div className="hidden md:block relative w-full h-[350px] lg:h-[390px] mt-2">
          {/* Segmented Fine Dashed White Connectors linking directly between label rows */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox="0 0 1200 380"
            fill="none"
            preserveAspectRatio="none"
          >
            {/* Curve 1: Clients Served . (dot)  ~~~>  (dot) Ads Spend */}
            <path
              d="M 296 46 C 342 4, 385 6, 408 58 C 425 100, 462 72, 544 56"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeDasharray="5 6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="296" cy="46" r="4" fill="#FFFFFF" />
            <circle cx="544" cy="56" r="4" fill="#FFFFFF" />

            {/* Curve 2: Ads Spend (dot)  ~~~>  (dot) Students */}
            <path
              d="M 716 58 C 795 46, 855 58, 840 135 C 828 202, 875 224, 940 246"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeDasharray="5 6"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="716" cy="58" r="4" fill="#FFFFFF" />
            <circle cx="940" cy="246" r="4" fill="#FFFFFF" />
          </svg>

          {/* Stat 1: Top-Left */}
          <div className="absolute top-[7%] left-[4%] lg:left-[5%] flex flex-col items-center text-center z-10">
            <span className="text-xl lg:text-[1.6rem] font-semibold text-white mb-1 font-display tracking-[-0.02em] whitespace-nowrap">
              Clients Served .
            </span>
            <div className="text-6xl lg:text-[4.65rem] font-normal text-white font-condensed tracking-normal leading-[0.95]">
              {counts.clients}+
            </div>
          </div>

          {/* Stat 2: Center Step Down */}
          <div className="absolute top-[11%] left-[52.5%] -translate-x-1/2 flex flex-col items-center text-center z-10">
            <span className="text-xl lg:text-[1.6rem] font-semibold text-white mb-1 font-display tracking-[-0.02em] whitespace-nowrap">
              Ads Spend
            </span>
            <div className="text-6xl lg:text-[4.65rem] font-normal text-white font-condensed tracking-normal leading-[0.95] whitespace-nowrap">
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
            <div className="text-6xl lg:text-[4.65rem] font-normal text-white font-condensed tracking-normal leading-[0.95] mt-1">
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
