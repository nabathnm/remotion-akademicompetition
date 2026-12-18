import { interpolate } from 'remotion';
import {
  CLAMP,
  EASE_IN_OUT,
  EASE_OUT,
  CameraKeyframeState,
  DualSideBounceOptions,
  DualSideBounceResult,
  bounceIn as presetBounceIn,
  createSpring,
  floatLoop,
  getDualSideBounce,
  parallaxOffset,
  progressCurve,
  smoothCameraPath,
  springPop,
} from '../motion';

export {
  CLAMP,
  EASE_OUT,
  EASE_IN_OUT,
  getDualSideBounce,
  smoothCameraPath,
};
export type {
  CameraKeyframeState,
  DualSideBounceOptions,
  DualSideBounceResult,
};

export const progress = progressCurve;
export const playfulSpring = createSpring;
export const floatWave = floatLoop;
export const parallaxY = parallaxOffset;

export const slideIn = (
  frame: number,
  startFrame: number,
  duration = 18,
  distance = 40,
  direction: 'up' | 'down' | 'left' | 'right' = 'up',
) => {
  const p = progressCurve(frame, startFrame, duration);
  const opacity = interpolate(p, [0, 0.35], [0, 1], CLAMP);

  const offset = (1 - p) * distance;
  const x =
    direction === 'left' ? -offset : direction === 'right' ? offset : 0;
  const y = direction === 'up' ? offset : direction === 'down' ? -offset : 0;

  return { opacity, x, y, progress: p };
};

export const scalePop = (
  frame: number,
  fps: number,
  delay = 0,
  fromScale = 0.5,
) => {
  const res = springPop({
    frame,
    fps,
    startFrame: delay,
    scale: fromScale,
    distance: 0,
    springConfig: { damping: 11, mass: 0.55, stiffness: 185 },
  });
  return { opacity: res.opacity, scale: res.scaleX };
};

export interface BounceInOptions
  extends Partial<Omit<DualSideBounceOptions, 'frame' | 'fps'>> {
  frame: number;
  fps: number;
  startFrame?: number;
  fadeInFrames?: number;
}

export interface BounceInResult extends DualSideBounceResult {
  opacity: number;
  transform: string;
}

export const bounceIn = ({
  frame,
  fps,
  startFrame = 0,
  startY = 54,
  stiffness = 180,
  damping = 8.2,
  mass = 0.62,
  startScale = 0.86,
}: BounceInOptions): BounceInResult => {
  const res = presetBounceIn({
    frame,
    fps,
    startFrame,
    distance: startY,
    scale: startScale,
    springConfig: { stiffness, damping, mass },
  });

  return {
    translateY: res.translateY,
    rotateDeg: res.rotateDeg,
    leftSideOffsetY: res.leftSideOffsetY ?? 0,
    rightSideOffsetY: res.rightSideOffsetY ?? 0,
    scaleX: res.scaleX,
    scaleY: res.scaleY,
    progress: res.scaleX,
    opacity: res.opacity,
    transform: res.transform,
  };
};
