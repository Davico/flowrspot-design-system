import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["text", "email", "password", "search", "number"],
    },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
    required: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 380 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

// ── Single stories ──────────────────────────

export const Default: Story = {
  args: {
    label: "Search flowers",
    placeholder: "e.g. Rosa canina",
  },
};

export const WithHint: Story = {
  args: {
    label: "Email",
    type: "email",
    placeholder: "you@example.com",
    hint: "We'll never share your email with anyone.",
  },
};

export const WithError: Story = {
  args: {
    label: "Username",
    defaultValue: "jo",
    error: "Username must be at least 3 characters.",
  },
};

export const Disabled: Story = {
  args: {
    label: "Location",
    defaultValue: "Ljubljana, SI",
    disabled: true,
    hint: "Location is set automatically.",
  },
};

export const Required: Story = {
  args: {
    label: "Flower name",
    placeholder: "Scientific or common name",
    required: true,
  },
};

export const Password: Story = {
  args: {
    label: "Password",
    type: "password",
    placeholder: "••••••••",
  },
};

// ── Full form example ───────────────────────

export const FormExample: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)" }}>
      <Input label="Flower name" placeholder="Rosa canina" required />
      <Input label="Location" placeholder="City or coordinates" />
      <Input label="Email" type="email" placeholder="you@example.com" hint="For sighting confirmation" />
      <Input label="Notes" placeholder="Any observations..." />
    </div>
  ),
};
