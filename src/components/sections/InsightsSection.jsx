import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';

export const InsightsSection = () => {
  return (
    <section id="insights" className="relative w-full flex flex-col justify-between pt-20 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-10 md:px-14 overflow-hidden z-10 border-t border-white/5">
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
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#F2E206] font-headline tracking-tight">
            Our Insights
          </h2>
        </div>

        {/* Content Row: Bullets on Left, Instagram Dashboards on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center my-auto">
          {/* Left Column: Bullet List */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <ul className="space-y-4 sm:space-y-8 text-base sm:text-xl md:text-2xl font-bold text-white leading-snug">
              <li className="flex items-start gap-4">
                <span className="w-2.5 h-2.5 rounded-full bg-white mt-2.5 shrink-0" />
                <span>Created top-performing posts & reels, driving highest engagement</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-2.5 h-2.5 rounded-full bg-white mt-2.5 shrink-0" />
                <span>Boosted client followers by X% in [time period]</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-2.5 h-2.5 rounded-full bg-white mt-2.5 shrink-0" />
                <span>Achieved an average engagement rate of X%, above industry standard</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-2.5 h-2.5 rounded-full bg-white mt-2.5 shrink-0" />
                <span>Expanded reach to X impressions and unique users</span>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-2.5 h-2.5 rounded-full bg-white mt-2.5 shrink-0" />
                <span>Optimized stories & reels for X% higher interactions.</span>
              </li>
            </ul>
          </div>

          {/* Right Column: Instagram Analytics Dashboard Mockups */}
          <div className="lg:col-span-6 flex flex-col sm:flex-row items-center justify-center gap-6">
            {/* Accounts Reached Card */}
            <div className="w-full sm:w-72 bg-white text-black rounded-3xl p-6 shadow-2xl border-4 border-[#F2E206] flex flex-col justify-between transition-transform duration-500 hover:-translate-y-2">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-3 mb-4">
                <span className="font-bold text-sm text-zinc-800">Last 30 days ▼</span>
                <span className="text-xs text-zinc-500 font-medium">13 May - 11 Jun</span>
              </div>

              {/* Number and Label */}
              <div className="text-center my-3">
                <div className="text-4xl sm:text-5xl font-black tracking-tight text-zinc-900 font-headline">
                  163,580
                </div>
                <p className="text-sm font-semibold text-zinc-500 mt-1">Accounts reached</p>
                <p className="text-xs text-zinc-400 font-medium">0.2% from ads</p>
              </div>

              {/* Donut Chart */}
              <div className="flex flex-col items-center my-4">
                <div className="relative w-28 h-28">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    {/* Background Ring */}
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#E2E8F0" strokeWidth="4.5" />
                    {/* Non-followers segment 95.2% */}
                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke="#0F4C81"
                      strokeWidth="4.5"
                      strokeDasharray="83.8 88"
                      strokeDashoffset="0"
                    />
                    {/* Followers segment 4.8% */}
                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="4.5"
                      strokeDasharray="4.2 88"
                      strokeDashoffset="-83.8"
                    />
                  </svg>
                </div>
                <div className="flex items-center justify-between w-full mt-3 text-xs font-bold text-zinc-700 px-2">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8]" />
                    4.8% Followers
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0F4C81]" />
                    95.2% Non-followers
                  </span>
                </div>
              </div>

              {/* Professional Dashboard Footer */}
              <div className="pt-3 border-t border-zinc-100">
                <p className="text-[11px] font-bold text-zinc-800">Professional dashboard</p>
                <p className="text-[10px] text-zinc-500 mb-3">163K accounts reached in the last 30 days.</p>
                <div className="grid grid-cols-3 gap-1.5 text-center">
                  <span className="py-1 px-1 bg-zinc-100 rounded text-[10px] font-semibold text-zinc-700">Edit</span>
                  <span className="py-1 px-1 bg-zinc-100 rounded text-[10px] font-semibold text-zinc-700">Share</span>
                  <span className="py-1 px-1 bg-zinc-100 rounded text-[10px] font-semibold text-zinc-700">Contact</span>
                </div>
              </div>
            </div>

            {/* Views Breakdown Phone */}
            <div className="w-full sm:w-64 bg-white text-black rounded-3xl p-5 shadow-2xl border-4 border-[#F2E206] flex flex-col justify-between transition-transform duration-500 hover:-translate-y-2 sm:translate-y-4">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2 mb-3">
                <span className="text-xs font-bold text-zinc-800">Views</span>
                <span className="text-[10px] text-zinc-400 font-medium">Last 90 days</span>
              </div>

              <div className="text-center my-2">
                <div className="text-3xl font-black text-zinc-900 font-headline">511,717</div>
                <p className="text-[11px] text-zinc-500 font-semibold">97.6% from ads</p>
              </div>

              {/* Content Type Breakdown Bars */}
              <div className="space-y-3 my-3">
                <span className="text-[11px] font-bold text-zinc-800 uppercase tracking-wider block">
                  By content type
                </span>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Reels</span>
                    <span className="text-indigo-600">65.3%</span>
                  </div>
                  <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full" style={{ width: "65.3%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Posts</span>
                    <span className="text-purple-600">19.2%</span>
                  </div>
                  <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 rounded-full" style={{ width: "19.2%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>Stories</span>
                    <span className="text-pink-600">15.5%</span>
                  </div>
                  <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                    <div className="h-full bg-pink-500 rounded-full" style={{ width: "15.5%" }} />
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-zinc-100 text-center">
                <span className="text-[10px] text-blue-600 font-bold hover:underline cursor-pointer">
                  See All Insights →
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="h-4" />
      </div>
    </section>
  );
};

export default InsightsSection;
