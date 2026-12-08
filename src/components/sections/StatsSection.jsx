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

    let c = 120;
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
      className="relative w-full bg-[#030303] flex flex-col justify-between pt-20 sm:pt-24 pb-16 sm:pb-24 px-5 sm:px-10 md:px-14 overflow-hidden z-10"
    >
      {/* Subtle dark grain overlay */}
      <div className="absolute inset-0 hero-grain opacity-40 pointer-events-none z-0" />

      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-20 sm:top-24 right-6 md:right-12 z-20 pointer-events-none">
        <ZigzagMotif width={78} height={36} />
      </div>
      <div className="hidden sm:block absolute -bottom-2 left-4 md:left-8 z-20 pointer-events-none">
        <ZigzagMotif width={74} height={34} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-10 md:gap-12">
        {/* Heading: About Empowering Brands / Inspiring Entrepreneurs */}
        <div className="max-w-3xl">
          <h2 className="text-[1.85rem] sm:text-4xl md:text-[2.75rem] font-bold text-[#F2E206] font-cover tracking-[-0.02em] leading-[1.12]">
            About Empowering{" "}
            <span className="relative inline-block text-[#F2E206] mx-0.5">
              Brands
              {/* Hand-drawn sketchy double-loop red oval around "Brands" */}
              <svg
                className="absolute -inset-x-4 -inset-y-2.5 w-[calc(100%+32px)] h-[calc(100%+20px)] pointer-events-none select-none"
                viewBox="0 0 220 82"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <ellipse
                  cx="110"
                  cy="41"
                  rx="102"
                  ry="29"
                  stroke="#E52E2E"
                  strokeWidth="2.8"
                  transform="rotate(-2 110 41)"
                />
                <path
                  d="M 18 52 C 58 76, 178 72, 210 34 C 220 18, 175 10, 108 12"
                  stroke="#E52E2E"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <br />
            Inspiring Entrepreneurs
          </h2>
        </div>

        {/* Desktop Stair-Stepped Stage + Dashed White S-Curves (matching Slide 1:1) */}
        <div className="hidden md:block relative w-full h-[330px] lg:h-[370px] mt-4">
          {/* Segmented Dashed White Connectors with Endpoint Dots */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox="0 0 1200 360"
            fill="none"
            preserveAspectRatio="none"
          >
            {/* Curve 1: Clients Served. -> Ads Spend */}
            <path
              d="M 305 64 C 345 14, 385 6, 405 62 C 420 108, 445 112, 472 72"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeDasharray="6 7"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="305" cy="64" r="4.5" fill="#FFFFFF" />
            <circle cx="472" cy="72" r="4.5" fill="#FFFFFF" />

            {/* Curve 2: Ads Spend -> Students Mentored */}
            <path
              d="M 780 78 C 825 62, 855 86, 845 148 C 835 204, 875 224, 916 246"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeDasharray="6 7"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx="780" cy="78" r="4.5" fill="#FFFFFF" />
            <circle cx="916" cy="246" r="4.5" fill="#FFFFFF" />
          </svg>

          {/* Stat 1: Top-Left */}
          <div className="absolute top-[12%] left-[4%] lg:left-[6%] flex flex-col items-center text-center z-10">
            <span className="text-xl lg:text-[1.45rem] font-semibold text-white mb-1 font-display tracking-tight">
              Clients Served .
            </span>
            <div className="text-5xl lg:text-[4rem] font-extrabold text-white font-cover tracking-[-0.03em] leading-none">
              {counts.clients}+
            </div>
          </div>

          {/* Stat 2: Center Step Down */}
          <div className="absolute top-[20%] left-[52%] -translate-x-1/2 flex flex-col items-center text-center z-10">
            <span className="text-xl lg:text-[1.45rem] font-semibold text-white mb-1 font-display tracking-tight">
              Ads Spend
            </span>
            <div className="text-5xl lg:text-[4rem] font-extrabold text-white font-cover tracking-[-0.04em] leading-none whitespace-nowrap">
              {counts.spend}million+
            </div>
          </div>

          {/* Stat 3: Bottom-Right Step Down */}
          <div className="absolute bottom-[4%] right-[4%] lg:right-[6%] flex flex-col items-center text-center z-10">
            <span className="text-xl lg:text-[1.45rem] font-semibold text-white mb-1 font-display tracking-tight leading-tight">
              Students
              <br />
              Mentored
            </span>
            <div className="text-5xl lg:text-[4rem] font-extrabold text-white font-cover tracking-[-0.03em] leading-none mt-1">
              {counts.students}k+
            </div>
          </div>
        </div>

        {/* Mobile Clean Vertical Stack (< md) */}
        <div className="md:hidden grid grid-cols-1 gap-10 py-2">
          <div className="flex flex-col items-center text-center">
            <span className="text-lg font-semibold text-white mb-1 font-display">
              Clients Served .
            </span>
            <div className="text-5xl font-extrabold text-white font-cover tracking-tight">
              {counts.clients}+
            </div>
          </div>

          <div className="flex flex-col items-center text-center">
            <span className="text-lg font-semibold text-white mb-1 font-display">
              Ads Spend
            </span>
            <div className="text-5xl font-extrabold text-white font-cover tracking-tight">
              {counts.spend}million+
            </div>
          </div>

          <div className="flex flex-col items-center text-center">
            <span className="text-lg font-semibold text-white mb-1 font-display">
              Students Mentored
            </span>
            <div className="text-5xl font-extrabold text-white font-cover tracking-tight">
              {counts.students}k+
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
