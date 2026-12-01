import React, { useState } from 'react';
import ZigzagMotif from '../common/ZigzagMotif';

const COLLECTIONS = [
  {
    id: 'jewelry',
    code: '01 / Luxury Jewelry Collection',
    subtitle: 'Rings, Necklaces & Chains',
    image: '/assets/photoshoots/jewelry_collage_full.jpg',
    alt: 'Jewelry Photography Collage',
    aspect: 'aspect-[2400/1290]',
    tiles: [
      '/assets/photoshoots/jewelry_1.jpg',
      '/assets/photoshoots/jewelry_2.jpg',
      '/assets/photoshoots/jewelry_3.jpg',
      '/assets/photoshoots/jewelry_4.jpg',
      '/assets/photoshoots/jewelry_5.jpg',
      '/assets/photoshoots/jewelry_6.jpg',
    ],
  },
  {
    id: 'food',
    code: '02 / Restaurant Ambience & Gourmet Culinary',
    subtitle: 'Lighting, Plating & Dining Experience',
    image: '/assets/photoshoots/food_collage_full.jpg',
    alt: 'Food Photography Collage',
    aspect: 'aspect-[2450/1380]',
    tiles: [
      '/assets/photoshoots/food_lamp.jpg',
      '/assets/photoshoots/food_dessert.jpg',
      '/assets/photoshoots/food_salad.jpg',
      '/assets/photoshoots/food_platter.jpg',
      '/assets/photoshoots/food_eating.jpg',
      '/assets/photoshoots/food_curry_rice.jpg',
    ],
  },
  {
    id: 'fitness',
    code: '03 / Fitness & Athletic Energy',
    subtitle: 'Marvel Gym Workout & Power Shoots',
    image: '/assets/photoshoots/gym_collage_full.jpg',
    alt: 'Gym Photography Collage',
    aspect: 'aspect-[2430/1370]',
    tiles: [
      '/assets/photoshoots/gym_1.jpg',
      '/assets/photoshoots/gym_2.jpg',
      '/assets/photoshoots/gym_3.jpg',
      '/assets/photoshoots/gym_4.jpg',
      '/assets/photoshoots/gym_5.jpg',
      '/assets/photoshoots/gym_6.jpg',
    ],
  },
];

export const PhotoshootsSection = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [fallbackIds, setFallbackIds] = useState({});

  const visibleCollections = COLLECTIONS.filter(
    (c) => activeCategory === 'all' || activeCategory === c.id
  );

  return (
    <section
      id="photoshoot"
      className="relative w-full flex flex-col justify-between pt-20 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-10 md:px-14 overflow-hidden z-10 border-t border-white/5"
    >
      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-24 right-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>
      <div className="hidden sm:block absolute bottom-6 left-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col gap-6 sm:gap-10">
        {/* Title & Switcher */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#F2E206] font-headline tracking-tight leading-none">
              Photoshoot
            </h2>
            <p className="text-zinc-300 font-medium text-sm sm:text-lg mt-2">
              Jewelry, Restaurant Ambience, Food & Fitness Production
            </p>
          </div>

          {/* Filter Pills (horizontal scroll on mobile, zero wrap jump) */}
          <div className="w-full sm:w-auto flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {[
              { id: 'all', label: 'All Collections' },
              { id: 'jewelry', label: 'Jewelry' },
              { id: 'food', label: 'Restaurant & Food' },
              { id: 'fitness', label: 'Fitness & Gym' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-[#F2E206] text-black shadow-lg'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Showcases */}
        <div className="space-y-6 sm:space-y-10">
          {visibleCollections.map((col) => (
            <div
              key={col.id}
              className="relative rounded-2xl sm:rounded-3xl p-3 sm:p-6 bg-zinc-950/60 border border-zinc-800 shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
                <span className="text-xs sm:text-sm font-bold text-[#F2E206] uppercase tracking-widest font-headline">
                  {col.code}
                </span>
                <span className="text-[11px] sm:text-xs text-zinc-400">{col.subtitle}</span>
              </div>

              {!fallbackIds[col.id] ? (
                <div
                  className={`relative w-full ${col.aspect} rounded-xl sm:rounded-2xl overflow-hidden border-2 border-[#F2E206]/80 bg-zinc-900 group`}
                >
                  <img
                    src={col.image}
                    alt={col.alt}
                    loading="eager"
                    decoding="async"
                    onError={() =>
                      setFallbackIds((prev) => ({ ...prev, [col.id]: true }))
                    }
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 will-change-transform"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 rounded-2xl overflow-hidden border-2 border-[#F2E206]/80 p-3 bg-black">
                  {col.tiles.map((tileSrc, i) => (
                    <div
                      key={tileSrc}
                      className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#F2E206]/40 bg-zinc-900"
                    >
                      <img
                        src={tileSrc}
                        alt={`${col.alt} ${i + 1}`}
                        loading="eager"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoshootsSection;
