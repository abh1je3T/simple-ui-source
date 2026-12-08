import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "@simple-ui/avatar";
import { Badge } from "@simple-ui/badge";
import { Button } from "@simple-ui/button";
import { Card } from "@simple-ui/card";
import { Heading } from "@simple-ui/heading";
import { Link } from "@simple-ui/link";
import { DashboardTemplate } from "../../src/DashboardTemplate";
import "./DashboardTemplate.stories.scss";

const meta: Meta<typeof DashboardTemplate> = {
  title: "Page Templates/DashboardTemplate",
  component: DashboardTemplate,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  subcomponents: {
    "DashboardTemplate.Sidebar": DashboardTemplate.Sidebar,
    "DashboardTemplate.Main": DashboardTemplate.Main,
    "DashboardTemplate.Header": DashboardTemplate.Header,
    "DashboardTemplate.Content": DashboardTemplate.Content,
    "DashboardTemplate.Aside": DashboardTemplate.Aside,
  },
  argTypes: {
    className: {
      control: "text",
      description: "Additional class name applied to the dashboard root.",
      table: { category: "Layout", type: { summary: "string" } },
    },
    style: {
      control: "object",
      description: "Inline styles, including dashboard width, gap, and padding variables.",
      table: { category: "Layout", type: { summary: "CSSProperties" } },
    },
    children: {
      control: false,
      description: "Sidebar, main, and optional aside layout areas.",
      table: { category: "Composition", type: { summary: "ReactNode" } },
    },
  },
};

export default meta;

type Story = StoryObj<typeof DashboardTemplate>;

const metrics = [
  { label: "Total revenue", value: "$48,294", change: "+12.8%", tone: "success" as const },
  { label: "Active projects", value: "24", change: "+3 this month", tone: "primary" as const },
  { label: "Hours tracked", value: "1,284", change: "+8.2%", tone: "success" as const },
  { label: "Open invoices", value: "$6,420", change: "4 due soon", tone: "warning" as const },
];

const weeklyRevenue = [
  { day: "Mon", value: "42%" },
  { day: "Tue", value: "64%" },
  { day: "Wed", value: "52%" },
  { day: "Thu", value: "78%" },
  { day: "Fri", value: "60%" },
  { day: "Sat", value: "92%" },
  { day: "Sun", value: "70%" },
];

const projects = [
  { name: "Northstar rebrand", owner: "Avery Chen", progress: "78%", status: "On track", tone: "success" as const },
  { name: "Spring campaign", owner: "Jordan Lee", progress: "46%", status: "In review", tone: "primary" as const },
  { name: "Mobile checkout", owner: "Riley Park", progress: "24%", status: "At risk", tone: "warning" as const },
];

const activity = [
  { name: "Avery Chen", action: "completed the brand review", time: "12 min ago" },
  { name: "Jordan Lee", action: "shared a campaign draft", time: "1 hour ago" },
  { name: "Riley Park", action: "added 3 tasks to Mobile checkout", time: "3 hours ago" },
  { name: "Morgan Diaz", action: "closed invoice #1048", time: "Yesterday" },
];

const DashboardView: React.FC<{
  showAside?: boolean;
  className?: string;
  style?: React.CSSProperties;
}> = ({ showAside = true, className, style }) => (
  <DashboardTemplate
    className={["dashboard-demo", className].filter(Boolean).join(" ")}
    style={style}
  >
    <DashboardTemplate.Sidebar className="dashboard-demo__sidebar">
      <div className="dashboard-demo__brand">
        <span className="dashboard-demo__brand-mark" aria-hidden="true">N</span>
        Northstar
      </div>
      <nav className="dashboard-demo__nav" aria-label="Main navigation">
        <Link href="#overview" aria-current="page" underline="none">Overview</Link>
        <Link href="#projects" variant="muted" underline="none">Projects</Link>
        <Link href="#team" variant="muted" underline="none">Team</Link>
        <Link href="#reports" variant="muted" underline="none">Reports</Link>
        <Link href="#settings" variant="muted" underline="none">Settings</Link>
      </nav>
      <div className="dashboard-demo__sidebar-bottom">
        <div className="dashboard-demo__team">
          <Avatar name="Taylor Brooks" size="sm" />
          <span><strong>Taylor Brooks</strong><br />Workspace admin</span>
        </div>
      </div>
    </DashboardTemplate.Sidebar>

    <DashboardTemplate.Main className="dashboard-demo__main" id="overview">
      <DashboardTemplate.Header className="dashboard-demo__header">
        <div className="dashboard-demo__header-copy">
          <Heading as="h1" size="h3" weight="bold">Overview</Heading>
          <p>Tuesday, October 6 · Here’s what’s happening today.</p>
        </div>
        <Button variant="secondary" size="sm">Export report</Button>
      </DashboardTemplate.Header>

      <DashboardTemplate.Content className="dashboard-demo__content">
        <section className="dashboard-demo__metrics" aria-label="Key metrics">
          {metrics.map((metric) => (
            <Card
              key={metric.label}
              className="dashboard-demo__metric"
              variant="outline"
              heading={metric.label}
              titleSize="h6"
              body={metric.value}
              action={
                <Badge variant="subtle" tone={metric.tone} size="sm">
                  {metric.change}
                </Badge>
              }
            />
          ))}
        </section>

        <div className="dashboard-demo__workspace">
          <Card
            className="dashboard-demo__panel"
            variant="outline"
            heading="Revenue overview"
            titleSize="h5"
            subtitle="Weekly revenue · $12,840 total"
            action={<Button variant="tertiary" size="sm">This week</Button>}
            body={
              <div className="dashboard-demo__chart" role="img" aria-label="Weekly revenue trend, highest on Saturday">
                {weeklyRevenue.map((item) => (
                  <div className="dashboard-demo__chart-column" key={item.day}>
                    <span className="dashboard-demo__chart-bar" style={{ "--bar-height": item.value } as React.CSSProperties} />
                    <span>{item.day}</span>
                  </div>
                ))}
              </div>
            }
          />

          <Card
            className="dashboard-demo__panel"
            variant="outline"
            heading="Project health"
            titleSize="h5"
            action={<Link href="#projects" variant="primary">View all</Link>}
            body={
              <div className="dashboard-demo__projects">
                {projects.map((project) => (
                  <div className="dashboard-demo__project" key={project.name}>
                    <div className="dashboard-demo__project-heading">
                      <strong>{project.name}</strong>
                      <Badge variant="subtle" tone={project.tone} size="sm">{project.status}</Badge>
                    </div>
                    <div className="dashboard-demo__byline">{project.owner} · {project.progress}</div>
                    <div className="dashboard-demo__progress" aria-label={`${project.name}: ${project.progress} complete`}>
                      <span style={{ "--progress": project.progress } as React.CSSProperties} />
                    </div>
                  </div>
                ))}
              </div>
            }
          />
        </div>
      </DashboardTemplate.Content>
    </DashboardTemplate.Main>

    {showAside && (
      <DashboardTemplate.Aside className="dashboard-demo__aside" aria-label="Workspace updates">
        <Card
          variant="outline"
          heading="Recent activity"
          titleSize="h5"
          body={
            <ul className="dashboard-demo__activity">
              {activity.map((item) => (
                <li key={`${item.name}-${item.time}`}>
                  <Avatar name={item.name} size="sm" />
                  <p><strong>{item.name}</strong> {item.action}<time>{item.time}</time></p>
                </li>
              ))}
            </ul>
          }
        />
        <Card
          variant="filled"
          tone="primary"
          heading="Team capacity"
          titleSize="h5"
          body={<p>12 of 16 people have room for new work this week.</p>}
          action={<Button size="sm">Review workload</Button>}
        />
      </DashboardTemplate.Aside>
    )}
  </DashboardTemplate>
);

/** Analytics workspace with navigation, KPI cards, project health and activity. */
export const Default: Story = {
  render: (args) => <DashboardView className={args.className} style={args.style} />,
};

/** Main expands into the aside track when the optional aside is omitted. */
export const WithoutAside: Story = {
  render: (args) => <DashboardView showAside={false} className={args.className} style={args.style} />,
};
