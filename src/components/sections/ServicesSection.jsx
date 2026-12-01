import React from 'react';
import ZigzagMotif from '../common/ZigzagMotif';
import { SERVICES } from '../../data/portfolioData';
import {
  Code2,
  Clapperboard,
  HeartHandshake,
  CalendarCheck2,
  Rocket
} from 'lucide-react';

export const ServicesSection = () => {
  const getIcon = (id) => {
    switch (id) {
      case 'web-dev':
        return <Code2 className="w-16 h-16 text-white stroke-[1.25]" />;
      case 'media-prod':
        return <Clapperboard className="w-16 h-16 text-white stroke-[1.25]" />;
      case 'smm':
        return <HeartHandshake className="w-16 h-16 text-white stroke-[1.25]" />;
      case 'event-mgmt':
        return <CalendarCheck2 className="w-16 h-16 text-white stroke-[1.25]" />;
      case 'perf-mktg':
        return <Rocket className="w-16 h-16 text-white stroke-[1.25]" />;
      default:
        return <Rocket className="w-16 h-16 text-white stroke-[1.25]" />;
    }
  };

  return (
    <section id="services" className="relative w-full flex flex-col justify-center pt-24 sm:pt-28 pb-20 px-6 sm:px-10 md:px-14 overflow-hidden z-10 border-t border-white/5">
      {/* Decorative Corner Motifs */}
      <div className="hidden sm:block absolute top-24 right-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>
      <div className="hidden sm:block absolute bottom-6 left-8 z-20">
        <ZigzagMotif width={110} height={46} />
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col gap-8 sm:gap-10">
        {/* Title */}
        <div>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-[#F2E206] font-headline tracking-tight">
            Our services
          </h2>
        </div>

        {/* 5 Yellow-Bordered Rounded Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-4 items-stretch lg:items-center">
          {SERVICES.map((service) => {
            const isFeatured = service.featured;

            return (
              <div
                key={service.id}
                className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-500 bg-[#0E0E0E]/90 hover:bg-[#141414] shadow-2xl group ${
                  isFeatured
                    ? "border-2 border-[#F2E206] lg:py-10 shadow-[0_0_35px_rgba(242,226,6,0.18)]"
                    : "border-2 border-[#F2E206]/85 hover:border-[#F2E206] hover:-translate-y-1.5"
                }`}
                style={{
                  minHeight: isFeatured ? "430px" : "390px",
                }}
              >
                {/* Top: Heading with Yellow Underline */}
                <div>
                  <h3 className="text-2xl sm:text-2xl lg:text-[1.4rem] font-bold text-white font-headline leading-snug mb-3">
                    {service.title}
                  </h3>
                  {/* Yellow underline */}
                  <div className="w-full h-0.5 bg-[#F2E206] mb-4" />

                  {/* Description */}
                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>

                {/* Bottom: Clean Line-Art Icon */}
                <div className="pt-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {getIcon(service.id)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
