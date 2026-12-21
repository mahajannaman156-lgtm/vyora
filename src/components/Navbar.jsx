import { useEffect, useState } from 'react';
import { BRAND } from '../data/siteData';

export default function Navbar({ onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleLinkClick = (event, targetId) => {
    setIsMenuOpen(false);
    onNavigate(event, targetId);
  };

  return (
    <header
      className={`site-header${isScrolled ? ' is-scrolled' : ''}`}
      id="site-header"
    >
      <div className="container header-inner">
        <a
          className="brand"
          href="#top"
          aria-label="Vyora home"
          onClick={(event) => handleLinkClick(event, '#top')}
        >
          <img
            className="brand-logo"
            src={BRAND.logoSrc}
            alt={BRAND.logoAlt}
            width="40"
            height="40"
          />
          <span className="brand-name">{BRAND.name}</span>
        </a>

        <button
          className="nav-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="primary-nav"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
        </button>

        <nav
          className={`primary-nav${isMenuOpen ? ' is-open' : ''}`}
          id="primary-nav"
          aria-label="Primary"
        >
          <ul className="nav-list">
            <li>
              <a
                className="nav-link"
                href="#products"
                onClick={(event) => handleLinkClick(event, '#products')}
              >
                Products
              </a>
            </li>
            <li>
              <a
                className="nav-link"
                href="#about"
                onClick={(event) => handleLinkClick(event, '#about')}
              >
                About us
              </a>
            </li>
            <li>
              <a
                className="btn btn-gold btn-sm nav-cta"
                href="#contact"
                onClick={(event) => handleLinkClick(event, '#contact')}
              >
                Contact us
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
