import { EasingFunction, interpolate } from 'remotion';
import { CLAMP, EASE_OUT } from './spring';

/**
 * Deterministic progress curve [0 -> 1] between startFrame and startFrame + duration.
 */
export const progressCurve = (
  frame: number,
  startFrame: number,
  durationInFrames = 18,
  easing: EasingFunction = EASE_OUT,
): number => {
  if (durationInFrames <= 0) return frame >= startFrame ? 1 : 0;
  return interpolate(frame, [startFrame, startFrame + durationInFrames], [0, 1], {
    ...CLAMP,
    easing,
  });
};

/**
 * Clamped linear/eased opacity helper.
 */
export const interpolateOpacity = (
  frame: number,
  startFrame: number,
  durationInFrames = 8,
  from = 0,
  to = 1,
): number => {
  if (frame < startFrame) return from;
  if (durationInFrames <= 0) return to;
  return interpolate(frame, [startFrame, startFrame + durationInFrames], [from, to], CLAMP);
};
