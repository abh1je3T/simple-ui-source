import React from "react";
import "./blogtemplate.scss";

// --------------------------------
// Root
// --------------------------------

export interface BlogTemplateProps
    extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
}

export const BlogTemplateRoot: React.FC<BlogTemplateProps> = ({
    children,
    className = "",
    ...rest
}) => {
    return (
        <div
            className={`sui-blog-template ${className} `}
            {...rest}
        >
            {children}
        </div>
    );
};

// --------------------------------
// Header
// --------------------------------

export interface BlogHeaderProps
    extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    className?: string;
}

export const BlogHeader: React.FC<BlogHeaderProps> = ({
    children,
    className = "",
    ...rest
}) => {
    return (
        <header
            className={`sui-blog-template__header ${className} `}
            {...rest}
        >
            {children}
        </header>
    );
};

// --------------------------------
// Featured
// --------------------------------

export interface BlogFeaturedProps
    extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    mediaPosition?: "before" | "after";
    className?: string;
}

export const BlogFeatured: React.FC<BlogFeaturedProps> = ({
    children,
    mediaPosition = "before",
    className = "",
    ...rest
}) => {
    return (
        <section
            className={`sui-blog-template__featured ${className} `}
            data-media-position={mediaPosition}
            {...rest}
        >
            {children}
        </section>
    );
};

// --------------------------------
// Media
// --------------------------------

export interface BlogMediaProps
    extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
}

export const BlogMedia: React.FC<BlogMediaProps> = ({
    children,
    className = "",
    ...rest
}) => {
    return (
        <div
            className={`sui-blog-template__media ${className} `}
            {...rest}
        >
            {children}
        </div>
    );
};

// --------------------------------
// Content
// --------------------------------

export interface BlogContentProps
    extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    align?: "left" | "center" | "right";
    className?: string;
}

export const BlogContent: React.FC<BlogContentProps> = ({
    children,
    align = "left",
    className = "",

    ...rest
}) => {
    return (
        <div
            className={`sui-blog-template__content ${className} `}
            data-align={align}
            {...rest}
        >
            {children}
        </div>
    );
};

// --------------------------------
// Filters
// --------------------------------

export interface BlogFiltersProps
    extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    className?: string;
}

export const BlogFilters: React.FC<BlogFiltersProps> = ({
    children,
    className = "",
    ...rest
}) => {
    return (
        <nav
            className={`sui-blog-template__filters ${className} `}
            aria-label="Blog categories"
            {...rest}
        >
            {children}
        </nav>
    );
};

// --------------------------------
// List
// --------------------------------

export interface BlogListProps
    extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    columns?: 1 | 2 | 3 | 4;
    className?: string;
}

export const BlogList: React.FC<BlogListProps> = ({
    children,
    columns = 3,
    className = "",
    ...rest
}) => {
    return (
        <section
            className={`sui-blog-template__list ${className} `}
            data-columns={columns}
            {...rest}
        >
            {children}
        </section>
    );
};

// --------------------------------
// Compound Component
// --------------------------------

export const BlogTemplate = Object.assign(BlogTemplateRoot, {
    Header: BlogHeader,
    Featured: BlogFeatured,
    Media: BlogMedia,
    Content: BlogContent,
    Filters: BlogFilters,
    List: BlogList,
});

BlogTemplateRoot.displayName = "BlogTemplate";
BlogHeader.displayName = "BlogTemplate.Header";
BlogFeatured.displayName = "BlogTemplate.Featured";
BlogMedia.displayName = "BlogTemplate.Media";
BlogContent.displayName = "BlogTemplate.Content";
BlogFilters.displayName = "BlogTemplate.Filters";
BlogList.displayName = "BlogTemplate.List";

export default BlogTemplate;
