import React from 'react';
import {
  BrandColors,
  FontFamilies,
  FontWeights,
  Radii,
} from '../design-system';
import {
  EntrancePresetName,
  applyEntrancePreset,
  floatLoop,
  formatTransform,
} from '../motion';
import { VectorIcon } from '../svg';

export interface FloatingFeatureCardProps {
  title: string;
  subtitle: string;
  badgeText: string;
  accent: 'blue' | 'orange';
  icon: 'guide' | 'bootcamp';
  /** Optional frame-based preset motion */
  frame?: number;
  fps?: number;
  startFrame?: number;
  entrance?: EntrancePresetName;
  floatAmp?: number;
  /** Manual transform overrides (backward compatible) */
  opacity?: number;
  scale?: number;
  translateY?: number;
  style?: React.CSSProperties;
}

export const FloatingFeatureCard: React.FC<FloatingFeatureCardProps> = ({
  title,
  subtitle,
  badgeText,
  accent,
  icon,
  frame,
  fps = 30,
  startFrame = 0,
  entrance = 'springPop',
  floatAmp = 0,
  opacity: manualOpacity = 1,
  scale: manualScale = 1,
  translateY: manualTranslateY = 0,
  style,
}) => {
  const enterState =
    frame !== undefined
      ? applyEntrancePreset(entrance, { frame, fps, startFrame })
      : null;

  const waveY =
    frame !== undefined && floatAmp > 0
      ? floatLoop(Math.max(0, frame - startFrame), floatAmp, 0.08)
      : 0;

  const finalOpacity = (enterState?.opacity ?? 1) * manualOpacity;
  const finalScaleX = (enterState?.scaleX ?? 1) * manualScale;
  const finalScaleY = (enterState?.scaleY ?? 1) * manualScale;
  const finalY = (enterState?.translateY ?? 0) + manualTranslateY + waveY;

  const isBlue = accent === 'blue';
  const accentColor = isBlue ? BrandColors.primary : BrandColors.orange;
  const accentMuted = isBlue ? BrandColors.primaryMuted : BrandColors.orangeMuted;
  const accentBorder = isBlue ? BrandColors.borderHighlight : BrandColors.borderOrange;
  const shadowColor = isBlue ? 'rgba(5, 83, 198, 0.12)' : 'rgba(255, 153, 0, 0.14)';

  return (
    <div
      style={{
        width: 270,
        height: 74,
        borderRadius: Radii.md,
        backgroundColor: BrandColors.white,
        border: `1.5px solid ${accentBorder}`,
        boxShadow: `0 16px 36px -8px ${shadowColor}, 0 2px 8px rgba(0,0,0,0.03)`,
        padding: '10px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        opacity: finalOpacity,
        transform: formatTransform({
          translateX: enterState?.translateX ?? 0,
          translateY: finalY,
          scaleX: finalScaleX,
          scaleY: finalScaleY,
          rotateDeg: enterState?.rotateDeg ?? 0,
        }),
        transformOrigin: '50% 50%',
        userSelect: 'none',
        pointerEvents: 'none',
        ...style,
      }}
    >
      {/* Left Icon Pill */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: Radii.sm,
          backgroundColor: accentMuted,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <VectorIcon name={icon} size={22} color={accentColor} strokeWidth={2.2} />
      </div>

      {/* Content Text */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 6,
          }}
        >
          <span
            style={{
              fontSize: 13,
              fontWeight: FontWeights.bold,
              color: BrandColors.textPrimary,
              fontFamily: FontFamilies.sans,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {title}
          </span>

          <span
            style={{
              fontSize: 9.5,
              fontWeight: FontWeights.bold,
              padding: '2px 6px',
              borderRadius: 6,
              backgroundColor: accentMuted,
              color: accentColor,
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {badgeText}
          </span>
        </div>

        <p
          style={{
            margin: '3px 0 0 0',
            fontSize: 10.5,
            fontWeight: FontWeights.medium,
            color: BrandColors.textSecondary,
            fontFamily: FontFamilies.sans,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {subtitle}
        </p>
      </div>
    </div>
  );
};
