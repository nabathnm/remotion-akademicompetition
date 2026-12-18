/**
 * Official Color Tokens & Variant Palettes for Akademi Competition
 * Brand Palette: Pure White (#FFFFFF), Orange (#FF9900), Royal Blue (#0553C6)
 */

export const BrandColors = {
  // Pure White
  white: '#FFFFFF',

  // Akademi Brand Orange (#FF9900)
  orange: '#FF9900',
  orangeLight: '#FFAA2B',
  orangeDark: '#E08500',
  orangeMuted: 'rgba(255, 153, 0, 0.12)',
  orangeGlow: 'rgba(255, 153, 0, 0.25)',

  // Akademi Royal Blue (#0553C6)
  primary: '#0553C6',
  primaryLight: '#1E6DE8',
  primaryDark: '#033B8E',
  primaryMuted: 'rgba(5, 83, 198, 0.08)',
  primaryGlow: 'rgba(5, 83, 198, 0.18)',

  // Supporting Canvas & Surfaces
  canvasBg: '#FFFFFF',
  canvasBgSecondary: '#F8FAFD',
  canvasBgSubtle: '#F3F7FD',
  canvasCream: '#FFFBF2',
  surface: '#FFFFFF',
  surfaceSubtle: '#F8FAFC',

  // Blueprint / Grid Lines
  gridLine: 'rgba(5, 83, 198, 0.07)',
  gridLineAccent: 'rgba(255, 153, 0, 0.08)',

  // Borders & Dividers
  borderSubtle: '#E2ECF8',
  borderDefault: '#CBDDF6',
  borderHighlight: 'rgba(5, 83, 198, 0.28)',
  borderOrange: 'rgba(255, 153, 0, 0.35)',

  // Typography
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  textBrandBlue: '#0553C6',
  textBrandOrange: '#FF9900',
  textOnPrimary: '#FFFFFF',
  textOnOrange: '#FFFFFF',

  // Semantic Colors
  success: '#16A34A',
  successBg: '#DCFCE7',
  warning: '#F59E0B',
  warningBg: '#FEF3C7',
  danger: '#EF4444',
  dangerBg: '#FEE2E2',

  // Window Controls
  windowClose: '#FF5F56',
  windowMinimize: '#FFBD2E',
  windowMaximize: '#27C93F',
  windowControlBorder: 'rgba(0, 0, 0, 0.12)',

  // Legacy shadow references preserved for backwards compatibility
  shadowWindow:
    '0 30px 80px -15px rgba(5, 83, 198, 0.14), 0 12px 30px -10px rgba(5, 83, 198, 0.06), 0 0 0 1px rgba(5, 83, 198, 0.08)',
  shadowAddressBar: '0 1px 3px rgba(5, 83, 198, 0.06)',
  shadowAddressBarActive:
    '0 0 0 3.5px rgba(5, 83, 198, 0.18), 0 2px 8px rgba(5, 83, 198, 0.12)',
  shadowButtonOrange: '0 4px 14px rgba(255, 153, 0, 0.38)',
  shadowCursor: 'drop-shadow(0 4px 10px rgba(15, 23, 42, 0.28))',
} as const;

export const BadgeVariants = {
  orange: {
    bg: BrandColors.orangeMuted,
    border: BrandColors.borderOrange,
    text: BrandColors.orangeDark,
    shadow: '0 8px 24px -6px rgba(255, 153, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.65)',
    innerHighlight: 'rgba(255, 255, 255, 0.55)',
  },
  blue: {
    bg: 'rgba(5, 83, 198, 0.06)',
    border: BrandColors.borderHighlight,
    text: BrandColors.primary,
    shadow: '0 8px 24px -6px rgba(5, 83, 198, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.65)',
    innerHighlight: 'rgba(255, 255, 255, 0.55)',
  },
} as const;

export const SpeechBubbleVariants = {
  white: { bg: '#FFFFFF', border: '#CBDDF6', text: BrandColors.textPrimary },
  'pastel-yellow': { bg: '#FFF7D6', border: '#F5B041', text: '#7A4B00' },
  'pastel-blue': { bg: '#EAF2FF', border: '#93C5FD', text: BrandColors.primaryDark },
  orange: { bg: BrandColors.orange, border: '#FFFFFF', text: '#FFFFFF' },
} as const;

export const StickyNoteVariants = {
  yellow: { bg: '#FFF6BF', border: '#F6D55C', pin: '#F59E0B', text: '#5C4200' },
  blue: { bg: '#E3F0FF', border: '#93C5FD', pin: BrandColors.primary, text: '#0B357A' },
  pink: { bg: '#FFE6EE', border: '#FDA4AF', pin: '#E11D48', text: '#7A122F' },
  mint: { bg: '#DCFCE7', border: '#86EFAC', pin: BrandColors.success, text: '#14532D' },
  orange: { bg: '#FFEDD5', border: '#FDBA74', pin: BrandColors.orange, text: '#7C2D12' },
} as const;
