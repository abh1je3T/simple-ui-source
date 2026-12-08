import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "@simple-ui/avatar";
import { Badge } from "@simple-ui/badge";
import { Button } from "@simple-ui/button";
import { Card } from "@simple-ui/card";
import { Heading } from "@simple-ui/heading";
import { Image } from "@simple-ui/image";
import { Line } from "@simple-ui/line";
import { Link } from "@simple-ui/link";
import { VideoPlayer } from "@simple-ui/video-player";
import { ArticleTemplate } from "../../src/ArticleTemplate";
import { MockPage } from "../content-template/ContentTemplate.mocks";
import {
    articleMeta,
    articleRelated,
    articleSections,
    articleToc,
} from "./ArticlePage.mocks";

const meta: Meta<typeof ArticleTemplate> = {
    title: "Page Templates/ArticleTemplate",
    component: ArticleTemplate,
    subcomponents: {
        "ArticleTemplate.Header": ArticleTemplate.Header,
        "ArticleTemplate.LeftSidebar": ArticleTemplate.LeftSidebar,
        "ArticleTemplate.Main": ArticleTemplate.Main,
        "ArticleTemplate.RightSidebar": ArticleTemplate.RightSidebar,
        "ArticleTemplate.Footer": ArticleTemplate.Footer,
    },
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
    argTypes: {
        columns: {
            control: "inline-radio",
            options: [1, 2, 3],
            description: "Maximum number of columns used by the article body.",
            table: {
                category: "Layout",
                type: { summary: "1 | 2 | 3" },
                defaultValue: { summary: "1" },
            },
        },
        className: {
            control: "text",
            description: "Additional class name applied to the template root.",
            table: { category: "Layout", type: { summary: "string" } },
        },
        style: {
            control: "object",
            description: "Inline styles, including ArticleTemplate CSS custom properties.",
            table: { category: "Layout", type: { summary: "CSSProperties" } },
        },
        children: {
            control: false,
            description: "Header, sidebar, main, and footer slots.",
            table: { category: "Composition", type: { summary: "ReactNode" } },
        },
    },
    args: { columns: 1 },
};

export default meta;

type Story = StoryObj<typeof ArticleTemplate>;

/* ── Building blocks ──────────────────────────────────────── */

const ArticleHeaderContent = () => (
    <>
        <Badge variant="subtle" tone="primary" size="sm">
            {articleMeta.category}
        </Badge>
        <Heading as="h1" size="h1" weight="bold" className="article-title">
            {articleMeta.title}
        </Heading>
    </>
);

const ArticleBody = () => (
    <>
        <p className="article-standfirst">{articleMeta.standfirst}</p>
        <div className="article-byline">
            <Avatar name={articleMeta.author.name} icon={articleMeta.author.avatar} size="md" />
            <div>
                <strong>{articleMeta.author.name}</strong>
                <div className="article-byline__meta">
                    {articleMeta.published} · {articleMeta.readTime}
                </div>
            </div>
        </div>
        <figure className="article-figure">
            <VideoPlayer
                src="https://lorem.video/1280x720"
                poster={articleMeta.hero}
                title="Field film: Three days on the Haute Route"
            />
            <figcaption>{articleMeta.heroCaption}</figcaption>
        </figure>
        {articleSections.map((s) => (
            <React.Fragment key={s.id}>
                <div id={s.id} className="article-h2">
                    <Heading as="h2" size="h3" weight="bold">
                        {s.title}
                    </Heading>
                </div>
                {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                ))}
                {s.image && (
                    <figure className="article-figure">
                        <Image src={s.image.src} alt={s.image.caption} ratio="wd" radius="md" />
                        <figcaption>{s.image.caption}</figcaption>
                    </figure>
                )}
                {s.quote && <blockquote className="article-quote">{s.quote}</blockquote>}
            </React.Fragment>
        ))}
    </>
);

const TableOfContents = () => (
    <nav aria-label="On this page" className="article-toc">
        <Heading as="h2" size="h6" weight="semibold">
            On this page
        </Heading>
        <ol>
            {articleToc.map((item) => (
                <li key={item.id}>
                    <Link style={{justifyContent: "left"}} href={`#${item.id}`} variant="muted" underline="hover">
                        {item.label}
                    </Link>
                </li>
            ))}
        </ol>
    </nav>
);

const RelatedAndNewsletter = () => (
    <div className="article-aside">
        <section aria-label="Related stories">
            <Heading as="h2" size="h6" weight="semibold">
                Related stories
            </Heading>
            <ul className="article-related">
                {articleRelated.map((r) => (
                    <li key={r.id}>
                        <Image src={r.image} alt="" ratio="sq" radius="sm" className="article-related__thumb" />
                        <div>
                            <Link style={{justifyContent: "left"}} href="#" underline="hover">
                                {r.title}
                            </Link>
                            <div className="article-byline__meta">{r.read}</div>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
        <Card
            variant="filled"
            tone="primary"
            heading="Get field notes weekly"
            titleSize="h6"
            body={<p>Trip reports and gear tests, straight to your inbox.</p>}
            action={
                <Button variant="primary" size="sm">
                    Subscribe
                </Button>
            }
        />
    </div>
);

const ArticleFooterContent = () => (
    <>
        <Line />
        <div className="article-tags">
            {articleMeta.tags.map((t) => (
                <Badge key={t} variant="outline" tone="neutral" size="sm">
                    {t}
                </Badge>
            ))}
        </div>
        <Card
            variant="outline"
            leading={<Avatar name={articleMeta.author.name} icon={articleMeta.author.avatar} size="lg" />}
            heading={articleMeta.author.name}
            subtitle={articleMeta.author.role}
            titleSize="h5"
            body={<p>Maya tests packs, shells and sleep systems on long alpine routes.</p>}
            action={<Button variant="secondary" size="sm">Follow</Button>}
        />
    </>
);

/* ── Stories ──────────────────────────────────────────────── */

/** Full article: table of contents on the left, related stories and newsletter on the right. */
export const Default: Story = {
    render: (args) => (
        <MockPage>
            <ArticleTemplate {...args}>
                <ArticleTemplate.Header>
                    <ArticleHeaderContent />
                </ArticleTemplate.Header>
                <ArticleTemplate.LeftSidebar>
                    <TableOfContents />
                </ArticleTemplate.LeftSidebar>
                <ArticleTemplate.Main>
                    <ArticleBody />
                </ArticleTemplate.Main>
                <ArticleTemplate.RightSidebar>
                    <RelatedAndNewsletter />
                </ArticleTemplate.RightSidebar>
                <ArticleTemplate.Footer>
                    <ArticleFooterContent />
                </ArticleTemplate.Footer>
            </ArticleTemplate>
        </MockPage>
    ),
};

/** Without a right sidebar, main and header/footer grow into the free columns. */
export const LeftSidebarOnly: Story = {
    render: (args) => (
        <MockPage>
            <ArticleTemplate {...args}>
                <ArticleTemplate.Header>
                    <ArticleHeaderContent />
                </ArticleTemplate.Header>
                <ArticleTemplate.LeftSidebar>
                    <TableOfContents />
                </ArticleTemplate.LeftSidebar>
                <ArticleTemplate.Main>
                    <ArticleBody />
                </ArticleTemplate.Main>
                <ArticleTemplate.Footer>
                    <ArticleFooterContent />
                </ArticleTemplate.Footer>
            </ArticleTemplate>
        </MockPage>
    ),
};

/** No sidebars: a centred, single reading column. */
export const ReadingOnly: Story = {
    render: (args) => (
        <MockPage>
            <ArticleTemplate {...args}>
                <ArticleTemplate.Header>
                    <ArticleHeaderContent />
                </ArticleTemplate.Header>
                <ArticleTemplate.Main>
                    <ArticleBody />
                </ArticleTemplate.Main>
                <ArticleTemplate.Footer>
                    <ArticleFooterContent />
                </ArticleTemplate.Footer>
            </ArticleTemplate>
        </MockPage>
    ),
};

/** Newspaper-style body. Columns never go below 18em, so fewer render on narrow screens. */
export const NewspaperColumns: Story = {
    args: { columns: 3 },
    render: ReadingOnly.render,
};
