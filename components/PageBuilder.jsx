import React from 'react'
import HeroBlock from "./blocks/HeroBlock";
import FeaturesBlock from "./blocks/FeaturesBlock";
import PricingBlock from "./blocks/PricingBlock";

// Registry of known components
const COMPONENT_REGISTRY = {
  hero: HeroBlock,
  features: FeaturesBlock,
  pricing: PricingBlock,
};

// Fallback for unknown component types — prevents crash
function UnknownBlock({ type }) {
  console.warn(`[PageBuilder] Unknown component type: "${type}". Skipping render.`);
  return (
    <div className="unknown-block" role="alert" aria-label={`Unknown block: ${type}`}>
      <p>⚠️ Component &quot;{type}&quot; is not registered.</p>
    </div>
  );
}

export default function PageBuilder({ blocks = [] }) {
  if (!Array.isArray(blocks) || blocks.length === 0) {
    return <p>No blocks to render.</p>;
  }

  return (
    <main>
      {blocks.map((block, index) => {
        const { type, props = {} } = block;

        // Gracefully handle missing type
        if (!type || typeof type !== "string") {
          console.warn(`[PageBuilder] Block at index ${index} has no valid type.`);
          return <UnknownBlock key={index} type="undefined" />;
        }

        const Component = COMPONENT_REGISTRY[type.toLowerCase()];

        if (!Component) {
          return <UnknownBlock key={index} type={type} />;
        }

        return <Component key={`${type}-${index}`} {...props} />;
      })}
    </main>
  );
}
