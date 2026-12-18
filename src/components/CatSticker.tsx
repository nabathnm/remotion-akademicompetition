import React from 'react';
import { Img, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BrandColors,
  FontWeights,
  Radii,
  Shadows,
} from '../design-system';
import {
  EntrancePresetName,
  applyEntrancePreset,
  floatLoop,
  formatTransform,
  wiggle,
} from '../motion';
import { CAT_STICKER_ASSETS, CatPoseId } from '../utils/assets';

export interface CatStickerProps {
  pose: CatPoseId;
  size?: number;
  startFrame?: number;
  entrance?: EntrancePresetName;
  tiltDeg?: number;
  floatAmplitude?: number;
  floatSpeed?: number;
  /** Framed collage sticker (polaroid white border) vs raw transparent PNG */
  variant?: 'sticker-card' | 'cutout';
  badge?: string;
  style?: React.CSSProperties;
}

/**
 * CatSticker Component
 * Menampilkan stiker kucing aktual dari folder `public/` dengan reusable motion presets
 * (`springPop` / `bounceIn` / dll.), continuous float + wiggle, dan design system tokens.
 */
export const CatSticker: React.FC<CatStickerProps> = ({
  pose,
  size = 280,
  startFrame = 0,
  entrance = 'springPop',
  tiltDeg = -2,
  floatAmplitude = 6,
  floatSpeed = 0.075,
  variant,
  badge,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const meta = CAT_STICKER_ASSETS[pose];
  const resolvedVariant =
    variant ?? (meta.isTransparentCutout ? 'cutout' : 'sticker-card');

  const localFrame = Math.max(0, frame - startFrame);
  const enterState = applyEntrancePreset(entrance, {
    frame,
    fps,
    startFrame,
    scale: 0.55,
    distance: 42,
    springConfig: { damping: 11, mass: 0.6, stiffness: 155 },
  });

  const isVisible = frame >= startFrame;
  const waveY = isVisible ? floatLoop(localFrame, floatAmplitude, floatSpeed) : 0;
  const waveWiggle = isVisible
    ? wiggle({ frame, startFrame, intensity: 1.8, speed: 0.055 })
    : { rotateDeg: 0 };

  const innerScale = meta.innerScale ?? 1;
  const containerTransform = formatTransform({
    translateX: enterState.translateX,
    translateY: enterState.translateY + waveY,
    rotateDeg: tiltDeg + waveWiggle.rotateDeg + enterState.rotateDeg,
    scaleX: enterState.scaleX,
    scaleY: enterState.scaleY,
  });

  if (resolvedVariant === 'cutout') {
    return (
      <div
        style={{
          position: 'relative',
          width: size,
          height: size,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: enterState.opacity,
          transform: containerTransform,
          transformOrigin: '50% 60%',
          userSelect: 'none',
          pointerEvents: 'none',
          ...style,
        }}
      >
        <Img
          src={staticFile(meta.file)}
          alt={meta.alt}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            transform: `scale(${innerScale})`,
            filter:
              'drop-shadow(0 12px 24px rgba(15, 23, 42, 0.18)) drop-shadow(0 0 2px rgba(255, 255, 255, 0.95))',
          }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.14),
        backgroundColor: BrandColors.white,
        padding: 8,
        boxShadow: Shadows.sticker,
        border: `3px solid ${BrandColors.white}`,
        outline: '2px solid rgba(255, 153, 0, 0.25)',
        opacity: enterState.opacity,
        transform: containerTransform,
        transformOrigin: '50% 60%',
        userSelect: 'none',
        pointerEvents: 'none',
        ...style,
      }}
    >

      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: Math.round(size * 0.11),
          overflow: 'hidden',
          backgroundColor: '#FFFDF8',
        }}
      >
        <Img
          src={staticFile(meta.file)}
          alt={meta.alt}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${innerScale})`,
            display: 'block',
            translate: '-1.4px -3.8px',
            scale: 0.999,
            rotate: '0.6deg'
          }}
        />
      </div>

      {badge && (
        <div
          style={{
            position: 'absolute',
            bottom: -14,
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '6px 16px',
            borderRadius: Radii.pill,
            backgroundColor: BrandColors.primary,
            color: BrandColors.white,
            fontSize: 19,
            fontWeight: FontWeights.medium,
            whiteSpace: 'nowrap',
            boxShadow: '0 6px 14px rgba(5, 83, 198, 0.28)',
            border: `2px solid ${BrandColors.white}`,
          }}
        >
          {badge}
        </div>
      )}
    </div>
  );
};
