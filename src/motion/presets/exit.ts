import { interpolate } from 'remotion';
import { progressCurve } from '../primitives/fade';
import { CLAMP, EASE_IN, EASE_OUT, formatTransform } from '../primitives/spring';
import type { ExitOptions, ExitPresetName, MotionTransformResult } from '../types';

const makeExit = (partial: Partial<MotionTransformResult>): MotionTransformResult => {
  const translateX = partial.translateX ?? 0;
  const translateY = partial.translateY ?? 0;
  const scaleX = partial.scaleX ?? 1;
  const scaleY = partial.scaleY ?? 1;
  const rotateDeg = partial.rotateDeg ?? 0;

  return {
    opacity: partial.opacity ?? 1,
    translateX,
    translateY,
    scaleX,
    scaleY,
    rotateDeg,
    transform: formatTransform({
      translateX,
      translateY,
      rotateDeg,
      scaleX,
      scaleY,
    }),
  };
};

export const fadeOut = (opts: ExitOptions): MotionTransformResult => {
  const p = progressCurve(
    opts.frame,
    opts.startFrame,
    opts.durationInFrames ?? 14,
    opts.easing ?? EASE_OUT,
  );
  return makeExit({ opacity: 1 - p });
};

export const slideUpOut = (opts: ExitOptions): MotionTransformResult => {
  const p = progressCurve(
    opts.frame,
    opts.startFrame,
    opts.durationInFrames ?? 15,
    opts.easing ?? EASE_IN,
  );
  const dist = opts.distance ?? 24;
  return makeExit({ opacity: 1 - p, translateY: -dist * p });
};

export const slideDownOut = (opts: ExitOptions): MotionTransformResult => {
  const p = progressCurve(
    opts.frame,
    opts.startFrame,
    opts.durationInFrames ?? 15,
    opts.easing ?? EASE_IN,
  );
  const dist = opts.distance ?? 24;
  return makeExit({ opacity: 1 - p, translateY: dist * p });
};

export const shrinkOut = (opts: ExitOptions): MotionTransformResult => {
  const p = progressCurve(
    opts.frame,
    opts.startFrame,
    opts.durationInFrames ?? 14,
    opts.easing ?? EASE_IN,
  );
  const targetScale = opts.scale ?? 0.72;
  const s = interpolate(p, [0, 1], [1, targetScale], CLAMP);
  return makeExit({ opacity: 1 - p, scaleX: s, scaleY: s });
};

export const scaleOut = (opts: ExitOptions): MotionTransformResult => {
  const p = progressCurve(
    opts.frame,
    opts.startFrame,
    opts.durationInFrames ?? 14,
    opts.easing ?? EASE_OUT,
  );
  const targetScale = opts.scale ?? 0.92;
  const s = interpolate(p, [0, 1], [1, targetScale], CLAMP);
  return makeExit({ opacity: 1 - p, scaleX: s, scaleY: s });
};

export const floatAway = (opts: ExitOptions): MotionTransformResult => {
  const p = progressCurve(
    opts.frame,
    opts.startFrame,
    opts.durationInFrames ?? 15,
    opts.easing ?? EASE_OUT,
  );
  const dist = opts.distance ?? 14;
  const targetScale = opts.scale ?? 0.94;
  const s = interpolate(p, [0, 1], [1, targetScale], CLAMP);
  return makeExit({
    opacity: 1 - p,
    translateY: -dist * p,
    scaleX: s,
    scaleY: s,
  });
};

export const bounceOut = (opts: ExitOptions): MotionTransformResult => {
  const dur = opts.durationInFrames ?? 18;
  const p = progressCurve(opts.frame, opts.startFrame, dur, EASE_IN);
  const anticipate =
    opts.frame >= opts.startFrame
      ? interpolate(
          opts.frame,
          [opts.startFrame, opts.startFrame + dur * 0.25, opts.startFrame + dur],
          [1, 1.06, opts.scale ?? 0.68],
          CLAMP,
        )
      : 1;
  return makeExit({
    opacity: 1 - p,
    translateY: -12 * p,
    scaleX: anticipate,
    scaleY: anticipate,
  });
};

const EXIT_PRESET_MAP: Record<
  ExitPresetName,
  (opts: ExitOptions) => MotionTransformResult
> = {
  fadeOut,
  slideUpOut,
  slideDownOut,
  shrinkOut,
  scaleOut,
  floatAway,
  bounceOut,
};

export const applyExitPreset = (
  preset: ExitPresetName,
  opts: ExitOptions,
): MotionTransformResult => EXIT_PRESET_MAP[preset](opts);
