import React from "react";
import { ContentTemplate } from "../../src/ContentTemplate";
import "./mocks.css";

export const mockNav = ["Home", "Articles", "Guides", "About"];

export const mockArticle = {
  title: "Designing layouts with named grid lines",
  lede:
    "Named grid lines let a single container hold a readable text column, a wider belt for media, and full-bleed sections — without nested wrappers.",
  paragraphs: [
    "Long-form content reads best at around 60–75 characters per line. The content column keeps paragraphs comfortable, while the surrounding tracks absorb the remaining space.",
    "When an image or table needs more room, it can step out into the wide belt. It still aligns with the page header and footer because they share the same grid.",
    "Full-bleed sections span the entire viewport. Nest another ContentTemplate inside to keep inner text aligned with everything else on the page.",
  ],
  quote: "Layout should get out of the way of the content.",
  features: [
    { title: "Readable", body: "A constrained column for long-form text." },
    { title: "Aligned", body: "Header, body and footer share the same belt." },
    { title: "Expressive", body: "Break out to wide or full bleed when needed." },
  ],
};

export const MockMedia: React.FC<{ label: string; ratio?: string; bleed?: boolean }> = ({
  label,
  ratio,
  bleed,
}) => (
  <div
    role="img"
    aria-label={label}
    className={bleed ? "mock-media mock-media--bleed" : "mock-media"}
    style={ratio ? ({ "--mock-ratio": ratio } as React.CSSProperties) : undefined}
  >
    {label}
  </div>
);

export const MockHeader: React.FC = () => (
  <header className="mock-header">
    <ContentTemplate>
      <ContentTemplate.Wide className="mock-header__bar">
        <span className="mock-header__brand">Simple UI</span>
        <nav aria-label="Primary">
          <ul className="mock-nav">
            {mockNav.map((item) => (
              <li key={item}>
                <a href="#">{item}</a>
              </li>
            ))}
          </ul>
        </nav>
      </ContentTemplate.Wide>
    </ContentTemplate>
  </header>
);

export const MockFooter: React.FC = () => (
  <footer className="mock-footer">
    <ContentTemplate>
      <ContentTemplate.Wide className="mock-footer__bar">
        <span>© 2026 Simple UI</span>
        <span>Built with ContentTemplate</span>
      </ContentTemplate.Wide>
    </ContentTemplate>
  </footer>
);

export const MockPage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mock-page">
    <MockHeader />
    <main>{children}</main>
    <MockFooter />
  </div>
);
