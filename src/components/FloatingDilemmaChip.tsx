import React from 'react';
import { interpolate } from 'remotion';
import {
  BrandColors,
  FontFamilies,
  FontWeights,
  Radii,
} from '../design-system';
import {
  CLAMP,
  EASE_SMOOTH,
  floatLoop,
  formatTransform,
  progressCurve,
  springPop,
} from '../motion';

export interface FloatingDilemmaChipProps {
  frame: number;
  fps: number;
  start: number;
  icon: string;
  label: string;
  left?: number;
  right?: number;
  top: number;
  color?: string;
  accentColor?: string;
  /** Whether the chip is dimmed, or frame boolean condition */
  dimmed?: boolean;
  /** Frame at which the smooth dimming transition begins (default: 115) */
  dimStartFrame?: number;
  /** Duration in frames for the smooth dimming transition (default: 20) */
  dimDuration?: number;
  style?: React.CSSProperties;
}

/**
 * Floating Contextual Competition Dilemma Chip
 * Memakai reusable motion presets (`springPop`, `floatLoop`, `progressCurve`)
 * serta centralized design tokens.
 */
export const FloatingDilemmaChip: React.FC<FloatingDilemmaChipProps> = ({
  frame,
  fps,
  start,
  icon,
  label,
  left,
  right,
  top,
  color = BrandColors.textPrimary,
  accentColor = BrandColors.borderDefault,
  dimmed,
  dimStartFrame = 115,
  dimDuration = 20,
  style,
}) => {
  const local = Math.max(0, frame - start);

  // 1. Entrance spring pop via shared motion system
  const enterState = springPop({
    frame,
    fps,
    startFrame: start,
    scale: 0.8,
    distance: 0,
    springConfig: { damping: 13, mass: 0.5, stiffness: 140 },
  });

  // 2. Gentle continuous floating wave
  const floatY = floatLoop(local, 6, 0.08, left ?? right ?? 0);
  const floatRot = Math.cos(local * 0.06 + (left ?? 1)) * 2.2;

  // 3. Smooth continuous dimming transition
  const isDimmedRequested = dimmed !== undefined ? dimmed : frame >= dimStartFrame;
  const dimProgress = progressCurve(frame, dimStartFrame, dimDuration, EASE_SMOOTH);
  const effectiveDim = isDimmedRequested ? dimProgress : 0;

  const targetOpacity = interpolate(effectiveDim, [0, 1], [0.95, 0.28], CLAMP);
  const opacity = enterState.opacity * targetOpacity;

  const dimScaleFactor = interpolate(effectiveDim, [0, 1], [1.0, 0.93], CLAMP);
  const scale = enterState.scaleX * dimScaleFactor;

  const shadowAlpha = interpolate(effectiveDim, [0, 1], [0.12, 0.04], CLAMP);

  return (
    <div
      style={{
        position: 'absolute',
        top: top + floatY,
        left,
        right,
        opacity,
        transform: formatTransform({
          scaleX: scale,
          scaleY: scale,
          rotateDeg: floatRot,
        }),
        transformOrigin: '50% 50%',
        zIndex: 18,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '10px 18px',
        borderRadius: Radii.pill,
        backgroundColor: 'rgba(255, 255, 255, 0.94)',
        backdropFilter: 'blur(10px)',
        border: `1.5px solid ${accentColor}`,
        boxShadow: `0 10px 22px -5px rgba(5, 83, 198, ${shadowAlpha})`,
        fontFamily: FontFamilies.sans,
        fontSize: 18,
        fontWeight: FontWeights.bold,
        color,
        userSelect: 'none',
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      <span style={{ fontSize: 20 }}>{icon}</span>
      <span>{label}</span>
    </div>
  );
};

export default FloatingDilemmaChip;
