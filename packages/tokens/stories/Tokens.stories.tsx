import React, { useState } from "react";
import { Meta, StoryObj } from "@storybook/react";
import COLORS from "../src/colors.json";
import LAYOUT from "../src/layout.json";
import RADIUS from "../src/radius.json";
import SHADOWS from "../src/shadows.json";

import "./story.scss";
interface TokenCardProps {
  name: string;
  value: string;
  type: string;
  style?: React.CSSProperties;
}

// Token Card
const TokenCard = ({ name, value, type, style, ...rest }: TokenCardProps) => {
  const innerStyle: React.CSSProperties = {};

  if (type === "color") {
    innerStyle.backgroundColor = `var(--${name})`;
    innerStyle.width = "100%";
    innerStyle.height = 80;
    innerStyle.borderBottom = "0.5px solid var(--tertiary-border-base)";
  } else if (type === "radius") {
    innerStyle.width = 100;
    innerStyle.height = 100;
    innerStyle.backgroundColor = "#0079CB20";
    innerStyle.border = "1px solid #ccc";
    innerStyle.borderRadius = value;
  } else if (type === "shadow") {
    innerStyle.width = 180;
    innerStyle.height = 90;
    innerStyle.boxShadow = value;
    innerStyle.backgroundColor = "#0079CB20";
    innerStyle.border = "1px solid #ccc";
    innerStyle.borderRadius = "var(--radius-md)";
  } else if (type === "animation") {
    innerStyle.padding = "8px 12px";
    innerStyle.backgroundColor = "#0079CB10";
    innerStyle.border = "1px solid #ccc";
  } else if (type === "spacing") {
    ((innerStyle.display = "flex"), (innerStyle.gap = `var(--${name})`));
  }

  return type !== "spacing" ? (
    <div className="card-wrapper" style={style}>
      <div style={innerStyle}></div>
      <div
        style={{
          marginTop: 4,
          width: "100%",
          fontSize: "1.2em",
        }}
      >
        --{name}
      </div>
      <div style={{ fontSize: "1em", color: "var(--foreground)" }}>{value}</div>
    </div>
  ) : (
    <div className="card-wrapper" style={style} data-type="spacing" {...rest}>
      <div style={{ marginBottom: "16px", ...innerStyle }}>
        <div
          style={{
            height: 120,
            width: 60,
            background: "#0079CB20",
            border: "1px solid #ccc",
          }}
        ></div>
        <div
          style={{
            height: 120,
            width: 60,
            background: "#0079CB20",
            border: "1px solid #ccc",
          }}
        ></div>
      </div>
      <div>--{name}</div>
      <div>{value}</div>
    </div>
  );
};

// Helper to flatten nested objects
const flattenTokens = (
  obj: any,
  prefix = "",
): { name: string; value: string }[] =>
  Object.entries(obj).flatMap(([key, value]) => {
    const tokenKey = key.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
    const name = prefix ? `${prefix}-${tokenKey}` : tokenKey;
    if (typeof value === "string" || typeof value === "number") {
      return [{ name, value: String(value) }];
    } else {
      return flattenTokens(value, name);
    }
  });

const TokensPage = () => null;
TokensPage.displayName = "Tokens";

// Meta
const meta: Meta = {
  title: "Atoms/Tokens",
  component: TokensPage,
  tags: [],
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: { disable: true },
    // suppress docgen warning for this file
    reactDocgen: "none",
  },
};
export default meta;

// Colors
export const Colors: StoryObj = {
  render: () => {
    const flattened = flattenTokens(COLORS);
    return (
      <div className="colors-grid">
        {flattened.map((token) => (
          <TokenCard
            key={token.name}
            name={token.name}
            value={token.value}
            type="color"
          />
        ))}
      </div>
    );
  },
};

// Spacing
export const Spacing: StoryObj = {
  render: () => {
    const flattened = flattenTokens(LAYOUT.spacing, "layout-spacing");
    return (
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
        }}
      >
        {flattened.map((token) => (
          <TokenCard
            key={token.name}
            name={token.name}
            value={token.value}
            type="spacing"
            style={{
              padding: "var(--layout-spacing-md)",
              background: "var(--grey100)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadows-md)",
              justifyItems: "center",
            }}
          />
        ))}
      </div>
    );
  },
};

// Radius
export const Radius: StoryObj = {
  render: () => {
    const flattened = flattenTokens(RADIUS, "radius");
    return (
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          maxWidth: 1440,
          margin: "0 auto",
          justifyContent: "center",
          gap: "16px",
        }}
      >
        {flattened.map((token) => (
          <TokenCard
            style={{
              padding: "var(--layout-spacing-md)",
              background: "var(--background)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadows-md)",
              justifyItems: "center",
            }}
            key={token.name}
            name={token.name}
            value={token.value}
            type="radius"
          />
        ))}
      </div>
    );
  },
};

// Shadows
export const Shadows: StoryObj = {
  render: () => {
    const flattened = flattenTokens(SHADOWS, "shadows");
    return (
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          maxWidth: 1440,
          margin: "0 auto",
          justifyContent: "center",
          gap: "16px",
        }}
      >
        {flattened.map((token) => (
          <TokenCard
            key={token.name}
            name={token.name}
            value={token.value}
            type="shadow"
            style={{
              justifyItems: "center",
              padding: "var(--layout-spacing-md)",
              border: ".5px solid var(--tertiary-border-base)",
              borderRadius: "var(--radius-lg)",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              background: "var(--background)",
            }}
          />
        ))}
      </div>
    );
  },
};

// Animation
const AnimatedBox = ({
  animationStyle,
}: {
  animationStyle: React.CSSProperties;
}) => {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        alignItems: "center",
      }}
    >
      <div
        key={count} // Re-mounting triggers the animation
        onClick={() => setCount((c) => c + 1)}
        style={{
          width: "80px",
          height: "80px",
          background: "var(--background, #1a1a1a)",
          border: "2px solid var(--secondary-base)",
          borderRadius: "8px",
          cursor: "pointer",
          animationName: "slideRight",
          animationIterationCount: "infinite",
          ...animationStyle,
        }}
      />
      <button
        onClick={() => setCount((c) => c + 1)}
        style={{
          fontSize: "10px",
          background: "#333",
          color: "#fff",
          border: "none",
          padding: "4px",
        }}
      >
        Re-run
      </button>
      <style>{`
        @keyframes slideRight {
          from { transform: translateX(-20px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export const AllAnimations: StoryObj = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--layout-spacing-xl)",
        padding: "var(--layout-spacing-xl)",
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      {/* SECTION */}
      {[
        {
          title: "Durations",
          items: ["xs", "sm", "md", "lg", "xl"],
          render: (size: string) => (
            <AnimatedBox
              animationStyle={{
                animationDuration: `var(--animation-duration-${size})`,
              }}
            />
          ),
        },
        {
          title: "Easings",
          items: ["ease-in", "ease-out", "ease-in-out", "linear"],
          render: (ease: string) => (
            <AnimatedBox
              animationStyle={{
                animationDuration: "var(--animation-duration-xl)",
                animationTimingFunction: `var(--animation-easing-${ease})`,
              }}
            />
          ),
        },
        {
          title: "Delays",
          items: ["xs", "sm", "md"],
          render: (delay: string) => (
            <AnimatedBox
              animationStyle={{
                animationDuration: "var(--animation-duration-md)",
                animationDelay: `var(--animation-delay-${delay})`,
                animationFillMode: "both",
              }}
            />
          ),
        },
      ].map((section) => (
        <section key={section.title}>
          <h3
            style={{
              marginBottom: "var(--layout-spacing-md)",
              fontSize: "var(--font-size-lg)",
              fontWeight: "var(--font-weight-semibold)",
            }}
          >
            {section.title}
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))",
              gap: "var(--layout-spacing-md)",
            }}
          >
            {section.items.map((item) => (
              <div
                key={item}
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)",
                  padding: "var(--layout-spacing-md)",
                  textAlign: "center",
                  boxShadow: "var(--shadows-sm)",
                }}
              >
                {section.render(item)}

                <div
                  style={{
                    marginTop: "var(--layout-spacing-sm)",
                    fontSize: "var(--font-size-sm)",
                    color: "var(--muted-foreground)",
                  }}
                >
                  {item}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
};
