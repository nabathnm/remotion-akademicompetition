import { Easing, interpolate, spring } from 'remotion';
import type { SpringConfig } from '../types';

export const CLAMP = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

export const EXTEND_RIGHT = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'extend' as const,
};

export const EASE_OUT = Easing.bezier(0.22, 1, 0.36, 1);
export const EASE_IN_OUT = Easing.bezier(0.45, 0, 0.25, 1);
export const EASE_IN = Easing.in(Easing.quad);
export const EASE_SMOOTH = Easing.bezier(0.25, 1, 0.5, 1);

export const DEFAULT_SPRING: Required<Omit<SpringConfig, 'overshootClamping'>> = {
  damping: 12,
  mass: 0.65,
  stiffness: 160,
};

export const createSpring = (
  frame: number,
  fps: number,
  startFrame = 0,
  config: SpringConfig = DEFAULT_SPRING,
): number =>
  spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: {
      damping: config.damping ?? DEFAULT_SPRING.damping,
      mass: config.mass ?? DEFAULT_SPRING.mass,
      stiffness: config.stiffness ?? DEFAULT_SPRING.stiffness,
      overshootClamping: config.overshootClamping,
    },
  });

export const formatTransform = ({
  translateX = 0,
  translateY = 0,
  rotateDeg = 0,
  scaleX = 1,
  scaleY = 1,
}: {
  translateX?: number;
  translateY?: number;
  rotateDeg?: number;
  scaleX?: number;
  scaleY?: number;
}): string => {
  const parts: string[] = [];
  if (translateX !== 0 || translateY !== 0) {
    parts.push(`translate3d(${translateX}px, ${translateY}px, 0)`);
  }
  if (rotateDeg !== 0) {
    parts.push(`rotate(${rotateDeg}deg)`);
  }
  if (scaleX !== 1 || scaleY !== 1) {
    parts.push(
      scaleX === scaleY ? `scale(${scaleX})` : `scale(${scaleX}, ${scaleY})`,
    );
  }
  return parts.length > 0 ? parts.join(' ') : 'none';
};

export const lerpClamped = (
  value: number,
  inputRange: [number, number],
  outputRange: [number, number],
): number => interpolate(value, inputRange, outputRange, CLAMP);
