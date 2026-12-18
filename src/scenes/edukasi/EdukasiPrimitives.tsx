import React from 'react';
import { interpolate } from 'remotion';
import { BrandColors, FontFamilies } from '../../design-system';
import {
  CLAMP as EDU_CLAMP,
  EASE_IN,
  EASE_OUT as eduEaseOut,
  createSpring,
  progressCurve,
} from '../../motion';

export { EDU_CLAMP, eduEaseOut };
export const EDU_FONT = FontFamilies.sans;
export const EDU_PAD = 80;

export const eduProgress = (frame: number, start: number, duration = 18) =>
  progressCurve(frame, start, duration, eduEaseOut);

/**
 * Wrapper transisi masuk & keluar yang seragam antar scene edukasi
 * sehingga handoff terasa mulus tanpa kedip.
 */
export const EdukasiSceneTransition: React.FC<{
  frame: number;
  durationInFrames: number;
  enterFrames?: number;
  exitFrames?: number;
  children: React.ReactNode;
}> = ({
  frame,
  durationInFrames,
  enterFrames = 12,
  exitFrames = 14,
  children,
}) => {
  const enter = enterFrames > 0 ? eduProgress(frame, 0, enterFrames) : 1;
  const exit =
    exitFrames > 0
      ? progressCurve(frame, durationInFrames - exitFrames, exitFrames, EASE_IN)
      : 0;

  const translateY = (1 - enter) * 28 - exit * 32;
  const opacity = enter * (1 - exit);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Teks naik dari balik mask dengan fade-in halus.
 */
export const EdukasiMaskLine: React.FC<{
  frame: number;
  start: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ frame, start, children, style }) => {
  const p = eduProgress(frame, start, 18);
  const opacity = interpolate(p, [0, 0.3], [0, 1], EDU_CLAMP);

  return (
    <div style={{ overflow: 'hidden', paddingBottom: 10, marginBottom: -10 }}>
      <div
        style={{
          transform: `translateY(${(1 - p) * 108}%)`,
          opacity,
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/**
 * Header langkah edukasi (Pill kategori + nomor langkah + progress bar 3 segmen).
 */
export const EdukasiStepHeader: React.FC<{
  frame: number;
  fps: number;
  step: 1 | 2 | 3;
  tag: string;
  accent?: 'blue' | 'orange';
}> = ({ frame, fps, step, tag, accent = 'blue' }) => {
  const pop = createSpring(frame, fps, 2, {
    damping: 14,
    mass: 0.55,
    stiffness: 160,
  });

  const accentColor =
    accent === 'orange' ? BrandColors.orange : BrandColors.primary;
  const accentBg =
    accent === 'orange' ? BrandColors.orangeMuted : BrandColors.primaryMuted;
  const accentBorder =
    accent === 'orange'
      ? BrandColors.borderOrange
      : BrandColors.borderHighlight;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        opacity: interpolate(pop, [0, 0.4], [0, 1], EDU_CLAMP),
        transform: `translateY(${interpolate(pop, [0, 1], [16, 0], EDU_CLAMP)}px)`,
      }}
    >
      {/* Baris Pill Kategori & Step Counter */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 20px',
            borderRadius: 999,
            backgroundColor: accentBg,
            border: `1.5px solid ${accentBorder}`,
            color: accentColor,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: '0.02em',
          }}
        >
          <span>{tag}</span>
        </div>

        <div
          style={{
            fontSize: 26,
            fontWeight: 800,
            fontVariantNumeric: 'tabular-nums',
            color: BrandColors.textMuted,
          }}
        >
          <span style={{ color: accentColor }}>0{step}</span> / 03
        </div>
      </div>

      {/* Segmented Step Progress Indicator */}
      <div style={{ display: 'flex', gap: 10, width: '100%' }}>
        {[1, 2, 3].map((idx) => {
          const isActive = idx === step;
          const isCompleted = idx < step;
          const fillWidth = isCompleted
            ? 100
            : isActive
            ? eduProgress(frame, 6, 20) * 100
            : 0;

          return (
            <div
              key={idx}
              style={{
                flex: 1,
                height: 8,
                borderRadius: 99,
                backgroundColor: BrandColors.borderSubtle,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${fillWidth}%`,
                  height: '100%',
                  borderRadius: 99,
                  backgroundColor: isActive
                    ? accentColor
                    : BrandColors.primaryLight,
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Kartu perbandingan "Jangan Lakukan (Salah) vs Lakukan Ini (Benar)".
 */
export const ComparisonCallout: React.FC<{
  frame: number;
  fps: number;
  startFrame: number;
  type: 'wrong' | 'right';
  label: string;
  text: string;
}> = ({ frame, fps, startFrame, type, label, text }) => {
  const local = Math.max(0, frame - startFrame);
  const s = createSpring(frame, fps, startFrame, {
    damping: 14,
    mass: 0.6,
    stiffness: 150,
  });

  const isRight = type === 'right';
  const badgeColor = isRight ? BrandColors.primary : '#EF4444';
  const bgColor = isRight ? '#F0F6FF' : '#FEF2F2';
  const borderColor = isRight ? BrandColors.borderHighlight : 'rgba(239, 68, 68, 0.25)';

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 18,
        padding: '22px 26px',
        borderRadius: 24,
        backgroundColor: bgColor,
        border: `2px solid ${borderColor}`,
        opacity: interpolate(local, [0, 8], [0, 1], EDU_CLAMP),
        transform: `translateY(${interpolate(s, [0, 1], [24, 0], EDU_CLAMP)}px) scale(${interpolate(s, [0, 1], [0.96, 1], EDU_CLAMP)})`,
        boxShadow: isRight
          ? '0 12px 30px -8px rgba(5, 83, 198, 0.14)'
          : '0 8px 20px -8px rgba(239, 68, 68, 0.08)',
      }}
    >
      <div
        style={{
          flexShrink: 0,
          width: 42,
          height: 42,
          borderRadius: 14,
          backgroundColor: badgeColor,
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 22,
          fontWeight: 900,
          marginTop: 2,
        }}
      >
        {isRight ? '✓' : '✕'}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span
          style={{
            fontSize: 20,
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            color: badgeColor,
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontSize: 30,
            fontWeight: 600,
            lineHeight: 1.35,
            color: BrandColors.textPrimary,
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};
