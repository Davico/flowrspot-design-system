import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { Button } from "../Button/Button";
import { Badge } from "../Badge/Badge";
import { Input } from "../Input/Input";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  argTypes: {
    noPadding: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 420 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Latest Sightings",
    children: "Card content goes here.",
  },
};

export const WithSubtitle: Story = {
  args: {
    title: "Rosa Canina",
    subtitle: "Last seen: Ljubljana, SI · 2 hours ago",
    children: "Dog rose spotted near the riverbank, full bloom.",
  },
};

export const WithHeaderAction: Story = {
  args: {
    title: "My Sightings",
    subtitle: "12 recorded",
    headerAction: <Button size="sm" variant="secondary">Add new</Button>,
    children: "Your sighting history appears here.",
  },
};

export const SightingCard: Story = {
  render: () => (
    <Card
      title="Rosa Canina"
      subtitle="Spotted in Ljubljana · June 12"
      headerAction={<Badge variant="success" label="Verified" />}
    >
      <Input placeholder="Search sightings..." />
      <div style={{ display: "flex", gap: "var(--spacing-sm)", marginTop: "var(--spacing-xs)" }}>
        <Badge variant="info" label="127 sightings" />
        <Badge variant="warning" label="Rare in region" />
      </div>
      <Button fullWidth>View on map</Button>
    </Card>
  ),
};

export const EmptyState: Story = {
  args: {
    title: "No sightings yet",
    subtitle: "Be the first to record one",
    headerAction: <Button size="sm">Add sighting</Button>,
    children: (
      <p style={{ color: "var(--color-text-secondary)", fontSize: "14px", margin: 0 }}>
        Start exploring and log your flower discoveries here.
      </p>
    ),
  },
};
