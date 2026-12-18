import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BadgeVariants,
  FontFamilies,
  FontWeights,
  LetterSpacing,
  Radii,
} from '../design-system';
import {
  EntrancePresetName,
  ExitPresetName,
  applyEntrancePreset,
  applyExitPreset,
  formatTransform,
  shimmer as shimmerPreset,
  wiggle,
} from '../motion';

export type BadgeStyleVariant = 'transparent' | 'colored';
export type BadgeColor = 'orange' | 'blue';

export interface AnimatedBadgeProps {
  /** Optional explicit frame (falls back to `useCurrentFrame()` if omitted) */
  frame?: number;
  /** Optional explicit fps (falls back to `useVideoConfig().fps` if omitted) */
  fps?: number;
  startFrame?: number;
  fadeOut?: readonly [number, number];
  top?: number;
  left?: number | string;
  right?: number | string;
  bottom?: number | string;
  emoji: string;
  label: string;
  /**
   * 'transparent' -> glass look: translucent fill, blur, thin light border
   * 'colored'     -> solid look: filled with the palette of `color`
   */
  variant?: BadgeStyleVariant;
  /** Palette used by the 'colored' variant (and as accent glow for 'transparent') */
  color?: BadgeColor;
  entrance?: EntrancePresetName;
  exit?: ExitPresetName;
  shimmer?: boolean;
  emojiMicroMotion?: boolean;
  style?: React.CSSProperties;
}

/** Visual tokens for the transparent (glass) variant */
const TransparentTokens = {
  bg: 'rgba(255, 255, 255, 0.14)',
  border: 'rgba(255, 255, 255, 0.55)',
  text: '#FFFFFF',
  shadow: '0 4px 18px rgba(0, 0, 0, 0.12)',
  innerHighlight: 'rgba(255, 255, 255, 0.9)',
  textShadow: '0 1px 2px rgba(0, 0, 0, 0.35)',
  blur: 'blur(10px) saturate(140%)',
} as const;

/**
 * AnimatedBadge (Reference Implementation of Reusable Motion & Design System)
 * Two visual variants:
 *  - `transparent`: glass badge, translucent background + backdrop blur
 *  - `colored`: solid badge using the design-system palette (orange / blue)
 */
export const AnimatedBadge: React.FC<AnimatedBadgeProps> = ({
  frame: explicitFrame,
  fps: explicitFps,
  startFrame = 0,
  fadeOut,
  top,
  left,
  right,
  bottom,
  emoji,
  label,
  variant = 'colored',
  color = 'orange',
  entrance = 'bounceIn',
  exit = 'floatAway',
  shimmer = true,
  emojiMicroMotion = true,
  style,
}) => {
  const ctxFrame = useCurrentFrame();
  const { fps: ctxFps } = useVideoConfig();
  const frame = explicitFrame ?? ctxFrame;
  const fps = explicitFps ?? ctxFps;

  // 1. Entrance preset with controlled overshoot
  const enterState = applyEntrancePreset(entrance, {
    frame,
    fps,
    startFrame,
    distance: 54,
    scale: 0.86,
  });

  // 2. Exit preset (natural easing, active only within fadeOut range)
  const exitState = fadeOut
    ? applyExitPreset(exit, {
        frame,
        startFrame: fadeOut[0],
        durationInFrames: Math.max(1, fadeOut[1] - fadeOut[0]),
        distance: 14,
        scale: 0.94,
      })
    : {
        opacity: 1,
        translateX: 0,
        translateY: 0,
        scaleX: 1,
        scaleY: 1,
        rotateDeg: 0,
        transform: 'none',
      };

  const opacity = enterState.opacity * exitState.opacity;
  if (opacity <= 0) return null;

  // 3. Emoji-only gentle micro-animation after entrance settles (label stays stable)
  const settleFrame = startFrame + 16;
  const emojiWiggle = emojiMicroMotion
    ? wiggle({
        frame,
        startFrame: settleFrame,
        intensity: 4.5,
        speed: 0.14,
      })
    : { rotateDeg: 0 };

  // 4. Shimmer sweep starts strictly after entrance settles using GPU transform
  const shimmerState = shimmer
    ? shimmerPreset({
        frame,
        startFrame: settleFrame,
        durationInFrames: 20,
      })
    : null;

  const isTransparent = variant === 'transparent';
  const isOrange = color === 'orange';
  const palette = isTransparent ? TransparentTokens : BadgeVariants[color];

  const wrapperTransform = formatTransform({
    translateX: enterState.translateX + exitState.translateX,
    translateY: enterState.translateY + exitState.translateY,
    rotateDeg: enterState.rotateDeg + exitState.rotateDeg,
    scaleX: enterState.scaleX * exitState.scaleX,
    scaleY: enterState.scaleY * exitState.scaleY,
  });

  const usesCenteredRow = left === undefined && right === undefined;

  // Shimmer: softer on glass, brighter on solid color
  const shimmerGradient = isTransparent
    ? 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent)'
    : 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.55), transparent)';

  return (
    <div
      style={{
        position: 'absolute',
        left: usesCenteredRow ? 0 : left,
        right: usesCenteredRow ? 0 : right,
        top,
        bottom,
        display: 'flex',
        justifyContent: usesCenteredRow ? 'center' : undefined,
        opacity,
        transform: wrapperTransform,
        transformOrigin: '50% 50%',
        userSelect: 'none',
        ...style,
      }}
    >
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: isOrange ? '9px 24px' : '8px 22px',
          borderRadius: Radii.pill,
          backgroundColor: palette.bg,
          border: `1.5px solid ${palette.border}`,
          color: palette.text,
          fontSize: isOrange ? 16 : 15,
          fontWeight: FontWeights.bold,
          fontFamily: FontFamilies.sans,
          letterSpacing: LetterSpacing.normal,
          boxShadow: palette.shadow,
          ...(isTransparent
            ? {
                backdropFilter: TransparentTokens.blur,
                WebkitBackdropFilter: TransparentTokens.blur,
                textShadow: TransparentTokens.textShadow,
              }
            : null),
        }}
      >
        {/* Subtle inner top highlight */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 16,
            right: 16,
            height: 1,
            backgroundColor: palette.innerHighlight,
            opacity: isTransparent ? 0.8 : 0.65,
            pointerEvents: 'none',
          }}
        />

        {/* Emoji with dedicated micro-interaction + dual-side bounce stagger */}
        <span
          style={{
            display: 'inline-block',
            fontSize: isOrange ? 18 : 17,
            transform: formatTransform({
              translateY: enterState.leftSideOffsetY ?? 0,
              rotateDeg: emojiWiggle.rotateDeg,
            }),
          }}
        >
          {emoji}
        </span>

        {/* Label kept steady for crisp legibility */}
        <span
          style={{
            display: 'inline-block',
            transform: formatTransform({
              translateY: enterState.rightSideOffsetY ?? 0,
            }),
          }}
        >
          {label}
        </span>

        {/* Transform-driven GPU Shimmer */}
        {shimmerState && shimmerState.opacity > 0 && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: 0,
              width: '45%',
              transform: shimmerState.transform,
              background: shimmerGradient,
              opacity: shimmerState.opacity,
              pointerEvents: 'none',
            }}
          />
        )}
      </div>
    </div>
  );
};

/* Contoh pemakaian:
<AnimatedBadge emoji="🔥" label="Promo" variant="transparent" />
<AnimatedBadge emoji="🔥" label="Promo" variant="colored" color="orange" />
<AnimatedBadge emoji="💧" label="Baru"  variant="colored" color="blue" />
*/