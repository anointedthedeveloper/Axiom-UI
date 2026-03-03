import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "../components/Input";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: { placeholder: "Enter value..." },
};

export const WithLabel: Story = {
  args: { label: "Email address", placeholder: "you@example.com" },
};

export const WithError: Story = {
  args: {
    label: "Username",
    placeholder: "Pick a username",
    error: "Username is already taken.",
    defaultValue: "john_doe",
  },
};

export const WithHint: Story = {
  args: {
    label: "Password",
    type: "password",
    hint: "Must be at least 8 characters.",
    placeholder: "••••••••",
  },
};

export const Disabled: Story = {
  args: { label: "Read-only", value: "Cannot edit this", disabled: true },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "320px" }}>
      <Input size="sm" placeholder="Small input" />
      <Input size="md" placeholder="Medium input" />
      <Input size="lg" placeholder="Large input" />
    </div>
  ),
};
