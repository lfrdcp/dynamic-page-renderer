import React from 'react'

export default function PricingBlock({ heading, plans = [] }) {
  return (
    <section className="pricing-block">
      {heading && <h2>{heading}</h2>}
      <div className="pricing-grid">
        {plans.map((plan, i) => (
          <div key={i} className="pricing-card">
            <h3>{plan.name}</h3>
            <p className="price">${plan.price}<span>/mo</span></p>
            <ul>
              {plan.features.map((f, j) => (
                <li key={j}>✓ {f}</li>
              ))}
            </ul>
            <button>Choose {plan.name}</button>
          </div>
        ))}
      </div>
    </section>
  );
}
