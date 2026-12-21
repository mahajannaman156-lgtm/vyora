import { GALLERY_TILES } from '../data/siteData';

export default function GalleryMarquee() {
  return (
    <section className="section gallery-section" id="gallery">
      <div className="container">
        <div className="section-header section-header-compact">
          <p className="section-eyebrow">Inside Vyora</p>
          <h2 className="section-title">From our warehouse to your shelf</h2>
          <p className="section-subtitle">
            Real moments from our warehouse, stock handling, packing, and dispatch operations.
          </p>
        </div>
      </div>

      <div className="marquee" aria-label="Operations gallery">
        <div className="marquee-track">
          {/* Primary set of tiles */}
          <div className="marquee-group">
            {GALLERY_TILES.map((tile) => (
              <figure key={tile.id} className="gallery-tile">
                <img
                  src={tile.image}
                  alt={tile.alt}
                  width="640"
                  height="420"
                  style={tile.objectPosition ? { objectPosition: tile.objectPosition } : undefined}
                  loading="lazy"
                />
                <figcaption className="gallery-caption">{tile.caption}</figcaption>
              </figure>
            ))}
          </div>

          {/* Duplicate set for seamless infinite scrolling */}
          <div className="marquee-group" aria-hidden="true">
            {GALLERY_TILES.map((tile) => (
              <figure key={`${tile.id}-dup`} className="gallery-tile">
                <img
                  src={tile.image}
                  alt=""
                  width="640"
                  height="420"
                  style={tile.objectPosition ? { objectPosition: tile.objectPosition } : undefined}
                  loading="lazy"
                />
                <figcaption className="gallery-caption">{tile.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
