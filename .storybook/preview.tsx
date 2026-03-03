import type { Preview } from "@storybook/react";
import React from "react";
import { ThemeProvider } from "../src/theme";

const preview: Preview = {
  decorators: [
    (Story) => (
      <ThemeProvider defaultMode="light">
        <div style={{ padding: "24px", fontFamily: "system-ui, sans-serif" }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
  parameters: {
    backgrounds: {
      default: "light",
      values: [
        { name: "light", value: "#ffffff" },
        { name: "dark", value: "#0f172a" },
      ],
    },
  },
};

export default preview;
