import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "@simple-ui/avatar";
import { Badge } from "@simple-ui/badge";
import { Button } from "@simple-ui/button";
import { Card } from "@simple-ui/card";
import { Heading } from "@simple-ui/heading";
import { Image } from "@simple-ui/image";
import { Link } from "@simple-ui/link";
import { VideoPlayer } from "@simple-ui/video-player";
import { BlogTemplate } from "../../src/BlogTemplate";
import { MockPage } from "../content-template/ContentTemplate.mocks";
import { blogCategories, blogStories, featuredStory } from "./BlogTemplate.mocks";
import "./BlogTemplate.mocks.css";

const meta: Meta<typeof BlogTemplate> = {
    title: "Page Templates/BlogTemplate",
    component: BlogTemplate,
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
    subcomponents: {
        "BlogTemplate.Header": BlogTemplate.Header,
        "BlogTemplate.Featured": BlogTemplate.Featured,
        "BlogTemplate.Media": BlogTemplate.Media,
        "BlogTemplate.Content": BlogTemplate.Content,
        "BlogTemplate.Filters": BlogTemplate.Filters,
        "BlogTemplate.List": BlogTemplate.List,
    },
    argTypes: {
        className: {
            control: "text",
            description: "Additional class name applied to the template root.",
            table: { category: "Layout", type: { summary: "string" } },
        },
        style: {
            control: "object",
            description: "Inline styles, including BlogTemplate CSS custom properties.",
            table: { category: "Layout", type: { summary: "CSSProperties" } },
        },
        children: {
            control: false,
            description: "Blog template sections and content slots.",
            table: { category: "Composition", type: { summary: "ReactNode" } },
        },
    },
};

export default meta;

type Story = StoryObj<typeof BlogTemplate>;

const Byline: React.FC<{
    name: string;
    date: string;
    readTime: string;
    avatar?: string;
}> = ({ name, date, readTime, avatar }) => (
    <div className="blog-story__byline">
        <Avatar name={name} icon={avatar} size="md" />
        <div className="blog-story__byline-copy">
            <strong>{name}</strong>
            <span className="blog-story__byline-meta">
                {date} · {readTime}
            </span>
        </div>
    </div>
);

const BlogIndex: React.FC<{
    mediaPosition?: "before" | "after";
    columns?: 1 | 2 | 3 | 4;
    className?: string;
    style?: React.CSSProperties;
}> = ({ mediaPosition = "before", columns = 3, className, style }) => {
    const [category, setCategory] = useState("All stories");
    const filteredStories =
        category === "All stories"
            ? blogStories
            : blogStories.filter((story) => story.category === category);

    return (
        <MockPage>
            <BlogTemplate className={["blog-story-page", className].filter(Boolean).join(" ")} style={style}>
                <BlogTemplate.Header>
                    <div className="blog-story__intro">
                        <Heading as="h1" size="h1" weight="bold">
                            Field Notes
                        </Heading>
                        <p>
                            Stories, practical advice and hard-won lessons from people who
                            spend their time outside.
                        </p>
                    </div>
                    <Card
                        className="blog-story__subscribe"
                        variant="filled"
                        tone="primary"
                        heading="A little outside, every week"
                        titleSize="h5"
                        body={<p>Get new field notes and gear guides in your inbox.</p>}
                        action={<Button size="sm">Subscribe</Button>}
                    />
                </BlogTemplate.Header>

                <BlogTemplate.Featured
                    mediaPosition={mediaPosition}
                    aria-label="Featured story"
                >
                    <BlogTemplate.Media className="blog-story__featured-image blog-story__featured-video">
                        <VideoPlayer
                            src="https://lorem.video/1280x720"
                            poster={featuredStory.image}
                            title={`Field film: ${featuredStory.title}`}
                        />
                    </BlogTemplate.Media>
                    <BlogTemplate.Content>
                        <Badge variant="subtle" tone="primary" size="sm">
                            {featuredStory.category}
                        </Badge>
                        <Byline
                            name={featuredStory.author}
                            avatar={featuredStory.avatar}
                            date={featuredStory.date}
                            readTime={featuredStory.readTime}
                        />
                        <Heading as="h2" size="h2" weight="bold">
                            {featuredStory.title}
                        </Heading>
                        {featuredStory.excerpt}

                    </BlogTemplate.Content>
                </BlogTemplate.Featured>
                <BlogTemplate.Content>
                    {featuredStory.content}
                </BlogTemplate.Content>

                <BlogTemplate.Filters aria-label="Filter stories by category" className="blog-story__filters">
                    {blogCategories.map((item) => (
                        <Button
                            key={item}
                            className="blog-story__filter"
                            variant={category === item ? "primary" : "tertiary"}
                            size="sm"
                            aria-pressed={category === item}
                            onClick={() => setCategory(item)}
                        >
                            {item}
                        </Button>
                    ))}
                </BlogTemplate.Filters>

                <section aria-labelledby="blog-latest-heading">
                    <Heading
                        as="h2"
                        size="h3"
                        weight="bold"
                        className="blog-story__section-heading"
                    >
                        <span id="blog-latest-heading">
                            {category === "All stories" ? "Latest stories" : category}
                        </span>
                    </Heading>
                    <BlogTemplate.List columns={columns} aria-live="polite">
                        {filteredStories.map((story) => (
                            <Card
                                key={story.id}
                                className="blog-story__card"
                                variant="outline"
                                media={
                                    <Image
                                        src={story.image}
                                        alt={story.imageAlt}
                                        ratio="wd"
                                        radius="none"
                                    />
                                }
                                heading={story.title}
                                titleSize="h5"
                                subtitle={`${story.author} · ${story.date}`}
                                body={
                                    <>
                                        <Badge variant="subtle" tone="neutral" size="sm">
                                            {story.category}
                                        </Badge>
                                        <p className="blog-story__card-excerpt">{story.excerpt}</p>
                                        <span className="blog-story__byline-meta">{story.readTime}</span>
                                    </>
                                }
                                action={
                                    <Link href={`#${story.id}`} variant="primary" underline="hover">
                                        Read story
                                    </Link>
                                }
                            />
                        ))}
                    </BlogTemplate.List>
                </section>
            </BlogTemplate>
        </MockPage>
    );
};

/** Full blog landing page with an interactive category filter and responsive article grid. */
export const Default: Story = {
    render: (args) => <BlogIndex className={args.className} style={args.style} />,
};

/** Shows the featured story with its content before the image on wide screens. */
export const FeaturedMediaAfter: Story = {
    render: (args) => <BlogIndex mediaPosition="after" className={args.className} style={args.style} />,
};

/** Uses a two-column article list; the template stacks it for narrow screens. */
export const TwoColumnList: Story = {
    render: (args) => <BlogIndex columns={2} className={args.className} style={args.style} />,
};
