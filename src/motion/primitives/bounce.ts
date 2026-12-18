import { interpolate, spring } from 'remotion';
import { EXTEND_RIGHT } from './spring';

export interface DualSideBounceOptions {
  frame: number;
  fps: number;
  startFrame: number;
  /** Initial Y offset from below (positive px) */
  startY: number;
  /** Frame stagger between left side and right side (default: 3.5) */
  sideStagger?: number;
  /** Spring stiffness (default: 175) */
  stiffness?: number;
  /** Spring damping — low enough for visible overshoot bounce (default: 9) */
  damping?: number;
  /** Spring mass (default: 0.65) */
  mass?: number;
  /** Tilt sensitivity multiplier from (rightY - leftY) */
  tiltFactor?: number;
  /** Max rotation tilt in degrees (default: 4) */
  maxTiltDeg?: number;
  /** Elastic squash-and-stretch intensity (default: 0.35) */
  squashIntensity?: number;
  /** Initial scale before rising (default: 0.9) */
  startScale?: number;
}

export interface DualSideBounceResult {
  translateY: number;
  rotateDeg: number;
  leftSideOffsetY: number;
  rightSideOffsetY: number;
  scaleX: number;
  scaleY: number;
  progress: number;
}

/**
 * Deterministic non-linear dual-side bounce primitive:
 * left and right sides rise with staggered underdamped springs, producing
 * natural overshoot, asymmetric tilt, and velocity-driven squash-and-stretch.
 */
export const getDualSideBounce = ({
  frame,
  fps,
  startFrame,
  startY,
  sideStagger = 3.5,
  stiffness = 175,
  damping = 9,
  mass = 0.65,
  tiltFactor = 0.08,
  maxTiltDeg = 4,
  squashIntensity = 0.35,
  startScale = 0.9,
}: DualSideBounceOptions): DualSideBounceResult => {
  const evalSideSprings = (f: number) => {
    const left = spring({
      frame: Math.max(0, f - startFrame),
      fps,
      config: { damping, mass, stiffness },
    });
    const right = spring({
      frame: Math.max(0, f - (startFrame + sideStagger)),
      fps,
      config: {
        damping: Math.max(5, damping - 0.5),
        mass: mass * 1.03,
        stiffness: stiffness * 0.97,
      },
    });
    return { left, right };
  };

  const curr = evalSideSprings(frame);
  const prev = evalSideSprings(frame - 1);

  const leftY = interpolate(curr.left, [0, 1], [startY, 0], EXTEND_RIGHT);
  const rightY = interpolate(curr.right, [0, 1], [startY, 0], EXTEND_RIGHT);

  const translateY = (leftY + rightY) / 2;
  const avgSpring = (curr.left + curr.right) / 2;
  const prevAvgSpring = (prev.left + prev.right) / 2;

  const rawTilt = (rightY - leftY) * tiltFactor;
  const rotateDeg = Math.max(-maxTiltDeg, Math.min(maxTiltDeg, rawTilt));

  const leftSideOffsetY = (leftY - translateY) * 0.28;
  const rightSideOffsetY = (rightY - translateY) * 0.28;

  const velocity = avgSpring - prevAvgSpring;
  const stretch = Math.max(-0.07, Math.min(0.07, velocity * squashIntensity));
  const baseScale = interpolate(avgSpring, [0, 1], [startScale, 1], EXTEND_RIGHT);

  const scaleX = baseScale * (1 - stretch * 0.6);
  const scaleY = baseScale * (1 + stretch);

  return {
    translateY,
    rotateDeg,
    leftSideOffsetY,
    rightSideOffsetY,
    scaleX,
    scaleY,
    progress: avgSpring,
  };
};
