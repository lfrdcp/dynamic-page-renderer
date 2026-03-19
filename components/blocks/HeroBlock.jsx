import React from 'react'

export default function HeroBlock({ title, subtitle, image, cta }) {
  return (
    <section className="hero-block">
      <div className="hero-content">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {cta && <button className="cta-btn">{cta}</button>}
      </div>
      {image && (
        <div className="hero-image-wrapper">
          <img
            src={image}
            alt={title}
            width={1200}
            height={600}
            fetchPriority="high"
            loading="eager"
          />
        </div>
      )}
    </section>
  );
}
