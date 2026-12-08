import React, { useState } from 'react';
import ZigzagMotif from '../common/ZigzagMotif';

const COLLECTIONS = [
  {
    id: 'jewelry',
    code: '01 / Jewelry',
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
    code: '02 / Restaurant & Food',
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
    code: '03 / Fitness & Gym',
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

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-6 sm:gap-10">
        {/* Title & Compact Filter Pills */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <h2 className="text-4xl sm:text-5xl md:text-[3.1rem] font-bold text-[#F2E206] font-cover tracking-[-0.025em] leading-none">
            Photoshoot
          </h2>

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
                    ? 'bg-[#ECE006] text-black'
                    : 'bg-zinc-900/80 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Borderless Collage Frames with Yellow L-Brackets matching Pages 26-28 */}
        <div className="space-y-10 sm:space-y-14">
          {visibleCollections.map((col) => (
            <div key={col.id} className="relative">
              {/* Sharp yellow L-brackets behind top-left & bottom-right */}
              <div className="hidden sm:block absolute -top-2 -left-2 w-24 h-24 border-t-[6px] border-l-[6px] border-[#ECE006] z-20 pointer-events-none" />
              <div className="hidden sm:block absolute -bottom-2 -right-2 w-24 h-24 border-b-[6px] border-r-[6px] border-[#ECE006] z-20 pointer-events-none" />

              {!fallbackIds[col.id] ? (
                <div className={`relative w-full ${col.aspect} overflow-hidden bg-black group`}>
                  <img
                    src={col.image}
                    alt={col.alt}
                    loading="eager"
                    decoding="async"
                    onError={() =>
                      setFallbackIds((prev) => ({ ...prev, [col.id]: true }))
                    }
                    className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-700 will-change-transform"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 bg-black p-1">
                  {col.tiles.map((tileSrc, i) => (
                    <div
                      key={tileSrc}
                      className="relative aspect-[4/3] overflow-hidden bg-zinc-900"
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
