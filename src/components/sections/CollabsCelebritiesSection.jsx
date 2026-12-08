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

          <div className="relative flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10 lg:gap-16">
            {/* Left: Crisp HD 2x2 Grid with Exact Yellow L-Brackets matching Page-23 */}
            <div className="relative w-full max-w-[530px] shrink-0">
              {/* Top-left horizontal-wide yellow L-bracket and bottom-right vertical-tall yellow L-bracket */}
              <div className="hidden sm:block absolute -top-3.5 -left-3.5 w-44 h-44 bg-[#ECE006] z-0" />
              <div className="hidden sm:block absolute -bottom-3.5 -right-3.5 w-40 h-40 bg-[#ECE006] z-0" />

              <div className="relative z-10 grid grid-cols-2 border border-[#ECE006] bg-black shadow-2xl aspect-[1148/1013]">
                <div className="relative overflow-hidden group">
                  <img
                    src="/assets/collabs/collab1_helly_shah.jpg"
                    alt="Helly Shah - 4.2M followers"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="relative overflow-hidden group">
                  <img
                    src="/assets/collabs/collab2_nita_shilimkar.jpg"
                    alt="Nita Shilimkar - 11.6M followers"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="relative overflow-hidden group">
                  <img
                    src="/assets/collabs/collab3_yellow_dress.jpg"
                    alt="Brand Commercial Face"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="relative overflow-hidden group">
                  <img
                    src="/assets/collabs/collab4_pink_dress.jpg"
                    alt="Regional UGC Creator"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>

            {/* Right: Clean Feature List + Exact Looped Dashed Yellow Arrow matching Page-23 */}
            <div className="relative w-full lg:flex-1 font-display lg:pt-2">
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

            {/* Exact Page-23 Looped Dashed Arrow dipping smoothly from collage bottom-right up to Target Newspapers */}
            <svg
              className="hidden lg:block absolute left-[468px] xl:left-[478px] -bottom-[68px] w-[178px] h-[112px] pointer-events-none select-none z-20 overflow-visible"
              viewBox="0 0 180 115"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 10 8 C 22 68, 56 102, 102 92 C 136 84, 148 48, 130 34 C 114 22, 98 34, 106 50 C 114 66, 142 62, 158 34 C 163 26, 166 20, 169 14"
                stroke="#ECE006"
                strokeWidth="2.4"
                strokeDasharray="6 5"
                strokeLinecap="round"
              />
              <polygon points="174,5 161,15 173,21" fill="#ECE006" />
            </svg>
          </div>
        </div>
      </div>

      {/* BLOCK 2: Unlock Celebrity Partnerships (Page-24) */}
      <div className="relative w-full pt-20 sm:pt-24 pb-16 sm:pb-24 px-5 sm:px-10 md:px-14 overflow-hidden">
        <div className="absolute inset-0 hero-grain opacity-75 pointer-events-none z-0" />

        <div className="hidden sm:block absolute top-20 sm:top-24 right-6 md:right-12 z-20 pointer-events-none">
          <ZigzagMotif width={78} height={36} />
        </div>
        <div className="hidden sm:block absolute -bottom-2 left-4 md:left-8 z-20 pointer-events-none">
          <ZigzagMotif width={74} height={34} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-6 sm:gap-8">
          <h2 className="text-[2rem] sm:text-5xl md:text-[3.05rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em] leading-tight">
            Unlock Celebrity Partnerships
          </h2>

          <div className="flex flex-col-reverse lg:flex-row items-start lg:items-center justify-between gap-10 lg:gap-12">
            {/* Left Copy & Bullet Categories */}
            <div className="relative w-full lg:w-[46%] font-display">
              <p className="text-base sm:text-xl md:text-[1.35rem] font-normal text-white mb-5 sm:mb-7 leading-[1.35]">
                We connect your brand with high-profile celebrities and influencers to amplify reach,
                create buzz, and drive engagement:
              </p>

              <ul className="space-y-2.5 sm:space-y-3 text-base sm:text-xl md:text-[1.35rem] font-normal text-white pl-2">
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

              {/* Looped Arrow sweeping from bottom of bullets up-right into 2x2 grid */}
              <div className="hidden lg:block ml-28 -mt-2 pointer-events-none">
                <CurvedDashedArrow width={120} height={105} className="text-[#ECE006]" />
              </div>
            </div>

            {/* Right: 2x2 Celebrity Grid framed in thin yellow + solid yellow corner blocks */}
            <div className="relative w-full max-w-[490px] shrink-0">
              <div className="hidden sm:block absolute -top-3 -left-3 w-36 h-36 bg-[#ECE006] z-0" />
              <div className="hidden sm:block absolute -bottom-3 -right-3 w-36 h-36 bg-[#ECE006] z-0" />

              <div className="relative z-10 grid grid-cols-2 gap-1 bg-[#ECE006] border border-[#ECE006] shadow-2xl">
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
