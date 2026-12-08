import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { CurvedDashedArrow } from '../common/Motifs';

export const CollabsCelebritiesSection = () => {
  return (
    <section
      id="collabs-celebrities"
      className="relative w-full bg-[#040404] flex flex-col overflow-hidden z-10"
    >
      {/* BLOCK 1: Our Collaborations & More Team (Page-23) */}
      <div className="relative w-full pt-20 sm:pt-24 pb-20 sm:pb-28 px-5 sm:px-10 md:px-14 overflow-x-clip">
        <div className="absolute inset-0 hero-grain opacity-75 pointer-events-none z-0" />

        <div className="hidden sm:block absolute top-20 sm:top-24 right-6 md:right-12 z-20 pointer-events-none">
          <ZigzagMotif width={78} height={36} />
        </div>
        <div className="hidden sm:block absolute bottom-2 left-4 md:left-8 z-20 pointer-events-none">
          <ZigzagMotif width={74} height={34} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-8 sm:gap-10">
          {/* Heading spanning top cleanly matching Page-23 */}
          <h2 className="text-[2rem] sm:text-5xl md:text-[3.05rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em] leading-tight">
            Our Collaborations &amp; More Team
          </h2>

          <div className="relative flex flex-col lg:flex-row items-center lg:items-start justify-start gap-12 lg:gap-20 xl:gap-24">
            {/* Left: Crisp Unbroken HD 2x2 Grid with Exact Yellow L-Brackets + Anchored Arrow matching Page-23 */}
            <div className="relative w-full max-w-[540px] shrink-0">
              {/* Top-left and bottom-right solid yellow corner brackets */}
              <div className="hidden sm:block absolute -top-3.5 -left-3.5 w-44 h-40 bg-[#ECE006] z-0" />
              <div className="hidden sm:block absolute -bottom-3.5 -right-3.5 w-40 h-40 bg-[#ECE006] z-0" />

              <div className="relative z-10 border-2 border-[#ECE006] bg-black shadow-2xl overflow-hidden group">
                <img
                  src="/assets/collabs/collab_grid_full.jpg"
                  alt="Bizleap Influencer & Creator Collaborations - Helly Shah, Nita Shilimkar & Brand Faces"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                />
              </div>

              {/* Exact Page-23 Looped Dashed Yellow Arrow starting cleanly outside bottom-right yellow bracket */}
              <svg
                className="hidden lg:block absolute -right-[154px] -bottom-[72px] w-[166px] h-[98px] pointer-events-none select-none z-20 overflow-visible"
                viewBox="0 0 175 105"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M 10 20 C 26 70, 66 96, 108 82 C 136 72, 142 38, 124 28 C 108 18, 96 32, 105 46 C 116 60, 144 52, 158 24 C 161 18, 163 14, 165 10"
                  stroke="#ECE006"
                  strokeWidth="2.4"
                  strokeDasharray="6 5"
                  strokeLinecap="round"
                />
                <polygon points="170,2 157,12 169,18" fill="#ECE006" />
              </svg>
            </div>

            {/* Right: Clean Feature List tightly spaced cleanly beside collage matching Page-23 */}
            <div className="relative w-full lg:max-w-[520px] font-display lg:pt-2">
              <ul className="space-y-6 sm:space-y-7 text-lg sm:text-[1.45rem] font-semibold text-white">
                <li>
                  <div className="flex items-center gap-3.5">
                    <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                    <span>Influencers (50+ options)</span>
                  </div>
                  <a
                    href="#contact"
                    className="ml-6 text-base sm:text-xl text-[#4F78FF] underline decoration-[#4F78FF] hover:text-[#ECE006] transition-colors inline-block mt-0.5 font-medium"
                  >
                    Link
                  </a>
                </li>

                <li>
                  <div className="flex items-center gap-3.5">
                    <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                    <span>Face for Commercials</span>
                  </div>
                  <a
                    href="#contact"
                    className="ml-6 text-base sm:text-xl text-[#4F78FF] underline decoration-[#4F78FF] hover:text-[#ECE006] transition-colors inline-block mt-0.5 font-medium"
                  >
                    Link
                  </a>
                </li>

                <li>
                  <div className="flex items-center gap-3.5">
                    <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                    <span>UGC Invite And AI Videos</span>
                  </div>
                  <a
                    href="#contact"
                    className="ml-6 text-base sm:text-xl text-[#4F78FF] underline decoration-[#4F78FF] hover:text-[#ECE006] transition-colors inline-block mt-0.5 font-medium"
                  >
                    Link
                  </a>
                </li>

                <li>
                  <div className="flex items-center gap-3.5">
                    <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                    <span>Target Newspapers</span>
                  </div>
                  <p className="text-zinc-200 text-sm sm:text-[1.08rem] font-normal mt-1.5 ml-6 leading-[1.48] max-w-md">
                    Times of India Dainik Bhaskar (Hindi)
                    <br className="hidden sm:inline" /> Sakal (Marathi) Gujarati Samchar
                    <br className="hidden sm:inline" /> (Gujarati) Ajit (Punjabi)
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* BLOCK 2: Unlock Celebrity Partnerships (Page-24) */}
      <div className="relative w-full pt-20 sm:pt-24 pb-20 sm:pb-24 px-5 sm:px-10 md:px-14 overflow-x-clip">
        <div className="absolute inset-0 hero-grain opacity-75 pointer-events-none z-0" />

        <div className="hidden sm:block absolute top-20 sm:top-24 right-6 md:right-12 z-20 pointer-events-none">
          <ZigzagMotif width={78} height={36} />
        </div>
        <div className="hidden sm:block absolute bottom-2 left-4 md:left-8 z-20 pointer-events-none">
          <ZigzagMotif width={74} height={34} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-5 sm:gap-6">
          {/* Top Heading + Full-Width Bold Lead Intro matching Page-24 */}
          <div>
            <h2 className="text-[2rem] sm:text-5xl md:text-[3.05rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em] leading-tight">
              Unlock Celebrity Partnerships
            </h2>
            <p className="mt-3 sm:mt-4 max-w-4xl text-base sm:text-xl md:text-[1.55rem] font-semibold text-white font-display tracking-[-0.02em] leading-[1.26]">
              We connect your brand with high-profile celebrities and influencers to
              <br className="hidden lg:inline" /> amplify reach, create buzz, and drive engagement:
            </p>
          </div>

          <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start justify-start gap-10 lg:gap-14 xl:gap-20 mt-1">
            {/* Left Bullet Categories + Exact Deep Sweeping Looped Arrow matching Page-24 */}
            <div className="relative w-full lg:w-[44%] font-display lg:pt-2">
              <ul className="space-y-1.5 sm:space-y-2 text-lg sm:text-xl md:text-[1.45rem] font-normal text-white pl-3 sm:pl-6 leading-[1.35]">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>Film &amp; TV Stars</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>Musicians &amp; Artists</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>Social Media Influencers</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>Sports Icons</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>Industry Leaders</span>
                </li>
              </ul>

              {/* Deep Downward U-Dip -> Compact Loop -> Diagonal Arrow aiming at bottom-left portrait */}
              <svg
                className="hidden lg:block ml-[210px] xl:ml-[235px] mt-1 w-[310px] h-[165px] pointer-events-none select-none overflow-visible"
                viewBox="0 0 320 175"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M 18 6 C 14 78, 52 146, 128 148 C 194 150, 218 106, 194 74 C 174 48, 138 64, 152 94 C 166 124, 218 118, 286 78"
                  stroke="#ECE006"
                  strokeWidth="2.6"
                  strokeDasharray="7 6"
                  strokeLinecap="round"
                />
                <polygon points="300,70 278,72 287,89" fill="#ECE006" />
              </svg>
            </div>

            {/* Right: 2x2 Celebrity Grid framed in thin yellow + solid yellow corner blocks */}
            <div className="relative w-full max-w-[540px] shrink-0 lg:-mt-2">
              <div className="hidden sm:block absolute -top-3.5 -left-3.5 w-40 h-36 bg-[#ECE006] z-0" />
              <div className="hidden sm:block absolute -bottom-3.5 -right-3.5 w-40 h-36 bg-[#ECE006] z-0" />

              <div className="relative z-10 grid grid-cols-2 gap-1.5 bg-[#ECE006] border-2 border-[#ECE006] shadow-2xl">
                <div className="relative aspect-[4/3.6] overflow-hidden bg-black group">
                  <img
                    src="/assets/celebrities/celeb1_shweta.jpg"
                    alt="Celebrity Partner 1"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="relative aspect-[4/3.6] overflow-hidden bg-black group">
                  <img
                    src="/assets/celebrities/celeb2_divyanka.jpg"
                    alt="Celebrity Partner 2"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="relative aspect-[4/3.6] overflow-hidden bg-black group">
                  <img
                    src="/assets/celebrities/celeb3_rashami.jpg"
                    alt="Celebrity Partner 3"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="relative aspect-[4/3.6] overflow-hidden bg-black group">
                  <img
                    src="/assets/celebrities/celeb4_nakuul.jpg"
                    alt="Celebrity Partner 4"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollabsCelebritiesSection;
