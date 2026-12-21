import { BRAND, CONTACT_INFO } from '../data/siteData';

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a
            className="brand brand-footer"
            href="#top"
            aria-label="Back to top of Vyora"
            onClick={(event) => onNavigate(event, '#top')}
          >
            <img
              className="brand-logo"
              src={BRAND.logoSrc}
              alt={BRAND.logoAlt}
              width="40"
              height="40"
              loading="lazy"
            />
            <span className="brand-name">{BRAND.name}</span>
          </a>
          <p className="footer-desc">{BRAND.footerDescription}</p>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Contact</h3>
          <ul className="footer-list">
            <li>
              <span>Phone:</span>{' '}
              <a href={`tel:${CONTACT_INFO.phone}`}>{CONTACT_INFO.phone}</a>
            </li>
            <li>
              <span>Email:</span>{' '}
              <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
            </li>
            <li>
              <span>Address:</span> {CONTACT_INFO.address}
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Office Address</h3>
          <ul className="footer-list">
            <li>{CONTACT_INFO.officeAddress}</li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; {currentYear} Vyora. All rights reserved.</p>
      </div>
    </footer>
  );
}
