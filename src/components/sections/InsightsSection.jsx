import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';

export const InsightsSection = () => {
  return (
    <section
      id="insights"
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

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-8 sm:gap-10">
        {/* Title */}
        <div>
          <h2 className="text-4xl sm:text-5xl md:text-[3.1rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em]">
            Our Insights
          </h2>
        </div>

        {/* Left Bullets + Right Analytics Cards (Page-22) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center my-auto">
          {/* Left Bullets */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <ul className="space-y-4 sm:space-y-6 text-base sm:text-xl md:text-[1.35rem] font-normal text-white font-display leading-[1.32]">
              <li className="flex items-start gap-3.5">
                <span className="w-2 h-2 rounded-full bg-white mt-2.5 shrink-0" />
                <span>Created top-performing posts &amp; reels, driving highest engagement</span>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="w-2 h-2 rounded-full bg-white mt-2.5 shrink-0" />
                <span>Boosted client followers by X% in [time period]</span>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="w-2 h-2 rounded-full bg-white mt-2.5 shrink-0" />
                <span>Achieved an average engagement rate of X%, above industry standard</span>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="w-2 h-2 rounded-full bg-white mt-2.5 shrink-0" />
                <span>Expanded reach to X impressions and unique users</span>
              </li>
              <li className="flex items-start gap-3.5">
                <span className="w-2 h-2 rounded-full bg-white mt-2.5 shrink-0" />
                <span>Optimized stories &amp; reels for X% higher interactions.</span>
              </li>
            </ul>
          </div>

          {/* Right Analytics Dashboards */}
          <div className="lg:col-span-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-end gap-5">
            {/* Accounts Reached Card */}
            <div className="w-full sm:w-[330px] flex flex-col gap-3">
              {/* Top Analytics Box with offset yellow left-top accent */}
              <div className="relative bg-white text-black p-5 border-2 border-[#ECE006] shadow-[-6px_-6px_0_#ECE006]">
                <div className="flex items-center justify-between border-b border-zinc-200 pb-2.5 mb-3">
                  <span className="font-bold text-xs text-zinc-900">Last 30 days ⌄</span>
                  <span className="text-xs font-semibold text-zinc-800">13 May - 11 Jun</span>
                </div>

                <div className="text-center my-2">
                  <div className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 font-display">
                    163,580
                  </div>
                  <p className="text-xs font-medium text-zinc-600 mt-0.5">Accounts reached</p>
                  <p className="text-[11px] font-semibold text-zinc-800 mt-1">0.2% from ads</p>
                </div>

                <div className="flex items-center justify-between px-2 my-3 gap-2">
                  <div className="text-left text-[11px]">
                    <div className="font-bold text-zinc-900">4.8%</div>
                    <div className="text-zinc-500 flex items-center gap-1">
                      Followers <span className="w-2 h-2 rounded-full bg-[#38BDF8] inline-block" />
                    </div>
                  </div>

                  <div className="relative w-20 h-20 shrink-0">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="14" fill="none" stroke="#E2E8F0" strokeWidth="4.8" />
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#0F4C81"
                        strokeWidth="4.8"
                        strokeDasharray="83.8 88"
                      />
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#38BDF8"
                        strokeWidth="4.8"
                        strokeDasharray="4.2 88"
                        strokeDashoffset="-83.8"
                      />
                    </svg>
                  </div>

                  <div className="text-right text-[11px]">
                    <div className="font-bold text-zinc-900">95.2%</div>
                    <div className="text-zinc-500 flex items-center justify-end gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#0F4C81] inline-block" /> Non-followers
                    </div>
                  </div>
                </div>
              </div>

              {/* Separate Bottom Dashboard Action Bar matching Page-22 */}
              <div className="bg-white text-black p-4 border-2 border-[#ECE006]">
                <p className="text-xs font-bold text-zinc-900">Professional dashboard</p>
                <p className="text-[11px] text-zinc-500 mb-3">
                  163K accounts reached in the last 30 days.
                </p>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <span className="py-1.5 bg-zinc-100 rounded text-[11px] font-semibold text-zinc-800">
                    Edit profile
                  </span>
                  <span className="py-1.5 bg-zinc-100 rounded text-[11px] font-semibold text-zinc-800">
                    Share profile
                  </span>
                  <span className="py-1.5 bg-zinc-100 rounded text-[11px] font-semibold text-zinc-800">
                    Contact
                  </span>
                </div>
              </div>
            </div>

            {/* Right Phone Breakdown Card */}
            <div className="w-full sm:w-[240px] bg-white text-black p-4 border-2 border-[#ECE006] shadow-[6px_6px_0_#ECE006] flex flex-col justify-between">
              <div className="flex items-center justify-between text-[10px] font-bold text-zinc-900 mb-2">
                <span>1:23</span>
                <span>••• 5G</span>
              </div>

              <div className="flex items-center justify-between border-b border-zinc-200 pb-2 mb-2">
                <span className="text-[11px] font-bold text-zinc-800">Last 90 days ⌄</span>
                <span className="text-[10px] font-semibold text-zinc-700">21 Mar - 18 Jun</span>
              </div>

              <div className="text-center my-1.5">
                <div className="text-xl font-bold text-zinc-900 font-display">511,717</div>
                <p className="text-[11px] text-zinc-600 font-medium">Views</p>
                <p className="text-[10px] text-zinc-700 font-semibold">97.6% from ads</p>
              </div>

              <div className="flex items-center justify-center gap-3 my-2">
                <span className="text-[10px] font-bold text-zinc-700">1.5%</span>
                <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="13" fill="none" stroke="#6D28D9" strokeWidth="5" />
                  <circle
                    cx="18"
                    cy="18"
                    r="13"
                    fill="none"
                    stroke="#EC4899"
                    strokeWidth="5"
                    strokeDasharray="6 82"
                  />
                </svg>
                <span className="text-[10px] font-bold text-zinc-700">98.5%</span>
              </div>

              <div className="flex items-center justify-between text-[10px] text-zinc-600 border-b border-zinc-100 pb-2 mb-2">
                <span>Accounts reached</span>
                <span className="font-bold text-zinc-900">292,656 (+34.5%)</span>
              </div>

              <div className="space-y-2 my-1">
                <span className="text-[10px] font-bold text-zinc-800 block">By content type</span>
                <div>
                  <div className="flex justify-between text-[10px] font-bold mb-0.5">
                    <span>Reels</span>
                    <span>65.3%</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-600" style={{ width: '65.3%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] font-bold mb-0.5">
                    <span>Posts</span>
                    <span>19.2%</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                    <div className="h-full bg-fuchsia-500" style={{ width: '19.2%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] font-bold mb-0.5">
                    <span>Stories</span>
                    <span>15.5%</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                    <div className="h-full bg-pink-500" style={{ width: '15.5%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsightsSection;
