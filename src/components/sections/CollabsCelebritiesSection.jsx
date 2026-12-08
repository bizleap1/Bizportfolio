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
      <div className="relative w-full pt-20 sm:pt-24 pb-16 sm:pb-24 px-5 sm:px-10 md:px-14 overflow-hidden">
        <div className="absolute inset-0 hero-grain opacity-75 pointer-events-none z-0" />

        <div className="hidden sm:block absolute top-20 sm:top-24 right-6 md:right-12 z-20 pointer-events-none">
          <ZigzagMotif width={78} height={36} />
        </div>
        <div className="hidden sm:block absolute -bottom-2 left-4 md:left-8 z-20 pointer-events-none">
          <ZigzagMotif width={74} height={34} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-8 sm:gap-10">
          {/* Heading spanning top cleanly matching Page-23 */}
          <h2 className="text-[2rem] sm:text-5xl md:text-[3.05rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em] leading-tight">
            Our Collaborations &amp; More Team
          </h2>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-14">
            {/* Left: Seamless 2x2 Grid with Sharp Yellow L-Brackets (zero outer dark padding card) */}
            <div className="relative w-full max-w-[490px] shrink-0">
              {/* Top-left and bottom-right solid yellow brackets */}
              <div className="hidden sm:block absolute -top-3 -left-3 w-28 h-28 bg-[#ECE006] z-0" />
              <div className="hidden sm:block absolute -bottom-3 -right-3 w-28 h-28 bg-[#ECE006] z-0" />

              <div className="relative z-10 grid grid-cols-2 border border-[#ECE006] bg-black shadow-2xl">
                <div className="relative aspect-[4/3.6] overflow-hidden group">
                  <img
                    src="/assets/collabs/collab1_helly_shah.jpg"
                    alt="Helly Shah Collaboration"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-black/95 px-2.5 py-1.5 text-left border-t border-white/10">
                    <span className="text-[10px] sm:text-[11px] font-bold text-white block leading-tight">
                      Helly Shah
                    </span>
                    <div className="flex items-center justify-between text-[8px] sm:text-[9px] text-zinc-300 mt-0.5">
                      <span>807 posts</span>
                      <span>4.2M followers</span>
                      <span>478 following</span>
                    </div>
                  </div>
                </div>

                <div className="relative aspect-[4/3.6] overflow-hidden group">
                  <img
                    src="/assets/collabs/collab2_nita_shilimkar.jpg"
                    alt="Nita Shilimkar Collaboration"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-black/95 px-2.5 py-1.5 text-left border-t border-white/10">
                    <span className="text-[10px] sm:text-[11px] font-bold text-white block leading-tight">
                      NitaShilimkar
                    </span>
                    <div className="flex items-center justify-between text-[8px] sm:text-[9px] text-zinc-300 mt-0.5">
                      <span>1,689 posts</span>
                      <span>11.6M followers</span>
                      <span>116 following</span>
                    </div>
                  </div>
                </div>

                <div className="relative aspect-[4/3.6] overflow-hidden group">
                  <img
                    src="/assets/collabs/collab3_yellow_dress.jpg"
                    alt="Brand Commercial Face"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="relative aspect-[4/3.6] overflow-hidden group">
                  <img
                    src="/assets/collabs/collab4_pink_dress.jpg"
                    alt="Regional UGC Creator"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>

            {/* Right: Clean Feature List + Looped Dashed Arrow matching Page-23 */}
            <div className="relative w-full lg:flex-1 font-display">
              <ul className="space-y-5 sm:space-y-6 text-lg sm:text-2xl font-medium text-white">
                <li>
                  <div className="flex items-center gap-3.5">
                    <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                    <span>Influencers (50+ options)</span>
                  </div>
                  <a
                    href="#contact"
                    className="ml-6 text-base sm:text-xl text-[#4F78FF] underline decoration-[#4F78FF] hover:text-[#ECE006] transition-colors inline-block mt-0.5"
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
                    className="ml-6 text-base sm:text-xl text-[#4F78FF] underline decoration-[#4F78FF] hover:text-[#ECE006] transition-colors inline-block mt-0.5"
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
                    className="ml-6 text-base sm:text-xl text-[#4F78FF] underline decoration-[#4F78FF] hover:text-[#ECE006] transition-colors inline-block mt-0.5"
                  >
                    Link
                  </a>
                </li>

                <li>
                  <div className="flex items-center gap-3.5">
                    <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                    <span>Target Newspapers</span>
                  </div>
                  <p className="text-zinc-200 text-sm sm:text-lg font-normal mt-1.5 ml-6 leading-[1.45] max-w-md">
                    Times of India Dainik Bhaskar (Hindi)
                    <br className="hidden sm:inline" /> Sakal (Marathi) Gujarati Samchar
                    <br className="hidden sm:inline" /> (Gujarati) Ajit (Punjabi)
                  </p>
                </li>
              </ul>

              {/* Looped Arrow pointing from bottom-left up toward Target Newspapers */}
              <div className="hidden lg:block absolute -bottom-16 -left-16 pointer-events-none">
                <CurvedDashedArrow width={95} height={95} className="text-[#ECE006]" />
              </div>
            </div>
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
