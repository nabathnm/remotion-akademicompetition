import React from 'react';
import {
  BrandColors,
  FontFamilies,
  FontWeights,
  Radii,
} from '../design-system';
import { formatTransform } from '../motion';

export interface KeywordPillTheme {
  accent: string;
  accentAlt: string;
  pillText: string;
  pillBorder: string;
  pillGlow: string;
}

export const KEYWORD_PILL_THEMES: Record<'blue' | 'orange', KeywordPillTheme> = {
  blue: {
    accent: BrandColors.primary,
    accentAlt: BrandColors.orange,
    pillText: BrandColors.primaryDark,
    pillBorder: BrandColors.borderDefault,
    pillGlow: '0 8px 18px rgba(5, 83, 198, 0.25)',
  },
  orange: {
    accent: BrandColors.orange,
    accentAlt: BrandColors.primary,
    pillText: BrandColors.orangeDark,
    pillBorder: '#FCD34D',
    pillGlow: BrandColors.shadowButtonOrange,
  },
};

export interface KeywordPillProps {
  label: string;
  icon?: React.ReactNode;
  isLit?: boolean;
  variant?: 'blue' | 'orange';
  /** Optional custom theme override (takes precedence over variant) */
  theme?: KeywordPillTheme;
  /** 0–1 fade-in progress before cue arrives (default: 1) */
  appear?: number;
  /** Minimum opacity when waiting (default: 0.25) */
  minOpacity?: number;
  fontSize?: number;
  style?: React.CSSProperties;
}

/**
 * Reusable KeywordPill Component
 * Pill kata kunci interaktif yang menyala saat di-highlight (misalnya sinkronisasi VO).
 */
export const KeywordPill: React.FC<KeywordPillProps> = ({
  label,
  icon,
  isLit = false,
  variant = 'blue',
  theme,
  appear = 1,
  minOpacity = 0.25,
  fontSize = 22,
  style,
}) => {
  const palette = theme ?? KEYWORD_PILL_THEMES[variant];

  return (
    <div
      style={{
        padding: '12px 14px',
        borderRadius: Radii.pill,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        textAlign: 'center',
        fontFamily: FontFamilies.sans,
        fontSize,
        fontWeight: FontWeights.medium,
        backgroundColor: isLit ? palette.accent : BrandColors.white,
        color: isLit ? BrandColors.white : palette.pillText,
        border: `2px solid ${isLit ? palette.accentAlt : palette.pillBorder}`,
        transform: formatTransform({
          scaleX: isLit ? 1.05 : 1,
          scaleY: isLit ? 1.05 : 1,
        }),
        opacity: Math.max(minOpacity, appear),
        boxShadow: isLit ? palette.pillGlow : undefined,
        userSelect: 'none',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {icon && (
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {icon}
        </span>
      )}
      <span>{label}</span>
    </div>
  );
};
