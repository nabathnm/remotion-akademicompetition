import { interpolate } from 'remotion';
import { getDualSideBounce } from '../primitives/bounce';
import { interpolateOpacity, progressCurve } from '../primitives/fade';
import { CLAMP, EASE_OUT, createSpring, formatTransform } from '../primitives/spring';
import type {
  EntranceOptions,
  EntrancePresetName,
  MotionTransformResult,
} from '../types';

const makeResult = (
  partial: Partial<MotionTransformResult>,
): MotionTransformResult => {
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
    leftSideOffsetY: partial.leftSideOffsetY,
    rightSideOffsetY: partial.rightSideOffsetY,
    transform: formatTransform({
      translateX,
      translateY,
      rotateDeg,
      scaleX,
      scaleY,
    }),
  };
};

const getEffectiveStart = (opts: EntranceOptions) =>
  (opts.startFrame ?? 0) + (opts.delay ?? 0);

export const fadeIn = (opts: EntranceOptions): MotionTransformResult => {
  const start = getEffectiveStart(opts);
  const p = progressCurve(
    opts.frame,
    start,
    opts.durationInFrames ?? 12,
    opts.easing ?? EASE_OUT,
  );
  return makeResult({ opacity: p });
};

const slideDirectional = (
  opts: EntranceOptions,
  axis: 'x' | 'y',
  sign: 1 | -1,
): MotionTransformResult => {
  const start = getEffectiveStart(opts);
  const dist = opts.distance ?? 40;
  const p = progressCurve(
    opts.frame,
    start,
    opts.durationInFrames ?? 18,
    opts.easing ?? EASE_OUT,
  );
  const opacity = interpolate(p, [0, 0.35], [0, 1], CLAMP);
  const offset = (1 - p) * dist * sign;
  return makeResult({
    opacity,
    translateX: axis === 'x' ? offset : 0,
    translateY: axis === 'y' ? offset : 0,
  });
};

export const slideUp = (opts: EntranceOptions): MotionTransformResult =>
  slideDirectional(opts, 'y', 1);

export const slideDown = (opts: EntranceOptions): MotionTransformResult =>
  slideDirectional(opts, 'y', -1);

export const slideLeft = (opts: EntranceOptions): MotionTransformResult =>
  slideDirectional(opts, 'x', -1);

export const slideRight = (opts: EntranceOptions): MotionTransformResult =>
  slideDirectional(opts, 'x', 1);

export const springPop = (opts: EntranceOptions): MotionTransformResult => {
  const start = getEffectiveStart(opts);
  const fps = opts.fps ?? 30;
  const fromScale = opts.scale ?? 0.55;
  const dist = opts.distance ?? 24;

  const s = createSpring(opts.frame, fps, start, {
    damping: 11,
    mass: 0.55,
    stiffness: 175,
    ...opts.springConfig,
  });

  const isStarted = opts.frame >= start;
  const opacity = isStarted
    ? interpolateOpacity(opts.frame, start, 6, 0, 1)
    : 0;
  const scale = isStarted
    ? interpolate(s, [0, 1], [fromScale, 1], CLAMP)
    : fromScale;
  const translateY = isStarted ? interpolate(s, [0, 1], [dist, 0], CLAMP) : dist;

  return makeResult({ opacity, scaleX: scale, scaleY: scale, translateY });
};

export const bounceIn = (opts: EntranceOptions): MotionTransformResult => {
  const start = getEffectiveStart(opts);
  const fps = opts.fps ?? 30;
  const b = getDualSideBounce({
    frame: opts.frame,
    fps,
    startFrame: start,
    startY: opts.distance ?? 54,
    sideStagger: 3.5,
    stiffness: opts.springConfig?.stiffness ?? 180,
    damping: opts.springConfig?.damping ?? 8.2,
    mass: opts.springConfig?.mass ?? 0.62,
    tiltFactor: 0.14,
    maxTiltDeg: 4.5,
    squashIntensity: 0.38,
    startScale: opts.scale ?? 0.86,
  });

  const opacity = interpolateOpacity(opts.frame, start, 5, 0, 1);

  return makeResult({
    opacity,
    translateY: b.translateY,
    scaleX: b.scaleX,
    scaleY: b.scaleY,
    rotateDeg: b.rotateDeg,
    leftSideOffsetY: b.leftSideOffsetY,
    rightSideOffsetY: b.rightSideOffsetY,
  });
};

export const scaleIn = (opts: EntranceOptions): MotionTransformResult => {
  const start = getEffectiveStart(opts);
  const fromScale = opts.scale ?? 0.72;
  const p = progressCurve(
    opts.frame,
    start,
    opts.durationInFrames ?? 16,
    opts.easing ?? EASE_OUT,
  );
  const opacity = interpolate(p, [0, 0.4], [0, 1], CLAMP);
  const s = interpolate(p, [0, 1], [fromScale, 1], CLAMP);
  return makeResult({ opacity, scaleX: s, scaleY: s });
};

export const rotateIn = (opts: EntranceOptions): MotionTransformResult => {
  const start = getEffectiveStart(opts);
  const fps = opts.fps ?? 30;
  const fromRot = opts.rotation ?? -14;
  const fromScale = opts.scale ?? 0.75;
  const s = createSpring(opts.frame, fps, start, {
    damping: 12,
    mass: 0.6,
    stiffness: 150,
    ...opts.springConfig,
  });

  const isStarted = opts.frame >= start;
  const opacity = isStarted ? interpolateOpacity(opts.frame, start, 7, 0, 1) : 0;
  const scale = isStarted ? interpolate(s, [0, 1], [fromScale, 1], CLAMP) : fromScale;
  const rotateDeg = isStarted ? interpolate(s, [0, 1], [fromRot, 0], CLAMP) : fromRot;

  return makeResult({ opacity, scaleX: scale, scaleY: scale, rotateDeg });
};

export const elasticIn = (opts: EntranceOptions): MotionTransformResult => {
  const start = getEffectiveStart(opts);
  const fps = opts.fps ?? 30;
  const fromScale = opts.scale ?? 0.4;
  const s = createSpring(opts.frame, fps, start, {
    damping: 7.5,
    mass: 0.55,
    stiffness: 200,
    ...opts.springConfig,
  });

  const isStarted = opts.frame >= start;
  const opacity = isStarted ? interpolateOpacity(opts.frame, start, 5, 0, 1) : 0;
  const scale = isStarted ? fromScale + (1 - fromScale) * s : fromScale;

  return makeResult({ opacity, scaleX: scale, scaleY: scale });
};

const ENTRANCE_PRESET_MAP: Record<
  EntrancePresetName,
  (opts: EntranceOptions) => MotionTransformResult
> = {
  fadeIn,
  slideUp,
  slideDown,
  slideLeft,
  slideRight,
  springPop,
  bounceIn,
  scaleIn,
  rotateIn,
  elasticIn,
};

export const applyEntrancePreset = (
  preset: EntrancePresetName,
  opts: EntranceOptions,
): MotionTransformResult => ENTRANCE_PRESET_MAP[preset](opts);
