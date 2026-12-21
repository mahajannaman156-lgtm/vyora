import { useCallback } from 'react';
import useReducedMotion from './hooks/useReducedMotion';
import Navbar from './components/Navbar';
import HeroSlideshow from './components/HeroSlideshow';
import StatsStrip from './components/StatsStrip';
import AboutSection from './components/AboutSection';
import NamanOilSection from './components/NamanOilSection';
import ProductsSection from './components/ProductsSection';
import GalleryMarquee from './components/GalleryMarquee';
import ContactSection from './components/ContactSection';
import HowItWorksSection from './components/HowItWorksSection';
import Footer from './components/Footer';

export default function App() {
  const prefersReducedMotion = useReducedMotion();

  const handleNavigate = useCallback(
    (event, targetId) => {
      if (!targetId || !targetId.startsWith('#')) return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const headerEl = document.getElementById('site-header');
      const headerOffset = headerEl ? headerEl.offsetHeight : 0;
      const topPosition =
        targetId === '#top'
          ? 0
          : targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({
        top: Math.max(0, topPosition),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    },
    [prefersReducedMotion]
  );

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Navbar onNavigate={handleNavigate} />

      <main id="main-content">
        {/* 1. Hero slideshow */}
        <HeroSlideshow
          prefersReducedMotion={prefersReducedMotion}
          onNavigate={handleNavigate}
        />

        {/* 2. Stats strip */}
        <StatsStrip prefersReducedMotion={prefersReducedMotion} />

        {/* 3. About us */}
        <AboutSection />

        {/* 4. Flagship Brand Showcase: Naman Oil */}
        <NamanOilSection onNavigate={handleNavigate} />

        {/* 5. Products */}
        <ProductsSection />

        {/* 5. Moving photos strip */}
        <GalleryMarquee />

        {/* 6. Contact */}
        <ContactSection />

        {/* 7. How it works */}
        <HowItWorksSection />
      </main>

      {/* 8. Footer */}
      <Footer onNavigate={handleNavigate} />
    </>
  );
}
