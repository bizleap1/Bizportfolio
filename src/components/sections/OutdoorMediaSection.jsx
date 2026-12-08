import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { CurvedDashedArrow } from '../common/Motifs';

export const OutdoorMediaSection = () => {
  return (
    <section
      id="outdoor-media"
      className="relative w-full bg-[#040404] flex flex-col justify-between pt-20 sm:pt-24 pb-16 sm:pb-24 px-5 sm:px-10 md:px-14 overflow-hidden z-10"
    >
      <div className="absolute inset-0 hero-grain opacity-75 pointer-events-none z-0" />

      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-20 sm:top-24 right-6 md:right-12 z-20 pointer-events-none">
        <ZigzagMotif width={78} height={36} />
      </div>
      <div className="hidden sm:block absolute -bottom-2 left-4 md:left-8 z-20 pointer-events-none">
        <ZigzagMotif width={74} height={34} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-6 sm:gap-10">
        <div>
          <h2 className="text-[2rem] sm:text-5xl md:text-[3.1rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em] leading-tight">
            Print &amp; Out-door Media
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center my-auto">
          {/* Feature Bullets */}
          <div className="lg:col-span-5 flex flex-col justify-center relative">
            <ul className="space-y-5 sm:space-y-7 font-display">
              <li>
                <h3 className="text-xl sm:text-2xl font-bold text-[#ECE006] flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>Stand Out Everywhere:</span>
                </h3>
                <p className="text-white text-sm sm:text-lg font-normal mt-1 ml-5 leading-snug">
                  Eye-catching billboards, hoardings, and posters that grab attention.
                </p>
              </li>

              <li>
                <h3 className="text-xl sm:text-2xl font-bold text-[#ECE006] flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>Tangible Impact:</span>
                </h3>
                <p className="text-white text-sm sm:text-lg font-normal mt-1 ml-5 leading-snug">
                  Eye-catching billboards, hoardings, and posters that grab attention.
                </p>
              </li>

              <li>
                <h3 className="text-xl sm:text-2xl font-bold text-[#ECE006] flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>Strategic Reach:</span>
                </h3>
                <p className="text-white text-sm sm:text-lg font-normal mt-1 ml-5 leading-snug">
                  Smart placement to connect with the right audience at the right time.
                </p>
              </li>

              <li>
                <h3 className="text-xl sm:text-2xl font-bold text-[#ECE006] flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>Brand That Sticks:</span>
                </h3>
                <p className="text-white text-sm sm:text-lg font-normal mt-1 ml-5 leading-snug">
                  Creative campaigns that boost visibility and brand recall.
                </p>
              </li>
            </ul>

            {/* Looped dashed arrow pointing up-right into Coca-Cola billboard */}
            <div className="hidden lg:block absolute -bottom-16 -right-8 pointer-events-none z-20">
              <CurvedDashedArrow width={115} height={105} className="text-[#ECE006]" />
            </div>
          </div>

          {/* Exact Coca-Cola x Marvel Billboard Mockup from Page-25 */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <img
              src="/assets/photoshoots/coca_cola_billboard.png"
              alt="Coca-Cola x Marvel Outdoor Advertising Billboard"
              loading="eager"
              decoding="async"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 13% 100%, 13% 70%, 0 70%)',
              }}
              className="w-full max-w-xl h-auto object-contain mix-blend-lighten"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OutdoorMediaSection;
