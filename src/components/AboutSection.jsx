import { ABOUT } from '../data/siteData';
import { Icon } from './Icons';

export default function AboutSection() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="about-layout">
          <div className="about-copy">
            <p className="section-eyebrow">{ABOUT.eyebrow}</p>
            <h2 className="section-title">{ABOUT.title}</h2>
            {ABOUT.paragraphs.map((paragraph, index) => (
              <p key={index} className="section-text">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="highlight-grid">
            {ABOUT.highlights.map((item) => (
              <article key={item.id} className="card highlight-card">
                <div className="icon-badge">
                  <Icon name={item.icon} />
                </div>
                <h3 className="card-title">{item.title}</h3>
                <p className="card-text">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
