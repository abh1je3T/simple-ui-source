import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "@simple-ui/badge";
import { Button } from "@simple-ui/button";
import { Card } from "@simple-ui/card";
import { Heading } from "@simple-ui/heading";
import { Image } from "@simple-ui/image";
import { Link } from "@simple-ui/link";
import { VideoPlayer } from "@simple-ui/video-player";
import { ContentTemplate } from "../../src/ContentTemplate";
import { MockPage } from "./ContentTemplate.mocks";
import {
  landingBanner,
  landingHero,
  landingProductIntro,
  landingProducts,
} from "./LandingPage.mocks";

const meta: Meta<typeof ContentTemplate> = {
  title: "Page Templates/ContentTemplate",
  component: ContentTemplate,
  subcomponents: {
    "ContentTemplate.Content": ContentTemplate.Content,
    "ContentTemplate.Wide": ContentTemplate.Wide,
    "ContentTemplate.Full": ContentTemplate.Full,
  },
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  argTypes: {
    className: {
      control: "text",
      description: "Additional class name applied to the template grid.",
      table: { category: "Layout", type: { summary: "string" } },
    },
    style: {
      control: "object",
      description: "Inline styles, including ContentTemplate CSS custom properties.",
      table: { category: "Layout", type: { summary: "CSSProperties" } },
    },
    children: {
      control: false,
      description: "Content and layout slots composed inside the template.",
      table: { category: "Composition", type: { summary: "ReactNode" } },
    },
  },
};

export default meta;

type Story = StoryObj<typeof ContentTemplate>;

/** Each slot outlined so the three tracks are visible. Resize the viewport to see them collapse. */
export const Playground: Story = {
  render: (args) => (
    <ContentTemplate {...args}>
      <ContentTemplate.Content className="mock-region mock-region--content">
        ContentTemplate.Content — regular grid content
      </ContentTemplate.Content>
      <ContentTemplate.Wide className="mock-region mock-region--wide">
        ContentTemplate.Wide — expanded wide area
      </ContentTemplate.Wide>
      <ContentTemplate.Full className="mock-region mock-region--full">
        ContentTemplate.Full — full wrapper width
      </ContentTemplate.Full>
      <div className="mock-region mock-region--default">
        Unwrapped child — defaults to the content column
      </div>
    </ContentTemplate>
  ),
};

/** Real-world landing page: hero, promo banner, 8-product grid and a wide product intro. */
export const LandingPage: Story = {
  render: (args) => (
    <MockPage>
      <ContentTemplate {...args}>
        <ContentTemplate.Full className="landing-hero">
          <Image
            className="landing-hero__bg"
            src={landingHero.image}
            alt=""
            ratio="uwd"
            radius="none"
            loading="eager"
          />
          {/* Nested template aligns hero text with the page content edges */}
          <ContentTemplate>
            <ContentTemplate.Content>
              <p className="landing-eyebrow">{landingHero.eyebrow}</p>
              <Heading as="h1" size="display" weight="bold">
                {landingHero.title}
              </Heading>
              <p>{landingHero.description}</p>
              <div className="landing-actions">
                <Button variant="primary" size="lg">
                  {landingHero.primaryCta}
                </Button>
                <Button variant="secondary" size="lg">
                  {landingHero.secondaryCta}
                </Button>
              </div>
            </ContentTemplate.Content>
          </ContentTemplate>
        </ContentTemplate.Full>

        <ContentTemplate.Content className="landing-section">
          <Card
            className="landing-banner"
            variant="filled"
            tone="primary"
            heading={landingBanner.title}
            titleSize="h2"
            body={<p>{landingBanner.description}</p>}
            action={<Button variant="primary">{landingBanner.cta}</Button>}
          />
        </ContentTemplate.Content>

        <ContentTemplate.Content className="landing-section">
          <section aria-label="Trending this week">
            <div className="landing-section__head">
              <Heading as="h2" size="h3" weight="bold">
                Trending this week
              </Heading>
              <Link href="#" variant="primary" underline="hover">
                View all
              </Link>
            </div>
            <ul className="landing-cards">
              {landingProducts.map((p) => (
                <li key={p.id}>
                  <Card
                    variant="outline"
                    media={<Image src={p.image} alt={p.name} ratio="wd" radius="none" />}
                    heading={p.name}
                    subtitle={p.category}
                    body={
                      <div className="landing-card__meta">
                        <span className="landing-card__price">{p.price}</span>
                        {p.badge && (
                          <Badge variant="subtle" size="sm" tone={p.badge.tone}>
                            {p.badge.label}
                          </Badge>
                        )}
                      </div>
                    }
                    action={
                      <Button variant="secondary" size="sm">
                        Add to cart
                      </Button>
                    }
                  />
                </li>
              ))}
            </ul>
          </section>
        </ContentTemplate.Content>

        <ContentTemplate.Wide className="landing-section">
          <section className="landing-intro" aria-label={landingProductIntro.title}>
            <VideoPlayer
              src="https://lorem.video/1280x720"
              poster={landingProductIntro.image}
              title="Ridge 28L product film"
            />
            <div>
              <p className="landing-eyebrow">{landingProductIntro.eyebrow}</p>
              <Heading as="h2" size="h2" weight="bold">
                {landingProductIntro.title}
              </Heading>
              <p>{landingProductIntro.description}</p>
              <ul>
                {landingProductIntro.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="landing-actions">
                <Button variant="primary">{landingProductIntro.cta}</Button>
              </div>
            </div>
          </section>
        </ContentTemplate.Wide>
      </ContentTemplate>
    </MockPage>
  ),
};


/** Track widths and gutter are CSS custom properties and can be overridden per instance. */
export const CustomWidths: Story = {
  args: {
    style: {
      "--sui-content-template-max-width": "1200px",
      "--sui-content-template-wide-width": "960px",
      "--sui-content-template-gutter": "32px",
      "--sui-content-template-gap": "16px",
    } as React.CSSProperties,
  },
  render: Playground.render,
};
