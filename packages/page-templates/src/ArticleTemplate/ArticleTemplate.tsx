import React from "react";
import "./articletemplate.scss";

// --------------------------------
// Root
// --------------------------------

export interface ArticleTemplateProps
    extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    /**
     * Maximum number of columns used by the article body.
     * Supported values: 1, 2, 3.
     */
    columns?: 1 | 2 | 3;
    className?: string;
}

export const ArticleTemplateRoot: React.FC<ArticleTemplateProps> = ({
    children,
    columns = 1,
    className = "",
    ...rest
}) => {
    return (
        <div
            className={`sui-article-template ${className}`}
            data-columns={columns}
            {...rest}
        >
            <div className="sui-article-template__belt">{children}</div>
        </div>
    );
};

// --------------------------------
// Header
// --------------------------------

export interface ArticleHeaderProps
    extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    constrained?: boolean;
    className?: string;
}

export const ArticleHeader: React.FC<ArticleHeaderProps> = ({
    children,
    constrained = true,
    className = "",
    ...rest
}) => {
    return (
        <header
            className={`sui-article-template__header ${constrained ? "" : "sui-article-template__header--full"} ${className}`}
            {...rest}
        >
            {constrained ? (
                <div className="sui-article-template__reading-width">
                    {children}
                </div>
            ) : (
                children
            )}
        </header>
    );
};

// --------------------------------
// Left Sidebar
// --------------------------------

export interface ArticleLeftSidebarProps
    extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    className?: string;
}

export const ArticleLeftSidebar: React.FC<ArticleLeftSidebarProps> = ({
    children,
    className = "",
    ...rest
}) => {
    return (
        <aside
            className={`sui-article-template__left-sidebar ${className}`}
            {...rest}
        >
            {children}
        </aside>
    );
};

// --------------------------------
// Main
// --------------------------------

export interface ArticleMainProps
    extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    maxWidth?: string;
    className?: string;
}

export const ArticleMain: React.FC<ArticleMainProps> = ({
    children,
    maxWidth,
    className = "",
    ...rest
}) => {
    return (
        <div
            className={`sui-article-template__main ${className}`}
            {...rest}
        >
            <div
                className="sui-article-template__main-content"
                style={
                    maxWidth
                        ? ({ "--sui-article-max-width": maxWidth } as React.CSSProperties)
                        : undefined
                }
            >
                {children}
            </div>
        </div>
    );
};

// --------------------------------
// Right Sidebar
// --------------------------------

export interface ArticleRightSidebarProps
    extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    className?: string;
}

export const ArticleRightSidebar: React.FC<ArticleRightSidebarProps> = ({
    children,
    className = "",
    ...rest
}) => {
    return (
        <aside
            className={`sui-article-template__right-sidebar ${className}`}
            {...rest}
        >
            {children}
        </aside>
    );
};

// --------------------------------
// Footer
// --------------------------------

export interface ArticleFooterProps
    extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    constrained?: boolean;
    className?: string;
}

export const ArticleFooter: React.FC<ArticleFooterProps> = ({
    children,
    constrained = true,
    className = "",
    ...rest
}) => {
    return (
        <footer
            className={`sui-article-template__footer ${constrained ? "" : "sui-article-template__footer--full"} ${className}`}
            {...rest}
        >
            {constrained ? (
                <div className="sui-article-template__reading-width">
                    {children}
                </div>
            ) : (
                children
            )}
        </footer>
    );
};

// --------------------------------
// Compound Component
// --------------------------------

export const ArticleTemplate = Object.assign(ArticleTemplateRoot, {
    Header: ArticleHeader,
    LeftSidebar: ArticleLeftSidebar,
    Main: ArticleMain,
    RightSidebar: ArticleRightSidebar,
    Footer: ArticleFooter,
});

ArticleTemplateRoot.displayName = "ArticleTemplate";
ArticleHeader.displayName = "ArticleTemplate.Header";
ArticleLeftSidebar.displayName = "ArticleTemplate.LeftSidebar";
ArticleMain.displayName = "ArticleTemplate.Main";
ArticleRightSidebar.displayName = "ArticleTemplate.RightSidebar";
ArticleFooter.displayName = "ArticleTemplate.Footer";

export default ArticleTemplate;