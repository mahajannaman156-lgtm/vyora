import { useEffect, useState } from 'react';
import { HERO_SLIDES, SLIDE_INTERVAL_MS } from '../data/siteData';

export default function HeroSlideshow({ prefersReducedMotion, onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return undefined;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((current) => (current + 1) % HERO_SLIDES.length);
      }
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsPaused(false);
    }
  };

  return (
    <section
      className="hero"
      id="top"
      aria-roledescription="carousel"
      aria-label="Featured highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={handleBlur}
    >
      <div className="hero-slides">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const HeadingTag = index === 0 ? 'h1' : 'h2';

          return (
            <article
              key={slide.id}
              className={`hero-slide${isActive ? ' is-active' : ''}`}
              aria-hidden={!isActive}
            >
              <img
                className="hero-image"
                src={slide.image}
                alt={slide.alt}
                width="1600"
                height="900"
                style={slide.objectPosition ? { objectPosition: slide.objectPosition } : undefined}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : undefined}
              />
              <div className="hero-scrim" aria-hidden="true" />
              <div className="container">
                <div className="hero-content">
                  <p className="hero-eyebrow">{slide.eyebrow}</p>
                  <HeadingTag className="hero-title">{slide.title}</HeadingTag>
                  <p className="hero-subtitle">{slide.subtitle}</p>
                  <div className="hero-actions">
                    <a
                      className="btn btn-gold"
                      href="#products"
                      onClick={(event) => onNavigate(event, '#products')}
                    >
                      Browse products
                    </a>
                    <a
                      className="btn btn-outline-light"
                      href="#contact"
                      onClick={(event) => onNavigate(event, '#contact')}
                    >
                      Contact us
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
