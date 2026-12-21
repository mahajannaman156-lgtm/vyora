import { HOW_IT_WORKS_STEPS } from '../data/siteData';

export default function HowItWorksSection() {
  return (
    <section className="section steps-section" id="how-it-works">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Simple Process</p>
          <h2 className="section-title">How it works</h2>
          <p className="section-subtitle">
            Four straightforward steps from your first call to stocked shelves.
          </p>
        </div>

        <ol className="steps-grid">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <li key={step.number} className="card step-card">
              <span className="step-number" aria-hidden="true">
                {step.number}
              </span>
              <h3 className="card-title">{step.title}</h3>
              <p className="card-text">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
