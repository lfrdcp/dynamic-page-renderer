import React from 'react'

export default function FeaturesBlock({ heading, items = [] }) {
  return (
    <section className="features-block">
      {heading && <h2>{heading}</h2>}
      <div className="features-grid">
        {items.map((item, i) => (
          <div key={i} className="feature-card">
            <span className="feature-icon">{item.icon}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
