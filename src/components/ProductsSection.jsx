https://github.com/mahajannaman156-lgtm/vyora.gitimport { useState } from 'react';
import { PRODUCT_CATEGORIES } from '../data/siteData';
import { Icon } from './Icons';

export default function ProductsSection() {
  const [expandedId, setExpandedId] = useState(null);

  const expandedCategory = PRODUCT_CATEGORIES.find(
    (category) => category.id === expandedId
  );

  const handleToggle = (categoryId) => {
    setExpandedId((current) => (current === categoryId ? null : categoryId));
  };

  return (
    <section className="section products-section" id="products">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">What We Supply</p>
          <h2 className="section-title">Everyday categories under one roof</h2>
          <p className="section-subtitle">
            Click any category below to expand and view the products we stock.
          </p>
        </div>

        <div className="products-grid">
          {PRODUCT_CATEGORIES.map((category) => {
            const isOpen = category.id === expandedId;
            return (
              <button
                key={category.id}
                type="button"
                className={`card product-card${isOpen ? ' is-expanded' : ''}`}
                aria-expanded={isOpen}
                aria-controls={isOpen ? `panel-${category.id}` : undefined}
                onClick={() => handleToggle(category.id)}
              >
                <div className="product-card-head">
                  <span className="product-icon">
                    <Icon name={category.icon} />
                  </span>
                  <h3 className="card-title">{category.name}</h3>
                </div>

                <ul className="tag-list">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className={`tag${item.featured ? ' tag-featured' : ''}`}
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>

                <div className="product-card-footer">
                  <span className="product-toggle-label">
                    {isOpen ? 'Hide items' : `View ${category.items.length} items`}
                  </span>
                  <span className="product-chevron" aria-hidden="true">
                    <Icon name="chevron-down" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {expandedCategory && (
          <div
            key={expandedCategory.id}
            id={`panel-${expandedCategory.id}`}
            className="category-panel"
            role="region"
            aria-label={`${expandedCategory.name} products`}
          >
            <div className="category-panel-head">
              <div className="category-panel-title-wrap">
                <span className="product-icon panel-icon">
                  <Icon name={expandedCategory.icon} />
                </span>
                <div>
                  <h3 className="category-panel-title">{expandedCategory.name}</h3>
                  <p className="category-panel-count">
                    {expandedCategory.items.length} products
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="panel-close-btn"
                aria-label={`Close ${expandedCategory.name}`}
                onClick={() => setExpandedId(null)}
              >
                <Icon name="close" />
                <span>Close</span>
              </button>
            </div>

            <div className="product-items-grid">
              {expandedCategory.items.map((item) => (
                <figure
                  key={item.name}
                  className={`product-item-card${item.featured ? ' is-featured' : ''}`}
                >
                  {item.featured && (
                    <span className="product-item-badge">Featured</span>
                  )}
                  <div className="product-item-image-wrap">
                    <img
                      className="product-item-image"
                      src={item.image}
                      alt={item.name}
                      width="640"
                      height="480"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="product-item-name">
                    {item.name}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
