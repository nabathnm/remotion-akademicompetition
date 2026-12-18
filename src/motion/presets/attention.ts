import { interpolate } from 'remotion';
import { CLAMP, formatTransform } from '../primitives/spring';
import type {
  AttentionOptions,
  MotionTransformResult,
  ShimmerResult,
} from '../types';

const idle = (): MotionTransformResult => ({
  opacity: 1,
  translateX: 0,
  translateY: 0,
  scaleX: 1,
  scaleY: 1,
  rotateDeg: 0,
  transform: 'none',
});

export const pulse = ({
  frame,
  startFrame = 0,
  intensity = 0.04,
  speed = 0.14,
  phase = 0,
}: AttentionOptions): MotionTransformResult => {
  if (frame < startFrame) return idle();
  const s = 1 + Math.sin((frame - startFrame) * speed + phase) * intensity;
  return {
    opacity: 1,
    translateX: 0,
    translateY: 0,
    scaleX: s,
    scaleY: s,
    rotateDeg: 0,
    transform: formatTransform({ scaleX: s, scaleY: s }),
  };
};

export const wiggle = ({
  frame,
  startFrame = 0,
  intensity = 4.5,
  speed = 0.22,
  phase = 0,
}: AttentionOptions): MotionTransformResult => {
  if (frame < startFrame) return idle();
  const rot = Math.sin((frame - startFrame) * speed + phase) * intensity;
  return {
    opacity: 1,
    translateX: 0,
    translateY: 0,
    scaleX: 1,
    scaleY: 1,
    rotateDeg: rot,
    transform: formatTransform({ rotateDeg: rot }),
  };
};

export const shake = ({
  frame,
  startFrame = 0,
  durationInFrames = 16,
  intensity = 8,
}: AttentionOptions): MotionTransformResult => {
  const local = frame - startFrame;
  if (local < 0 || local > durationInFrames) return idle();
  const decay = Math.exp(-local / Math.max(2, durationInFrames * 0.4));
  const tx = Math.sin(local * 1.9) * intensity * decay;
  return {
    opacity: 1,
    translateX: tx,
    translateY: 0,
    scaleX: 1,
    scaleY: 1,
    rotateDeg: 0,
    transform: formatTransform({ translateX: tx }),
  };
};

export const float = ({
  frame,
  startFrame = 0,
  intensity = 6,
  speed = 0.08,
  phase = 0,
}: AttentionOptions): MotionTransformResult => {
  if (frame < startFrame) return idle();
  const ty = Math.sin((frame - startFrame) * speed + phase) * intensity;
  return {
    opacity: 1,
    translateX: 0,
    translateY: ty,
    scaleX: 1,
    scaleY: 1,
    rotateDeg: 0,
    transform: formatTransform({ translateY: ty }),
  };
};

/**
 * GPU-friendly transform-based shimmer sweep across a pill/badge surface.
 */
export const shimmer = ({
  frame,
  startFrame = 16,
  durationInFrames = 20,
}: AttentionOptions): ShimmerResult => {
  const endFrame = startFrame + durationInFrames;
  const translatePct = interpolate(frame, [startFrame, endFrame], [-140, 260], CLAMP);
  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 5, endFrame - 5, endFrame],
    [0, 1, 1, 0],
    CLAMP,
  );
  return {
    opacity,
    translatePct,
    transform: `translate3d(${translatePct}%, 0, 0) skewX(-20deg)`,
  };
};

export const heartbeat = ({
  frame,
  startFrame = 0,
  intensity = 0.08,
  speed = 0.12,
}: AttentionOptions): MotionTransformResult => {
  if (frame < startFrame) return idle();
  const t = (frame - startFrame) * speed;
  const beat = Math.pow(Math.max(0, Math.sin(t)), 4);
  const s = 1 + beat * intensity;
  return {
    opacity: 1,
    translateX: 0,
    translateY: 0,
    scaleX: s,
    scaleY: s,
    rotateDeg: 0,
    transform: formatTransform({ scaleX: s, scaleY: s }),
  };
};

export const pop = ({
  frame,
  startFrame = 0,
  durationInFrames = 14,
  intensity = 0.14,
}: AttentionOptions): MotionTransformResult => {
  const local = frame - startFrame;
  if (local < 0 || local > durationInFrames) return idle();
  const mid = durationInFrames * 0.4;
  const s = interpolate(
    local,
    [0, mid, durationInFrames],
    [1, 1 + intensity, 1],
    CLAMP,
  );
  return {
    opacity: 1,
    translateX: 0,
    translateY: 0,
    scaleX: s,
    scaleY: s,
    rotateDeg: 0,
    transform: formatTransform({ scaleX: s, scaleY: s }),
  };
};

export const swing = ({
  frame,
  startFrame = 0,
  intensity = 6,
  speed = 0.1,
  phase = 0,
}: AttentionOptions): MotionTransformResult => {
  if (frame < startFrame) return idle();
  const rot = Math.sin((frame - startFrame) * speed + phase) * intensity;
  return {
    opacity: 1,
    translateX: 0,
    translateY: 0,
    scaleX: 1,
    scaleY: 1,
    rotateDeg: rot,
    transform: formatTransform({ rotateDeg: rot }),
  };
};
