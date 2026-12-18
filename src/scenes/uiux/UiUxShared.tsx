import React from 'react';
import { interpolate } from 'remotion';
import { BrandColors } from '../../styles/colors';
import { VectorIcon, VectorIconName } from '../../svg';
import { CLAMP, EASE_IN_OUT } from '../../utils/animations';
import { FontWeights } from '../../design-system';

// ─────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────

export interface PanelTheme {
  /** Warna latar panel */
  bg: string;
  /** Warna badge & aksen utama */
  accent: string;
  /** Warna judul besar */
  title: string;
  /** Warna aksen sekunder (border saat menyala) */
  accentAlt: string;
  /** Warna teks pill saat tidak menyala */
  pillText: string;
  /** Warna border pill saat tidak menyala */
  pillBorder: string;
  /** Shadow pill saat menyala */
  pillGlow: string;
}

export interface Keyword<T extends string, K extends string = string> {
  label: T;
  cue: K;
}

export const PANEL_PADDING = '200px 28px 160px';
export const SECTION_GAP = 14;
export const CAT_GAP = 22;
export const CAT_SIZE = 300;

export const UI_THEME: PanelTheme = {
  bg: '#F0F6FF',
  accent: BrandColors.primary,
  title: BrandColors.primaryDark,
  accentAlt: BrandColors.orange,
  pillText: BrandColors.primaryDark,
  pillBorder: BrandColors.borderDefault,
  pillGlow: '0 8px 18px rgba(5, 83, 198, 0.25)',
};

export const UX_THEME: PanelTheme = {
  bg: '#FFF7EA',
  accent: BrandColors.orange,
  title: BrandColors.orangeDark,
  accentAlt: BrandColors.primary,
  pillText: BrandColors.orangeDark,
  pillBorder: '#FCD34D',
  pillGlow: BrandColors.shadowButtonOrange,
};

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────

/** Interpolasi keyframe kamera (frames & values harus sama panjang dan frames naik). */
export const track = (f: number, { frames, values }: { frames: number[]; values: number[] }) =>
  interpolate(f, frames, values, { ...CLAMP, easing: EASE_IN_OUT });

/** Mengembalikan keyword terakhir yang cue-nya sudah lewat (cue diasumsikan berurutan). */
export const getActiveKeyword = <T extends string, K extends string>(
  frame: number,
  keywords: ReadonlyArray<Keyword<T, K>>,
  cues: Record<K, number>,
  endFrame = Infinity,
): T | null => {
  if (frame >= endFrame) return null;
  for (let i = keywords.length - 1; i >= 0; i--) {
    if (frame >= cues[keywords[i].cue]) return keywords[i].label;
  }
  return null;
};

export const highlightBorder = (active: boolean, color: string, style: 'solid' | 'dashed' = 'solid') =>
  `2.5px ${style} ${active ? color : 'transparent'}`;

// ─────────────────────────────────────────────────────────────
// Shared building blocks
// ─────────────────────────────────────────────────────────────

/** Latar yang dibuat melebar agar gerakan kamera tidak menampilkan tepi kosong. */
export const ExtendedBackground: React.FC<{ color: string }> = ({ color }) => (
  <div
    style={{
      position: 'absolute',
      left: -600,
      right: -600,
      top: -600,
      bottom: -600,
      backgroundColor: color,
      pointerEvents: 'none',
    }}
  />
);

/** Panel layar penuh dengan layout kolom. */
export const FullPanel: React.FC<{ theme: PanelTheme; children: React.ReactNode }> = ({
  theme,
  children,
}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundColor: theme.bg,
      padding: PANEL_PADDING,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}
  >
    {children}
  </div>
);


export const PanelHeader: React.FC<{
  icon: VectorIconName;
  title: string | readonly [string, string];
  theme: PanelTheme;
}> = ({ icon, title, theme }) => {
  const lines: readonly string[] = typeof title === 'string' ? title.split('\n') : title;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 28,
        position: 'relative',
      }}
    >
      {/* Playful Icon Badge */}
      <div
        style={{
          width: 124,
          height: 124,
          borderRadius: 34,
          backgroundColor: theme.accent,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          transform: 'rotate(-7deg)',
          boxShadow: `0 12px 0 ${theme.accent}30`,
          border: '4px solid #FFFFFF',
        }}
      >
        <VectorIcon name={icon} size={76} color="#FFFFFF" />

        {/* Decorative sparkle */}
        <div
          style={{
            position: 'absolute',
            top: -16,
            right: -14,
            fontSize: 34,
            color: '#FFB547',
            transform: 'rotate(12deg)',
          }}
        >
          ✦
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: -9,
            left: -12,
            width: 22,
            height: 22,
            borderRadius: '50%',
            backgroundColor: '#FFB547',
            border: '4px solid #FFFFFF',
          }}
        />
      </div>

      {/* Title */}
      <div style={{ position: 'relative' }}>
        <div
          style={{
            fontSize: 84,
            fontWeight: FontWeights.bold,
            lineHeight: 0.98,
            letterSpacing: -3,
            color: theme.title,
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          {lines.map((line, idx) => (
            <div
              key={idx}
              style={{
                whiteSpace: 'nowrap',
                ...(idx === lines.length - 1
                  ? {
                      color: theme.accent,
                    }
                  : {}),
              }}
            >
              {line}
            </div>
          ))}
        </div>

        {/* Underline accent */}
        <div
          style={{
            width: 100,
            height: 9,
            marginTop: 14,
            borderRadius: 99,
            backgroundColor: '#FFB547',
            transform: 'rotate(-2deg)',
          }}
        />
      </div>
    </div>
  );
};
