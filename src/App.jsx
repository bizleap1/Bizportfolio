import React from 'react';
import useLenis from './hooks/useLenis';
import useGsapScrollTrigger from './hooks/useGsapScrollTrigger';
import BackgroundCanvas from './components/webgl/BackgroundCanvas';
import Navbar from './components/navigation/Navbar';

// 17 Mapped Sections
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import BranchesSection from './components/sections/BranchesSection';
import StatsSection from './components/sections/StatsSection';
import ServicesSection from './components/sections/ServicesSection';
import BrandsSection from './components/sections/BrandsSection';
import SocialDeepDiveSection from './components/sections/SocialDeepDiveSection';
import CaseStudiesSection from './components/sections/CaseStudiesSection';
import TeamSection from './components/sections/TeamSection';
import InsightsSection from './components/sections/InsightsSection';
import CollabsCelebritiesSection from './components/sections/CollabsCelebritiesSection';
import OutdoorMediaSection from './components/sections/OutdoorMediaSection';
import PhotoshootsSection from './components/sections/PhotoshootsSection';
import WebsitesSection from './components/sections/WebsitesSection';
import PerformanceSection from './components/sections/PerformanceSection';
import DesignShowcaseSection from './components/sections/DesignShowcaseSection';
import FooterSection from './components/sections/FooterSection';

export const App = () => {
  // Initialize Lenis smooth scroll
  useLenis();

  // Initialize GSAP ScrollTrigger reveals and parallax
  useGsapScrollTrigger();

  return (
    <div className="relative min-h-screen w-full bg-[#0A0A0A] text-white selection:bg-[#F2E206] selection:text-black">
      {/* 1. Persistent WebGL Background Layer (Canvas) */}
      <BackgroundCanvas />

      {/* 2. Floating Navbar */}
      <Navbar />

      {/* 3. Scrollable Sections (Ordered 1 to 17 mapping all 40 PDF slides) */}
      <main className="relative z-10 w-full flex flex-col">
        {/* 1. Hero / Cover (page-01) */}
        <HeroSection />

        {/* 2. About Us (page-02) */}
        <AboutSection />

        {/* 3. Our Branches (page-03) */}
        <BranchesSection />

        {/* 4. Stats (page-04) */}
        <StatsSection />

        {/* 5. Our Services (page-05) */}
        <ServicesSection />

        {/* 6. Curated Brand Partnerships (pages-06 -> 10) */}
        <BrandsSection />

        {/* 7. Social-Media Marketing deep-dive (page-11) */}
        <SocialDeepDiveSection />

        {/* 8. Case Studies (pages-12 -> 20) */}
        <CaseStudiesSection />

        {/* 9. Our Team (page-21) */}
        <TeamSection />

        {/* 10. Our Insights (page-22) */}
        <InsightsSection />

        {/* 11. Collaborations & Celebrity Partnerships (pages-23 -> 24) */}
        <CollabsCelebritiesSection />

        {/* 12. Print & Out-door Media (page-25) */}
        <OutdoorMediaSection />

        {/* 13. Photoshoot & Production Portfolio (pages-26 -> 28) */}
        <PhotoshootsSection />

        {/* 14. Website & Application Portfolio (pages-29 -> 30) */}
        <WebsitesSection />

        {/* 15. Performance Marketing (page-31) */}
        <PerformanceSection />

        {/* 16. Design & Branding Showcase (pages-32 -> 38) */}
        <DesignShowcaseSection />

        {/* 17. Closing / Contact (Footer) (pages-39 -> 40) */}
        <FooterSection />
      </main>
    </div>
  );
};

export default App;
