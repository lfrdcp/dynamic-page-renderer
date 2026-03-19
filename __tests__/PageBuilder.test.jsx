import { render, screen } from "@testing-library/react";
import PageBuilder from "../components/PageBuilder";

// ─── Known blocks ─────────────────────────────────────────────────────────────

describe("PageBuilder – known blocks", () => {
  it("renders a hero block with correct title", () => {
    const blocks = [
      { type: "hero", props: { title: "Hello World", cta: "Start" } },
    ];
    render(<PageBuilder blocks={blocks} />);
    expect(screen.getByText("Hello World")).toBeInTheDocument();
  });

  it("renders a pricing block with plan names", () => {
    const blocks = [
      {
        type: "pricing",
        props: {
          heading: "Pricing",
          plans: [{ name: "Pro", price: 49, features: ["Unlimited"] }],
        },
      },
    ];
    render(<PageBuilder blocks={blocks} />);
    expect(screen.getByText("Pro")).toBeInTheDocument();
    expect(screen.getByText("Pricing")).toBeInTheDocument();
  });

  it("renders a features block with all items", () => {
    const blocks = [
      {
        type: "features",
        props: {
          heading: "Features",
          items: [
            { icon: "🔒", title: "Secure", description: "Safe" },
            { icon: "⚡", title: "Fast", description: "Quick" },
          ],
        },
      },
    ];
    render(<PageBuilder blocks={blocks} />);
    expect(screen.getByText("Secure")).toBeInTheDocument();
    expect(screen.getByText("Fast")).toBeInTheDocument();
  });

  it("renders multiple blocks in correct order", () => {
    const blocks = [
      { type: "hero", props: { title: "Hero Section" } },
      { type: "pricing", props: { heading: "Plans", plans: [] } },
    ];
    render(<PageBuilder blocks={blocks} />);
    expect(screen.getByText("Hero Section")).toBeInTheDocument();
    expect(screen.getByText("Plans")).toBeInTheDocument();
  });
});

// ─── Unknown / unregistered component types (AI Twist) ────────────────────────

describe("PageBuilder – unknown component types (AI Twist)", () => {
  it("does NOT crash when an unknown type 'slider' is received", () => {
    const blocks = [{ type: "slider", props: { slides: ["A", "B"] } }];
    // Should render without throwing
    expect(() => render(<PageBuilder blocks={blocks} />)).not.toThrow();
  });

  it("shows a warning UI for unknown component types", () => {
    const blocks = [{ type: "slider", props: {} }];
    render(<PageBuilder blocks={blocks} />);
    expect(screen.getByText(/slider/i)).toBeInTheDocument();
  });

  it("renders known blocks alongside unknown ones without crashing", () => {
    const blocks = [
      { type: "hero", props: { title: "Still Works" } },
      { type: "slider", props: {} },
      { type: "carousel", props: {} },
    ];
    expect(() => render(<PageBuilder blocks={blocks} />)).not.toThrow();
    expect(screen.getByText("Still Works")).toBeInTheDocument();
  });

  it("handles block with no type gracefully", () => {
    const blocks = [{ props: { foo: "bar" } }];
    expect(() => render(<PageBuilder blocks={blocks} />)).not.toThrow();
  });

  it("handles block with null type gracefully", () => {
    const blocks = [{ type: null, props: {} }];
    expect(() => render(<PageBuilder blocks={blocks} />)).not.toThrow();
  });

  it("handles type with different casing (e.g. 'HERO')", () => {
    const blocks = [{ type: "HERO", props: { title: "Case Insensitive" } }];
    render(<PageBuilder blocks={blocks} />);
    expect(screen.getByText("Case Insensitive")).toBeInTheDocument();
  });
});

// ─── Edge cases ───────────────────────────────────────────────────────────────

describe("PageBuilder – edge cases", () => {
  it("renders empty state when blocks array is empty", () => {
    render(<PageBuilder blocks={[]} />);
    expect(screen.getByText(/no blocks/i)).toBeInTheDocument();
  });

  it("renders empty state when blocks prop is undefined", () => {
    render(<PageBuilder />);
    expect(screen.getByText(/no blocks/i)).toBeInTheDocument();
  });

  it("handles blocks with empty props object", () => {
    const blocks = [{ type: "hero", props: {} }];
    expect(() => render(<PageBuilder blocks={blocks} />)).not.toThrow();
  });
});
