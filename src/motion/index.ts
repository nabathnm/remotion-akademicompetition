// Types
export type {
  SpringConfig,
  FrameContext,
  EntrancePresetName,
  ExitPresetName,
  AttentionPresetName,
  EntranceOptions,
  ExitOptions,
  AttentionOptions,
  MotionTransformResult,
  ShimmerResult,
} from './types';

// Primitives
export {
  CLAMP,
  EXTEND_RIGHT,
  EASE_OUT,
  EASE_IN_OUT,
  EASE_IN,
  EASE_SMOOTH,
  DEFAULT_SPRING,
  createSpring,
  formatTransform,
  lerpClamped,
} from './primitives/spring';
export { progressCurve, interpolateOpacity } from './primitives/fade';
export {
  getDualSideBounce,
  type DualSideBounceOptions,
  type DualSideBounceResult,
} from './primitives/bounce';
export { staggerStart, staggerRange } from './primitives/stagger';

// Entrance Presets
export {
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
  applyEntrancePreset,
} from './presets/entrance';

// Exit Presets
export {
  fadeOut,
  slideUpOut,
  slideDownOut,
  shrinkOut,
  scaleOut,
  floatAway,
  bounceOut,
  applyExitPreset,
} from './presets/exit';

// Attention & Micro Interactions
export {
  pulse,
  wiggle,
  shake,
  float,
  shimmer,
  heartbeat,
  pop,
  swing,
} from './presets/attention';

// Continuous Motion
export {
  floatLoop,
  continuousRotate,
  parallaxOffset,
  smoothCameraPath,
  type CameraKeyframeState,
} from './presets/continuous';

// Hooks
export { useEntrance, type UseEntranceConfig } from './hooks/useEntrance';
export { useExit, type UseExitConfig } from './hooks/useExit';
