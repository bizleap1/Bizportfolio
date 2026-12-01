import React, { useState } from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { DESIGN_SHOWCASE } from '../../data/portfolioData';

export const DesignShowcaseSection = () => {
  const [activeBrandId, setActiveBrandId] = useState("masato");
  const brand = DESIGN_SHOWCASE.find((b) => b.id === activeBrandId) || DESIGN_SHOWCASE[0];

  return (
    <section id="design-showcase" className="relative w-full flex flex-col justify-between pt-20 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-10 md:px-14 overflow-hidden z-10 border-t border-white/5">
      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-24 right-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>
      <div className="hidden sm:block absolute bottom-6 left-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col gap-6 sm:gap-8">
        {/* Intro Divider slide treatment (Page-32): "Our Designs & More's" */}
        <div className="relative w-full rounded-2xl sm:rounded-3xl p-5 sm:p-10 bg-black/60 border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 mb-2 sm:mb-8 shadow-2xl">
          <div className="flex flex-col items-start">
            {/* Red Star Sparkle Accent */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl sm:text-3xl text-red-500 font-bold select-none">✦</span>
              <span className="text-[11px] sm:text-xs uppercase tracking-widest text-[#F2E206] font-bold font-mono">
                Creative Studio & Branding
              </span>
            </div>
            <h2 className="text-[2.1rem] sm:text-6xl md:text-7xl font-black text-[#F2E206] font-headline tracking-tight leading-none">
              Our Designs & More's
            </h2>
            <p className="text-zinc-300 font-medium text-sm sm:text-lg mt-3 max-w-lg">
              End-to-end brand identity systems, custom packaging, visual language & digital experiences.
            </p>
          </div>

          {/* Illustration from Page-32 */}
          <div className="shrink-0 w-52 sm:w-80">
            <img
              src="/assets/illustrations/designs_team_illustration.png"
              alt="Designers illustration"
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>

        {/* Brand Switcher Tabs */}
        <div className="flex flex-nowrap items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {DESIGN_SHOWCASE.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveBrandId(item.id)}
              className={`shrink-0 whitespace-nowrap px-3.5 sm:px-4 py-2 rounded-full text-xs font-bold transition-colors duration-200 ${
                activeBrandId === item.id
                  ? "bg-[#F2E206] text-black shadow-lg shadow-[#F2E206]/20"
                  : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
              }`}
            >
              {item.name} ({item.subtitle})
            </button>
          ))}
        </div>

        {/* Selected Brand Identity Content Container */}
        <div className="relative rounded-2xl sm:rounded-3xl p-4 sm:p-10 bg-[#0E0E0E] border-2 border-zinc-800 shadow-2xl my-auto">
          {/* BRAND 1: Masato (Japanese Restaurant) */}
          {brand.id === "masato" && (
            <div className="space-y-8">
              {/* Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
                <div>
                  <h3 className="text-4xl sm:text-5xl font-black text-white font-headline">
                    Masato <span className="text-red-500 font-serif">マサト</span>
                  </h3>
                  <p className="text-[#F2E206] font-semibold text-sm sm:text-base mt-1">
                    Japanese Restaurant & Contemporary Asian Bistro
                  </p>
                </div>
                {/* Traditional Japanese Swatches */}
                <div className="flex items-center gap-2">
                  {brand.colors.map((c, i) => (
                    <div key={i} className="flex flex-col items-center">
                      <div
                        className="w-8 h-8 rounded-full border border-white/20 shadow-md"
                        style={{ backgroundColor: c.hex }}
                        title={`${c.name} (${c.pms})`}
                      />
                      <span className="text-[9px] text-zinc-400 font-mono mt-1">{c.name.split(" ")[0]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Full Brand Board Image from Page-33 */}
              <div className="relative rounded-2xl overflow-hidden border border-zinc-800 group shadow-2xl">
                <img
                  src={brand.fullBoard}
                  alt="Masato Brand Identity Presentation"
                  className="w-full h-auto object-cover group-hover:scale-101 transition-transform duration-700"
                />
              </div>
            </div>
          )}

          {/* BRAND 2: Padharo Sa (Rajasthani Restaurant) */}
          {brand.id === "padharo_sa" && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-4">
                <div>
                  <h3 className="text-4xl sm:text-5xl font-black text-[#F8BC1B] font-lobster">
                    Padharo Sa
                  </h3>
                  <p className="text-zinc-300 font-semibold text-sm sm:text-base mt-1">
                    The Rajasthani Style Restaurant — Heritage Branding & Digital App
                  </p>
                </div>

                {/* Color Swatches */}
                <div className="flex items-center gap-2">
                  {brand.colors.map((c, i) => (
                    <div key={i} className="flex flex-col items-center">
                      <div
                        className="w-8 h-8 rounded-full border border-white/20 shadow-md"
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      />
                      <span className="text-[9px] text-zinc-400 font-mono mt-1">{c.hex}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                <div className="rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
                  <img
                    src={brand.showcaseImg}
                    alt="Padharo Sa Menu & Ordering App"
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
                  <img
                    src={brand.identityImg}
                    alt="Padharo Sa Identity Guidelines & Typography"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          )}

          {/* BRAND 3: N.Y Postcards */}
          {brand.id === "ny_postcards" && (
            <div className="space-y-6">
              <div className="border-b border-zinc-800 pb-4">
                <h3 className="text-4xl sm:text-5xl font-black text-amber-200 font-serifDisplay tracking-wide">
                  N.Y POSTCARDS
                </h3>
                <p className="text-amber-100/70 font-semibold text-sm sm:text-base mt-1">
                  Vintage Sepia-Toned Postcard Archive Website
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
                <img
                  src={brand.showcaseImg}
                  alt="N.Y Postcards Website Archive"
                  className="w-full h-auto object-cover"
                />
              </div>

              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-3xl">
                {brand.description}
              </p>
            </div>
          )}

          {/* BRAND 4: Coca-Cola Crafted Seltzers */}
          {brand.id === "coca_cola" && (
            <div className="space-y-6">
              <div className="border-b border-zinc-800 pb-4">
                <h3 className="text-4xl sm:text-5xl font-black text-red-500 font-headline">
                  Coca-Cola <span className="text-white text-3xl font-serif">Crafted Seltzers</span>
                </h3>
                <p className="text-[#F2E206] font-semibold text-sm sm:text-base mt-1">
                  {brand.tagline}
                </p>
              </div>

              <div className="rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
                <img
                  src={brand.showcaseImg}
                  alt="Coca-Cola Crafted Seltzers Storefront Window"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          )}
        </div>

        <div className="h-4" />
      </div>
    </section>
  );
};

export default DesignShowcaseSection;
