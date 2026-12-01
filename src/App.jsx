import React, { Suspense, lazy } from 'react';
import useLenis from './hooks/useLenis';
import useGsapScrollTrigger from './hooks/useGsapScrollTrigger';
import Preloader from './components/common/Preloader';
import Navbar from './components/navigation/Navbar';

// Above-the-fold sections loaded immediately
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import BranchesSection from './components/sections/BranchesSection';

// Lazy-load WebGL background + below-the-fold sections for fast first paint & smooth chunking
const BackgroundCanvas = lazy(() => import('./components/webgl/BackgroundCanvas'));
const StatsSection = lazy(() => import('./components/sections/StatsSection'));
const ServicesSection = lazy(() => import('./components/sections/ServicesSection'));
const BrandsSection = lazy(() => import('./components/sections/BrandsSection'));
const SocialDeepDiveSection = lazy(() => import('./components/sections/SocialDeepDiveSection'));
const CaseStudiesSection = lazy(() => import('./components/sections/CaseStudiesSection'));
const TeamSection = lazy(() => import('./components/sections/TeamSection'));
const InsightsSection = lazy(() => import('./components/sections/InsightsSection'));
const CollabsCelebritiesSection = lazy(() => import('./components/sections/CollabsCelebritiesSection'));
const OutdoorMediaSection = lazy(() => import('./components/sections/OutdoorMediaSection'));
const PhotoshootsSection = lazy(() => import('./components/sections/PhotoshootsSection'));
const WebsitesSection = lazy(() => import('./components/sections/WebsitesSection'));
const PerformanceSection = lazy(() => import('./components/sections/PerformanceSection'));
const DesignShowcaseSection = lazy(() => import('./components/sections/DesignShowcaseSection'));
const FooterSection = lazy(() => import('./components/sections/FooterSection'));

const SectionFallback = () => (
  <div className="w-full min-h-[40vh] flex items-center justify-center border-t border-white/5">
    <div className="w-8 h-8 rounded-full border-2 border-[#F2E206]/30 border-t-[#F2E206] animate-spin" />
  </div>
);

export const App = () => {
  // Initialize Lenis smooth scroll
  useLenis();

  // Initialize GPU-accelerated reveal & parallax triggers
  useGsapScrollTrigger();

  return (
    <div className="relative min-h-screen w-full bg-[#0A0A0A] text-white selection:bg-[#F2E206] selection:text-black overflow-x-clip">
      {/* 0. Branded Preloader */}
      <Preloader />

      {/* 1. Ambient Background Layer */}
      <Suspense fallback={<div className="fixed inset-0 bg-[#0A0A0A] -z-10" />}>
        <BackgroundCanvas />
      </Suspense>

      {/* 2. Floating Navbar */}
      <Navbar />

      {/* 3. Scrollable Sections */}
      <main className="relative z-10 w-full flex flex-col">
        <HeroSection />
        <AboutSection />
        <BranchesSection />

        <Suspense fallback={<SectionFallback />}>
          <StatsSection />
          <ServicesSection />
          <BrandsSection />
          <SocialDeepDiveSection />
          <CaseStudiesSection />
          <TeamSection />
          <InsightsSection />
          <CollabsCelebritiesSection />
          <OutdoorMediaSection />
          <PhotoshootsSection />
          <WebsitesSection />
          <PerformanceSection />
          <DesignShowcaseSection />
          <FooterSection />
        </Suspense>
      </main>
    </div>
  );
};

export default App;
