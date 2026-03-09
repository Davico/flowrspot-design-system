import type { Preview } from "@storybook/react";
import { withThemeByDataAttribute } from "@storybook/addon-themes";
import "../src/styles/tokens.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: { disable: true }, // we use our own token-driven backgrounds
  },
  decorators: [
    withThemeByDataAttribute({
      themes: {
        light: "light",
        dark: "dark",
      },
      defaultTheme: "light",
      attributeName: "data-theme",
    }),
    (Story) => (
      <div
        style={{
          background: "var(--color-background)",
          minHeight: "100vh",
          padding: "var(--spacing-xl)",
          fontFamily: "var(--font-body-family), sans-serif",
          fontSize: "var(--font-body-size)",
          color: "var(--color-text-primary)",
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default preview;
