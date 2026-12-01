import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { CurvedDashedArrow } from '../common/Motifs';

export const OutdoorMediaSection = () => {
  return (
    <section id="outdoor-media" className="relative w-full flex flex-col justify-between pt-20 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-10 md:px-14 overflow-hidden z-10 border-t border-white/5">
      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-24 right-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>
      <div className="hidden sm:block absolute bottom-6 left-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col gap-6 sm:gap-10">
        {/* Title */}
        <div>
          <h2 className="text-[2.1rem] sm:text-6xl md:text-7xl font-extrabold text-[#F2E206] font-headline tracking-tight leading-tight">
            Print & Out-door Media
          </h2>
        </div>

        {/* 2-Column Content: Feature Bullets on Left, 3D Billboard Mockup on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto">
          {/* Feature Bullets */}
          <div className="lg:col-span-5 flex flex-col justify-center relative">
            <ul className="space-y-5 sm:space-y-8">
              {/* Point 1 */}
              <div>
                <h3 className="text-xl sm:text-3xl font-extrabold text-[#F2E206] font-headline flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0" />
                  Stand Out Everywhere:
                </h3>
                <p className="text-zinc-200 text-sm sm:text-base font-normal mt-1.5 ml-6 leading-relaxed">
                  Eye-catching billboards, hoardings, and posters that grab attention.
                </p>
              </div>

              {/* Point 2 */}
              <div>
                <h3 className="text-xl sm:text-3xl font-extrabold text-[#F2E206] font-headline flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0" />
                  Tangible Impact:
                </h3>
                <p className="text-zinc-200 text-sm sm:text-base font-normal mt-1.5 ml-6 leading-relaxed">
                  Eye-catching billboards, hoardings, and posters that grab attention.
                </p>
              </div>

              {/* Point 3 */}
              <div>
                <h3 className="text-xl sm:text-3xl font-extrabold text-[#F2E206] font-headline flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0" />
                  Strategic Reach:
                </h3>
                <p className="text-zinc-200 text-sm sm:text-base font-normal mt-1.5 ml-6 leading-relaxed">
                  Smart placement to connect with the right audience at the right time.
                </p>
              </div>

              {/* Point 4 */}
              <div>
                <h3 className="text-xl sm:text-3xl font-extrabold text-[#F2E206] font-headline flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0" />
                  Brand That Sticks:
                </h3>
                <p className="text-zinc-200 text-sm sm:text-base font-normal mt-1.5 ml-6 leading-relaxed">
                  Creative campaigns that boost visibility and brand recall.
                </p>
              </div>
            </ul>

            {/* Curved dashed arrow pointing to billboard */}
            <div className="hidden lg:block absolute -bottom-16 right-4 pointer-events-none">
              <CurvedDashedArrow width={100} height={70} className="text-[#F2E206] rotate-12" />
            </div>
          </div>

          {/* 3D Billboard Mockup Photo on Right */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <div className="relative w-full max-w-2xl transform transition-transform duration-700 hover:scale-103 group">
              <img
                src="/assets/photoshoots/outdoor_billboard.png"
                alt="Bizleap Outdoor Advertising Billboard Mockup"
                className="w-full h-auto object-contain filter drop-shadow-[0_25px_50px_rgba(0,0,0,0.85)] group-hover:brightness-105 transition-all"
                loading="eager"
              />
            </div>
          </div>
        </div>

        <div className="h-4" />
      </div>
    </section>
  );
};

export default OutdoorMediaSection;
