import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { CurvedDashedArrow } from '../common/Motifs';

export const OutdoorMediaSection = () => {
  return (
    <section
      id="outdoor-media"
      className="relative w-full bg-[#040404] flex flex-col justify-between pt-20 sm:pt-24 pb-24 sm:pb-32 px-5 sm:px-10 md:px-14 overflow-x-clip z-10"
    >
      <div className="absolute inset-0 hero-grain opacity-75 pointer-events-none z-0" />

      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-20 sm:top-24 right-6 md:right-12 z-20 pointer-events-none">
        <ZigzagMotif width={78} height={36} />
      </div>
      <div className="hidden sm:block absolute bottom-2 left-4 md:left-8 z-20 pointer-events-none">
        <ZigzagMotif width={74} height={34} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-6 sm:gap-9">
        <div>
          <h2 className="text-[2rem] sm:text-5xl md:text-[3.1rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em] leading-tight">
            Print &amp; Out-door Media
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-start my-auto">
          {/* Feature Bullets + Exact Page-25 Sweeping Looped Arrow */}
          <div className="lg:col-span-5 flex flex-col justify-center relative lg:pt-2">
            <ul className="space-y-5 sm:space-y-7 font-display">
              <li>
                <h3 className="text-xl sm:text-[1.6rem] font-semibold text-[#ECE006] tracking-[-0.02em] flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>Stand Out Everywhere:</span>
                </h3>
                <p className="text-white text-sm sm:text-[1.12rem] font-normal mt-1 ml-5 leading-[1.35] max-w-md">
                  Eye-catching billboards, hoardings, and posters that grab attention.
                </p>
              </li>

              <li>
                <h3 className="text-xl sm:text-[1.6rem] font-semibold text-[#ECE006] tracking-[-0.02em] flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>Tangible Impact:</span>
                </h3>
                <p className="text-white text-sm sm:text-[1.12rem] font-normal mt-1 ml-5 leading-[1.35] max-w-md">
                  Eye-catching billboards, hoardings, and posters that grab attention.
                </p>
              </li>

              <li>
                <h3 className="text-xl sm:text-[1.6rem] font-semibold text-[#ECE006] tracking-[-0.02em] flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>Strategic Reach:</span>
                </h3>
                <p className="text-white text-sm sm:text-[1.12rem] font-normal mt-1 ml-5 leading-[1.35] max-w-md">
                  Smart placement to connect with the right audience at the right time.
                </p>
              </li>

              <li>
                <h3 className="text-xl sm:text-[1.6rem] font-semibold text-[#ECE006] tracking-[-0.02em] flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>Brand That Sticks:</span>
                </h3>
                <p className="text-white text-sm sm:text-[1.12rem] font-normal mt-1 ml-5 leading-[1.35] max-w-md">
                  Creative campaigns that boost visibility and brand recall.
                </p>
              </li>
            </ul>

            {/* Exact Page-25 Deep U-Curve -> Compact Loop -> Pointing to Billboard Bottom-Left Corner */}
            <svg
              className="hidden lg:block absolute left-[295px] xl:left-[335px] -bottom-[92px] w-[235px] h-[145px] pointer-events-none select-none z-20 overflow-visible"
              viewBox="0 0 245 150"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 10 42 C 42 110, 98 142, 148 128 C 194 114, 206 72, 180 56 C 156 42, 134 62, 150 84 C 166 106, 204 82, 222 18"
                stroke="#ECE006"
                strokeWidth="2.6"
                strokeDasharray="7 6"
                strokeLinecap="round"
              />
              <polygon points="227,5 212,20 228,25" fill="#ECE006" />
            </svg>
          </div>

          {/* Clean Transparent RGBA Coca-Cola x Marvel Billboard Mockup */}
          <div className="lg:col-span-7 flex items-center justify-center lg:justify-end">
            <img
              src="/assets/photoshoots/coca_cola_billboard.png"
              alt="Coca-Cola x Marvel Outdoor Advertising Billboard"
              loading="eager"
              decoding="async"
              className="w-full max-w-[610px] h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OutdoorMediaSection;
