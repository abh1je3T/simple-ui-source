import React from "react";
import "./dashboardtemplate.scss";

// --------------------------------
// Root
// --------------------------------

export interface DashboardTemplateProps
    extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
}

export const DashboardTemplateRoot: React.FC<DashboardTemplateProps> = ({
    children,
    className = "",
    ...rest
}) => {
    return (
        <div
            className={`sui-dashboard-template ${className}`}
            {...rest}
        >
            {children}
        </div>
    );
};

// --------------------------------
// Sidebar
// --------------------------------

export interface DashboardSidebarProps
    extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    className?: string;
}

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
    children,
    className = "",
    ...rest
}) => {
    return (
        <aside
            className={`sui-dashboard-template__sidebar ${className}`}
            {...rest}
        >
            {children}
        </aside>
    );
};

// --------------------------------
// Main
// --------------------------------

export interface DashboardMainProps
    extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    className?: string;
}

export const DashboardMain: React.FC<DashboardMainProps> = ({
    children,
    className = "",
    ...rest
}) => {
    return (
        <main
            className={`sui-dashboard-template__main ${className}`}
            {...rest}
        >
            {children}
        </main>
    );
};

// --------------------------------
// Header
// --------------------------------

export interface DashboardHeaderProps
    extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    className?: string;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
    children,
    className = "",
    ...rest
}) => {
    return (
        <header
            className={`sui-dashboard-template__header ${className}`}
            {...rest}
        >
            {children}
        </header>
    );
};

// --------------------------------
// Content
// --------------------------------

export interface DashboardContentProps
    extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
}

export const DashboardContent: React.FC<DashboardContentProps> = ({
    children,
    className = "",
    ...rest
}) => {
    return (
        <div
            className={`sui-dashboard-template__content ${className}`}
            {...rest}
        >
            {children}
        </div>
    );
};

// --------------------------------
// Aside
// --------------------------------

export interface DashboardAsideProps
    extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    className?: string;
}

export const DashboardAside: React.FC<DashboardAsideProps> = ({
    children,
    className = "",
    ...rest
}) => {
    return (
        <aside
            className={`sui-dashboard-template__aside ${className}`}
            {...rest}
        >
            {children}
        </aside>
    );
};

// --------------------------------
// Compound Component
// --------------------------------

export const DashboardTemplate = Object.assign(DashboardTemplateRoot, {
    Sidebar: DashboardSidebar,
    Main: DashboardMain,
    Header: DashboardHeader,
    Content: DashboardContent,
    Aside: DashboardAside,
});

DashboardTemplateRoot.displayName = "DashboardTemplate";
DashboardSidebar.displayName = "DashboardTemplate.Sidebar";
DashboardMain.displayName = "DashboardTemplate.Main";
DashboardHeader.displayName = "DashboardTemplate.Header";
DashboardContent.displayName = "DashboardTemplate.Content";
DashboardAside.displayName = "DashboardTemplate.Aside";

export default DashboardTemplate;
