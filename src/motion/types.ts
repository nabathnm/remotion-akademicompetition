import type { EasingFunction } from 'remotion';

export interface SpringConfig {
  damping?: number;
  mass?: number;
  stiffness?: number;
  overshootClamping?: boolean;
}

export interface FrameContext {
  frame: number;
  fps?: number;
}

export type EntrancePresetName =
  | 'fadeIn'
  | 'slideUp'
  | 'slideDown'
  | 'slideLeft'
  | 'slideRight'
  | 'springPop'
  | 'bounceIn'
  | 'scaleIn'
  | 'rotateIn'
  | 'elasticIn';

export type ExitPresetName =
  | 'fadeOut'
  | 'slideUpOut'
  | 'slideDownOut'
  | 'shrinkOut'
  | 'scaleOut'
  | 'floatAway'
  | 'bounceOut';

export type AttentionPresetName =
  | 'pulse'
  | 'wiggle'
  | 'shake'
  | 'float'
  | 'shimmer'
  | 'heartbeat'
  | 'pop'
  | 'swing';

export interface EntranceOptions extends FrameContext {
  startFrame?: number;
  durationInFrames?: number;
  delay?: number;
  distance?: number;
  scale?: number;
  rotation?: number;
  easing?: EasingFunction;
  springConfig?: SpringConfig;
}

export interface ExitOptions extends FrameContext {
  startFrame: number;
  durationInFrames?: number;
  distance?: number;
  scale?: number;
  easing?: EasingFunction;
}

export interface AttentionOptions {
  frame: number;
  startFrame?: number;
  durationInFrames?: number;
  intensity?: number;
  speed?: number;
  phase?: number;
}

export interface MotionTransformResult {
  opacity: number;
  translateX: number;
  translateY: number;
  scaleX: number;
  scaleY: number;
  rotateDeg: number;
  /** Combined CSS transform string */
  transform: string;
  /** Optional relative child offsets for dual-side bounce motion */
  leftSideOffsetY?: number;
  rightSideOffsetY?: number;
}

export interface ShimmerResult {
  opacity: number;
  translatePct: number;
  transform: string;
}
