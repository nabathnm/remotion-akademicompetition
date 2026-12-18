export const FontFamilies = {
  sans: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
} as const;

export const FontWeights = {
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900,
} as const;

export const TypeScale = {
  heroTitle: 72,
  sectionTitle: 64,
  cardTitle: 36,
  subtitle: 30,
  body: 24,
  caption: 20,
  badge: 16,
  micro: 13,
} as const;

export const LetterSpacing = {
  tight: '-0.035em',
  snug: '-0.02em',
  normal: '-0.01em',
  wide: '0.04em',
} as const;
