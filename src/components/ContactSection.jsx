import { CONTACT_INFO } from '../data/siteData';
import { Icon } from './Icons';

export default function ContactSection() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-card">
          <div className="contact-intro">
            <p className="section-eyebrow section-eyebrow-gold">Stock With Vyora</p>
            <h2 className="section-title contact-title">Ready to stock your store?</h2>
            <p className="contact-text">
              Reach out to discuss product availability, wholesale rates, and regular
              restocking tailored to your shop. Our team is happy to share our latest
              trade price list.
            </p>
          </div>

          <div className="contact-details">
            <div className="contact-item">
              <span className="contact-icon">
                <Icon name="phone" />
              </span>
              <div>
                <p className="contact-label">Phone</p>
                <a className="contact-value" href={`tel:${CONTACT_INFO.phone}`}>
                  {CONTACT_INFO.phone}
                </a>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">
                <Icon name="mail" />
              </span>
              <div>
                <p className="contact-label">Email</p>
                <a className="contact-value" href={`mailto:${CONTACT_INFO.email}`}>
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-icon">
                <Icon name="pin" />
              </span>
              <div>
                <p className="contact-label">Address</p>
                <p className="contact-value">{CONTACT_INFO.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
