import type { Meta, StoryObj } from "@storybook/html-vite";
import { createButton } from "./button";

const meta: Meta<{ label: string }> = {
  title: "Components/Button",
  render: ({ label }) => createButton(label, () => {}),
  args: { label: "Hello" },
};
export default meta;

export const Default: StoryObj<{ label: string }> = {};

export const Bad: StoryObj<{ label: string }> = { args: { label: "" } };
