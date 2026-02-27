export type ThemeName = "light" | "dark";

export const themeTokens = {
  light: {
    background: "#ffffff",
    foreground: "#171717",
    primary: "#16a34a",
    secondary: "#22c55e",
    muted: "#f4f4f5",
    border: "#e5e7eb",
  },
  dark: {
    background: "#0a0a0a",
    foreground: "#ededed",
    primary: "#16a34a",
    secondary: "#22c55e",
    muted: "#18181b",
    border: "#27272a",
  },
} as const;

