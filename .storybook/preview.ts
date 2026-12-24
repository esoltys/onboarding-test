import type { Preview } from "@storybook/html-vite";

const preview: Preview = {
  parameters: {
    a11y: {
      test: "error",
      options: {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
      },
    },
  },
};
export default preview;
