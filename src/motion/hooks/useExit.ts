import { useCurrentFrame, useVideoConfig } from 'remotion';
import { applyExitPreset } from '../presets/exit';
import type {
  ExitOptions,
  ExitPresetName,
  MotionTransformResult,
} from '../types';

export interface UseExitConfig extends Omit<ExitOptions, 'frame' | 'fps'> {
  preset?: ExitPresetName;
  frame?: number;
  fps?: number;
}

export const useExit = ({
  preset = 'floatAway',
  frame: explicitFrame,
  fps: explicitFps,
  ...options
}: UseExitConfig): MotionTransformResult => {
  const ctxFrame = useCurrentFrame();
  const ctxConfig = useVideoConfig();

  return applyExitPreset(preset, {
    frame: explicitFrame ?? ctxFrame,
    fps: explicitFps ?? ctxConfig.fps,
    ...options,
  });
};
