import type { Preview } from "@storybook/nextjs-vite";
import { bricolage, jakarta } from "../src/lib/fonts";
import "../src/app/globals.css";

// Theme tokens resolve var(--font-*) at :root, so the font classes belong on <html> (as in the app).
if (typeof document !== "undefined") document.documentElement.classList.add(bricolage.variable, jakarta.variable);

const preview: Preview = {
  parameters: {
    layout: "fullscreen",
    nextjs: { appDirectory: true },
    a11y: { test: "error" },
    backgrounds: { disable: true },
  },
  globalTypes: {
    surface: {
      description: "Surface theme",
      toolbar: { title: "Surface", items: ["paper", "charcoal", "limestone", "terracotta"], dynamicTitle: true },
    },
  },
  initialGlobals: { surface: "paper" },
  decorators: [
    (Story, ctx) => {
      const theme =
        ctx.globals.surface === "charcoal" ? "theme-charcoal" :
        ctx.globals.surface === "limestone" ? "theme-limestone" :
        ctx.globals.surface === "terracotta" ? "theme-terracotta" : "";
      return (
        <div className={`${theme} min-h-dvh bg-[var(--surface)] font-sans text-[var(--fg)]`}>
          <Story />
        </div>
      );
    },
  ],
};

export default preview;
