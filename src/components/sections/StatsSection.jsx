import React, { useState, useEffect, useRef } from 'react';
import ZigzagMotif from '../common/ZigzagMotif';

export const StatsSection = () => {
  const [inView, setInView] = useState(false);
  const [counts, setCounts] = useState({ clients: 0, spend: 0, students: 0 });
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    // Animate clients to 150
    let c = 0;
    const timerC = setInterval(() => {
      c += 3;
      if (c >= 150) {
        c = 150;
        clearInterval(timerC);
      }
      setCounts((prev) => ({ ...prev, clients: c }));
    }, 25);

    // Animate spend to 10
    let s = 0;
    const timerS = setInterval(() => {
      s += 1;
      if (s >= 10) {
        s = 10;
        clearInterval(timerS);
      }
      setCounts((prev) => ({ ...prev, spend: s }));
    }, 120);

    // Animate students to 10
    let st = 0;
    const timerSt = setInterval(() => {
      st += 1;
      if (st >= 10) {
        st = 10;
        clearInterval(timerSt);
      }
      setCounts((prev) => ({ ...prev, students: st }));
    }, 120);

    return () => {
      clearInterval(timerC);
      clearInterval(timerS);
      clearInterval(timerSt);
    };
  }, [inView]);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="relative w-full flex flex-col justify-between pt-20 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-10 md:px-14 overflow-hidden z-10 border-t border-white/5"
    >
      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-24 right-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>
      <div className="hidden sm:block absolute bottom-6 left-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col gap-10 sm:gap-16">
        {/* Heading: About Empowering Brands Inspiring Entrepreneurs */}
        <div className="max-w-3xl">
          <h2 className="text-[2rem] sm:text-5xl md:text-6xl font-black text-[#F2E206] font-headline tracking-tight leading-tight">
            About Empowering{" "}
            <span className="relative inline-block text-[#F2E206] mx-1">
              Brands
              {/* Hand-drawn red circle/oval accent around "Brands" */}
              <svg
                className="absolute -inset-x-4 -inset-y-2.5 w-[calc(100%+32px)] h-[calc(100%+20px)] pointer-events-none select-none"
                viewBox="0 0 220 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <ellipse
                  cx="110"
                  cy="40"
                  rx="102"
                  ry="32"
                  stroke="#E52E2E"
                  strokeWidth="4"
                  strokeDasharray="4 2 200 4"
                  transform="rotate(-2 110 40)"
                  className="opacity-95"
                />
                <path
                  d="M 12 45 C 50 78, 170 76, 212 36"
                  stroke="#E52E2E"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <br />
            Inspiring Entrepreneurs
          </h2>
        </div>

        {/* Big Stat Callouts Joined by Segmented Dashed Connectors (never crossing numbers) */}
        <div className="relative w-full my-auto py-8">
          {/* Two Segmented Dashed White Connectors between columns (matching Page-04) */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 1000 180" fill="none" preserveAspectRatio="none">
              {/* Gap 1: Clients Served -> Ads Spend */}
              <path
                d="M 220 46 C 275 8, 315 108, 382 42"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeDasharray="7 7"
                strokeLinecap="round"
                className="opacity-70"
              />
              <circle cx="220" cy="46" r="4" fill="#FFFFFF" className="opacity-80" />
              <circle cx="382" cy="42" r="4" fill="#FFFFFF" className="opacity-80" />

              {/* Gap 2: Ads Spend -> Students Mentored */}
              <path
                d="M 618 42 C 685 12, 715 112, 782 52"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeDasharray="7 7"
                strokeLinecap="round"
                className="opacity-70"
              />
              <circle cx="618" cy="42" r="4" fill="#FFFFFF" className="opacity-80" />
              <circle cx="782" cy="52" r="4" fill="#FFFFFF" className="opacity-80" />
            </svg>
          </div>

          {/* Stat Numbers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-16 relative z-10">
            {/* Stat 1: Clients Served */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left group">
              <span className="text-xl sm:text-2xl font-bold text-white mb-2 font-headline">
                Clients Served .
              </span>
              <div className="text-6xl sm:text-7xl md:text-8xl font-black text-white font-headline tracking-tighter group-hover:text-[#F2E206] transition-colors">
                {counts.clients}
                <span className="text-[#F2E206]">+</span>
              </div>
            </div>

            {/* Stat 2: Ads Spend */}
            <div className="flex flex-col items-center text-center group">
              <span className="text-xl sm:text-2xl font-bold text-white mb-2 font-headline">
                Ads Spend
              </span>
              <div className="text-6xl sm:text-7xl md:text-8xl font-black text-white font-headline tracking-tighter group-hover:text-[#F2E206] transition-colors">
                {counts.spend}
                <span className="text-4xl sm:text-5xl md:text-6xl">million</span>
                <span className="text-[#F2E206]">+</span>
              </div>
            </div>

            {/* Stat 3: Students Mentored */}
            <div className="flex flex-col items-center md:items-end text-center md:text-right group">
              <span className="text-xl sm:text-2xl font-bold text-white mb-2 font-headline">
                Students Mentored
              </span>
              <div className="text-6xl sm:text-7xl md:text-8xl font-black text-white font-headline tracking-tighter group-hover:text-[#F2E206] transition-colors">
                {counts.students}k<span className="text-[#F2E206]">+</span>
              </div>
            </div>
          </div>
        </div>

        <div className="h-4" />
      </div>
    </section>
  );
};

export default StatsSection;
