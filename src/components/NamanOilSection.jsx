import { NAMAN_OIL_SHOWCASE } from '../data/siteData';

export default function NamanOilSection({ onNavigate }) {
  return (
    <section className="section naman-section" id="naman-oil">
      <div className="container">
        <div className="naman-showcase">
          <div className="naman-glow" aria-hidden="true" />

          <div className="naman-header">
            <div className="naman-header-copy">
              <div className="naman-badges">
                <span className="featured-badge">{NAMAN_OIL_SHOWCASE.badge}</span>
                <span className="naman-tagline">{NAMAN_OIL_SHOWCASE.tagline}</span>
              </div>
              <p className="featured-eyebrow">{NAMAN_OIL_SHOWCASE.eyebrow}</p>
              <h2 className="naman-title">{NAMAN_OIL_SHOWCASE.title}</h2>
              <p className="naman-description">{NAMAN_OIL_SHOWCASE.description}</p>
            </div>

            <div className="naman-header-action">
              <a
                className="btn btn-gold"
                href="#contact"
                onClick={(event) => onNavigate?.(event, '#contact')}
              >
                Enquire for wholesale rates
              </a>
            </div>
          </div>

          <div className="naman-grid">
            {NAMAN_OIL_SHOWCASE.products.map((product) => (
              <figure key={product.id} className="naman-card">
                <div
                  className={`naman-card-media${
                    product.darkBg ? ' is-dark-bg' : ' is-light-bg'
                  }`}
                >
                  <img
                    className="naman-card-image"
                    src={product.image}
                    alt={product.alt}
                    width="600"
                    height="600"
                    loading="lazy"
                  />
                </div>
                <figcaption className="naman-card-body">
                  <span className="naman-card-tag">{product.tag}</span>
                  <h3 className="naman-card-name">{product.name}</h3>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
