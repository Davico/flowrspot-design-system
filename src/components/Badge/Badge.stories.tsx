import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "radio",
      options: ["success", "warning", "info", "neutral"],
      table: { defaultValue: { summary: "success" } },
    },
    label: { control: "text" },
  },
  args: {
    label: "127 sightings",
    variant: "success",
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: { variant: "success", label: "Verified" },
};

export const Warning: Story = {
  args: { variant: "warning", label: "Rare species" },
};

export const Info: Story = {
  args: { variant: "info", label: "New arrival" },
};

export const Neutral: Story = {
  args: { variant: "neutral", label: "Archived" },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "var(--spacing-sm)", flexWrap: "wrap" }}>
      <Badge variant="success" label="Verified" />
      <Badge variant="warning" label="Rare species" />
      <Badge variant="info" label="127 sightings" />
      <Badge variant="neutral" label="Archived" />
    </div>
  ),
};
