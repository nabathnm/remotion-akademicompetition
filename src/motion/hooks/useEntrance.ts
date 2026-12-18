import { useCurrentFrame, useVideoConfig } from 'remotion';
import { applyEntrancePreset } from '../presets/entrance';
import type {
  EntranceOptions,
  EntrancePresetName,
  MotionTransformResult,
} from '../types';

export interface UseEntranceConfig
  extends Omit<EntranceOptions, 'frame' | 'fps'> {
  preset?: EntrancePresetName;
  frame?: number;
  fps?: number;
}

/**
 * Frame-deterministic entrance hook.
 * Reads `useCurrentFrame()` / `useVideoConfig()` by default, while supporting
 * explicit `frame` and `fps` overrides for scenes passing manual timing.
 */
export const useEntrance = ({
  preset = 'springPop',
  frame: explicitFrame,
  fps: explicitFps,
  ...options
}: UseEntranceConfig = {}): MotionTransformResult => {
  const ctxFrame = useCurrentFrame();
  const ctxConfig = useVideoConfig();

  return applyEntrancePreset(preset, {
    frame: explicitFrame ?? ctxFrame,
    fps: explicitFps ?? ctxConfig.fps,
    ...options,
  });
};
