import type { Meta, StoryObj } from "@storybook/react";
import { Card, CardHeader, CardContent, CardFooter } from "../components/Card";
import { Button } from "../components/Button";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card style={{ maxWidth: "360px" }}>
      <CardHeader action={<Button size="sm" variant="outline">Edit</Button>}>
        <h3 style={{ margin: 0, fontSize: "16px", fontWeight: 600, color: "var(--ax-color-text)" }}>
          Project Alpha
        </h3>
        <p style={{ margin: "4px 0 0", fontSize: "13px", color: "var(--ax-color-text-muted)" }}>
          Q3 2025 Initiative
        </p>
      </CardHeader>
      <CardContent>
        <p style={{ margin: 0, fontSize: "14px", color: "var(--ax-color-text-muted)", lineHeight: 1.6 }}>
          This project focuses on infrastructure improvements and performance optimization across
          all core product surfaces.
        </p>
      </CardContent>
      <CardFooter justify="between">
        <span style={{ fontSize: "12px", color: "var(--ax-color-text-subtle)" }}>Updated 2h ago</span>
        <Button size="sm">View Details</Button>
      </CardFooter>
    </Card>
  ),
};

export const Outlined: Story = {
  render: () => (
    <Card variant="outlined" style={{ maxWidth: "360px" }} padding="lg">
      <h3 style={{ margin: "0 0 8px", fontSize: "16px", fontWeight: 600, color: "var(--ax-color-text)" }}>
        Outlined Variant
      </h3>
      <p style={{ margin: 0, fontSize: "14px", color: "var(--ax-color-text-muted)" }}>
        This card uses a stronger border with no shadow.
      </p>
    </Card>
  ),
};

export const Filled: Story = {
  render: () => (
    <Card variant="filled" style={{ maxWidth: "360px" }} padding="lg">
      <h3 style={{ margin: "0 0 8px", fontSize: "16px", fontWeight: 600, color: "var(--ax-color-text)" }}>
        Filled Variant
      </h3>
      <p style={{ margin: 0, fontSize: "14px", color: "var(--ax-color-text-muted)" }}>
        This card uses a subtle background fill.
      </p>
    </Card>
  ),
};
