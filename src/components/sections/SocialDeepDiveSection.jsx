import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';

export const SocialDeepDiveSection = () => {
  return (
    <section id="social-deepdive" className="relative w-full flex flex-col justify-between pt-20 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-10 md:px-14 overflow-hidden z-10 border-t border-white/5">
      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-24 right-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>
      <div className="hidden sm:block absolute bottom-6 left-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12 my-auto py-2 sm:py-4">
        {/* Left Column: Heading and Bullet Points */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <h2 className="text-[2.1rem] sm:text-5xl md:text-6xl font-black text-[#F2E206] font-headline tracking-tight mb-6 sm:mb-12 leading-tight">
            Social-Media Marketing
          </h2>

          <ul className="space-y-4 sm:space-y-8 text-base sm:text-xl md:text-2xl font-semibold text-zinc-100">
            {/* Bullet 1 */}
            <li className="flex items-start gap-3.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white mt-2.5 shrink-0" />
              <span>
                <strong className="text-[#F2E206] font-bold">Build, grow & engage brand</strong>{" "}
                audience online
              </span>
            </li>

            {/* Bullet 2 */}
            <li className="flex items-start gap-3.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white mt-2.5 shrink-0" />
              <span>
                <strong className="text-[#F2E206] font-bold">Platforms:</strong> Instagram,
                Facebook, LinkedIn, X, YouTube
              </span>
            </li>

            {/* Bullet 3 */}
            <li className="flex items-start gap-3.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white mt-2.5 shrink-0" />
              <span>
                <strong className="text-[#F2E206] font-bold">Services:</strong> Strategy,
                Content Creation, Ads, Community Management
              </span>
            </li>

            {/* Bullet 4 */}
            <li className="flex items-start gap-3.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white mt-2.5 shrink-0" />
              <span>
                <strong className="text-[#F2E206] font-bold">Focus:</strong> Awareness, Leads,
                Conversions
              </span>
            </li>

            {/* Bullet 5 */}
            <li className="flex items-start gap-3.5">
              <span className="w-2.5 h-2.5 rounded-full bg-white mt-2.5 shrink-0" />
              <span>
                <strong className="text-[#F2E206] font-bold">Approach:</strong> Data insights +
                Creative storytelling
              </span>
            </li>
          </ul>
        </div>

        {/* Right Column: Two Phone Mockups */}
        <div className="w-full lg:w-1/2 flex items-center justify-center gap-3 sm:gap-6 relative pb-6 sm:pb-8">
          {/* Phone 1: Lord of the Drinks */}
          <div className="relative w-[46%] max-w-[190px] sm:max-w-none sm:w-60 md:w-68 rounded-[1.5rem] sm:rounded-[2.5rem] p-1 sm:p-1.5 bg-zinc-900 border-2 border-zinc-700/80 shadow-2xl transition-transform duration-300 hover:-translate-y-2 will-change-transform group">
            <div className="overflow-hidden rounded-[1.25rem] sm:rounded-[2.2rem] bg-black">
              <img
                src="/assets/social/phone_lord_drinks.png"
                alt="Lord of the Drinks Nagpur Instagram Feed"
                className="w-full h-auto object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            {/* Phone subtle glare */}
            <div className="absolute inset-0 rounded-[1.5rem] sm:rounded-[2.5rem] bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Phone 2: Tunwal e-Motors */}
          <div className="relative w-[46%] max-w-[190px] sm:max-w-none sm:w-60 md:w-68 rounded-[1.5rem] sm:rounded-[2.5rem] p-1 sm:p-1.5 bg-zinc-900 border-2 border-zinc-700/80 shadow-2xl transition-transform duration-300 hover:-translate-y-2 will-change-transform group translate-y-4 sm:translate-y-8">
            <div className="overflow-hidden rounded-[1.25rem] sm:rounded-[2.2rem] bg-black">
              <img
                src="/assets/social/phone_tunwal.png"
                alt="Tunwal e-Motors Instagram Feed"
                className="w-full h-auto object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            {/* Phone subtle glare */}
            <div className="absolute inset-0 rounded-[1.5rem] sm:rounded-[2.5rem] bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialDeepDiveSection;
