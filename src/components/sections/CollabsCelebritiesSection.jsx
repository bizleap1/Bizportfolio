import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { CurvedDashedArrow } from '../common/Motifs';

export const CollabsCelebritiesSection = () => {
  return (
    <section id="collabs-celebrities" className="relative w-full flex flex-col justify-between pt-20 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-10 md:px-14 overflow-hidden z-10 border-t border-white/5">
      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-24 right-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>
      <div className="hidden sm:block absolute bottom-6 left-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col gap-12 sm:gap-20">
        {/* BLOCK 1: Our Collaborations & More Team (Page-23) */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12">
          {/* Left: 2x2 Influencer Photo Grid with follower overlays */}
          <div className="relative w-full max-w-lg shrink-0 px-1.5 sm:px-0">
            {/* Yellow offset accent frame */}
            <div className="hidden sm:block absolute -top-3 -left-3 w-32 h-32 bg-[#F2E206] rounded-2xl z-0" />
            <div className="hidden sm:block absolute -bottom-3 -right-3 w-32 h-32 bg-[#F2E206] rounded-2xl z-0" />

            <div className="relative z-10 grid grid-cols-2 gap-3 p-3 bg-black rounded-3xl border-2 border-zinc-800 shadow-2xl">
              {/* Influencer 1: Helly Shah */}
              <div className="relative rounded-2xl overflow-hidden aspect-square group">
                <img
                  src="/assets/collabs/collab1_helly_shah.jpg"
                  alt="Helly Shah Collaboration"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute bottom-0 inset-x-0 bg-black py-2 px-2 text-center border-t border-white/10">
                  <span className="text-[11px] font-bold text-white block">Helly Shah</span>
                  <span className="text-[10px] text-[#F2E206] font-semibold">4.2M Followers</span>
                </div>
              </div>

              {/* Influencer 2: Nita Shilimkar */}
              <div className="relative rounded-2xl overflow-hidden aspect-square group">
                <img
                  src="/assets/collabs/collab2_nita_shilimkar.jpg"
                  alt="Nita Shilimkar Collaboration"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute bottom-0 inset-x-0 bg-black py-2 px-2 text-center border-t border-white/10">
                  <span className="text-[11px] font-bold text-white block">Nita Shilimkar</span>
                  <span className="text-[10px] text-[#F2E206] font-semibold">11.6M Followers</span>
                </div>
              </div>

              {/* Influencer 3 */}
              <div className="relative rounded-2xl overflow-hidden aspect-square group">
                <img
                  src="/assets/collabs/collab3_yellow_dress.jpg"
                  alt="Brand Ambassador Campaign"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute bottom-0 inset-x-0 bg-black/85 backdrop-blur-xs py-1 px-2 text-center border-t border-white/10">
                  <span className="text-[11px] font-bold text-white">Commercial Face</span>
                </div>
              </div>

              {/* Influencer 4 */}
              <div className="relative rounded-2xl overflow-hidden aspect-square group">
                <img
                  src="/assets/collabs/collab4_pink_dress.jpg"
                  alt="Regional Influencer Creator"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute bottom-0 inset-x-0 bg-black/85 backdrop-blur-xs py-1 px-2 text-center border-t border-white/10">
                  <span className="text-[11px] font-bold text-white">UGC Creator</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Title & Feature Bullets */}
          <div className="w-full lg:max-w-xl">
            <h2 className="text-[2.1rem] sm:text-5xl font-extrabold text-[#F2E206] font-headline tracking-tight mb-5 sm:mb-8 leading-tight">
              Our Collaborations & More Team
            </h2>

            <ul className="space-y-4 sm:space-y-6 text-base sm:text-2xl font-bold text-white">
              <li>
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0" />
                  <span>Influencers (50+ options)</span>
                </div>
              </li>

              <li>
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0" />
                  <span>Face for Commercials</span>
                </div>
              </li>

              <li>
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0" />
                  <span>UGC Invite And AI Videos</span>
                </div>
              </li>

              <li className="relative">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0" />
                  <span className="text-white">Target Newspapers</span>
                </div>
                <p className="text-zinc-300 text-sm sm:text-base font-normal mt-2 ml-5 leading-relaxed">
                  Times of India · Dainik Bhaskar (Hindi) · Sakal (Marathi) · Gujarati Samchar (Gujarati) · Ajit (Punjabi)
                </p>

                {/* Curved dashed arrow pointing up to list */}
                <div className="hidden sm:block absolute -bottom-14 -left-12 pointer-events-none">
                  <CurvedDashedArrow width={70} height={50} className="text-[#F2E206] rotate-45" />
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* BLOCK 2: Unlock Celebrity Partnerships (Page-24) */}
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 sm:gap-12 pt-8 sm:pt-12 border-t border-zinc-800">
          {/* Left: Text & Categories */}
          <div className="w-full lg:max-w-xl">
            <h2 className="text-[2.1rem] sm:text-5xl font-extrabold text-[#F2E206] font-headline tracking-tight mb-3 sm:mb-4 leading-tight">
              Unlock Celebrity Partnerships
            </h2>

            <p className="text-base sm:text-xl font-medium text-zinc-300 mb-6 sm:mb-8 leading-relaxed">
              We connect your brand with high-profile celebrities and influencers to amplify reach, create buzz, and drive engagement:
            </p>

            <ul className="space-y-3 sm:space-y-4 text-base sm:text-xl font-bold text-white mb-6">
              <li className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0" />
                <span>Film & TV Stars</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0" />
                <span>Musicians & Artists</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0" />
                <span>Social Media Influencers</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0" />
                <span>Sports Icons</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0" />
                <span>Industry Leaders</span>
              </li>
            </ul>

            {/* Curved dashed arrow pointing to celebrity grid */}
            <div className="hidden lg:block ml-24 pointer-events-none">
              <CurvedDashedArrow width={90} height={60} className="text-[#F2E206] -rotate-12" />
            </div>
          </div>

          {/* Right: 2x2 Celebrity Photo Grid */}
          <div className="relative w-full max-w-lg shrink-0 px-1.5 sm:px-0">
            {/* Yellow offset accent frame */}
            <div className="hidden sm:block absolute -top-3 -left-3 w-32 h-32 bg-[#F2E206] rounded-2xl z-0" />
            <div className="hidden sm:block absolute -bottom-3 -right-3 w-32 h-32 bg-[#F2E206] rounded-2xl z-0" />

            <div className="relative z-10 grid grid-cols-2 gap-3 p-3 bg-black rounded-3xl border-2 border-zinc-800 shadow-2xl">
              <div className="relative rounded-2xl overflow-hidden aspect-square group">
                <img
                  src="/assets/celebrities/celeb1_shweta.jpg"
                  alt="Celebrity Partner 1"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden aspect-square group">
                <img
                  src="/assets/celebrities/celeb2_divyanka.jpg"
                  alt="Celebrity Partner 2"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden aspect-square group">
                <img
                  src="/assets/celebrities/celeb3_rashami.jpg"
                  alt="Celebrity Partner 3"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden aspect-square group">
                <img
                  src="/assets/celebrities/celeb4_nakuul.jpg"
                  alt="Celebrity Partner 4"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollabsCelebritiesSection;
