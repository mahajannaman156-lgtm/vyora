import { useEffect, useRef, useState } from 'react';
import { STATS, STATS_NOTE } from '../data/siteData';

export default function StatsStrip({ prefersReducedMotion }) {
  const sectionRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(prefersReducedMotion);
  const [values, setValues] = useState(() =>
    STATS.map((stat) => (prefersReducedMotion ? stat.target : 0))
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setHasEntered(true);
      setValues(STATS.map((stat) => stat.target));
      return undefined;
    }

    const node = sectionRef.current;
    if (!node || !('IntersectionObserver' in window)) {
      setHasEntered(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!hasEntered || prefersReducedMotion) return undefined;

    const duration = 1200;
    const startTime = performance.now();
    let frameId = null;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setValues(STATS.map((stat) => Math.round(eased * stat.target)));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [hasEntered, prefersReducedMotion]);

  return (
    <section
      className="stats-section"
      aria-label="Key wholesale figures"
      ref={sectionRef}
    >
      <div className="container">
        <div className="stats-grid">
          {STATS.map((stat, index) => (
            <div key={stat.id} className="stat-item">
              <p className="stat-number">
                <span>
                  {values[index].toLocaleString()}
                  {stat.suffix}
                </span>
              </p>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
        <p className="sample-note">{STATS_NOTE}</p>
      </div>
    </section>
  );
}
