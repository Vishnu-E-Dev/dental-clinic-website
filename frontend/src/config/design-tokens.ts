/**
 * Design token reference for TypeScript consumers.
 * Source of truth for runtime CSS remains `src/styles/tokens.css`.
 */
export const designTokens = {
  colors: {
    primary: "#0B4F8A",
    secondary: "#176BCE",
    accent: "#0EA5E9",
    navy: "#0F2742",
    lightBlue: "#EFF6FF",
    background: "#FFFFFF",
    backgroundSecondary: "#F8FAFC",
    text: "#0F172A",
    textSecondary: "#475569",
    border: "#E2E8F0",
    success: "#15803D",
    error: "#DC2626",
    warning: "#B45309",
  },
  typography: {
    heading: "Manrope",
    body: "Inter",
    fallback: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    scale: {
      display: { desktop: "4rem", mobile: "2.5rem" },
      h1: { desktop: "3rem", mobile: "2rem" },
      h2: { desktop: "2.5rem", mobile: "1.75rem" },
      h3: { desktop: "2rem", mobile: "1.5rem" },
      h4: { desktop: "1.5rem", mobile: "1.25rem" },
      h5: { desktop: "1.25rem", mobile: "1.125rem" },
      h6: { desktop: "1.125rem", mobile: "1rem" },
      bodyLg: "1.125rem",
      body: "1rem",
      small: "0.875rem",
      caption: "0.75rem",
    },
  },
  spacing: [4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 120] as const,
  layout: {
    maxWidth: 1280,
    columns: { desktop: 12, tablet: 8, mobile: 4 },
    containerPadding: { desktop: 32, tablet: 24, mobile: 16 },
    gridGap: 24,
    sectionY: { desktop: [80, 96], tablet: [48, 64], mobile: [32, 48] },
  },
  radius: {
    sm: 6,
    md: 8,
    card: 12,
    lg: 16,
  },
  control: {
    buttonHeight: [44, 48] as const,
    inputHeight: [44, 48] as const,
  },
  motion: {
    durationFast: 150,
    durationBase: 250,
    durationSlow: 400,
    easeOut: [0.16, 1, 0.3, 1] as const,
  },
} as const;

export type DesignTokens = typeof designTokens;
