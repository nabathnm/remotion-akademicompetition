import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import {
  EntrancePresetName,
  ExitPresetName,
  applyEntrancePreset,
  applyExitPreset,
  floatLoop,
  formatTransform,
} from '../motion';

export interface FloatingStickerProps {
  children: React.ReactNode;
  startFrame?: number;
  exitFrame?: number;
  exitDuration?: number;
  entrance?: EntrancePresetName;
  exit?: ExitPresetName;
  floatAmp?: number;
  floatSpeed?: number;
  phase?: number;
  tiltDeg?: number;
  style?: React.CSSProperties;
}

/**
 * Reusable wrapper untuk elemen dekoratif mengambang (bintang, badge, ikon, tanda tanya, lampu ide).
 * Memanfaatkan `src/motion` untuk entrance, floating wave, dan optional exit.
 */
export const FloatingSticker: React.FC<FloatingStickerProps> = ({
  children,
  startFrame = 0,
  exitFrame,
  exitDuration = 12,
  entrance = 'springPop',
  exit = 'floatAway',
  floatAmp = 7,
  floatSpeed = 0.08,
  phase = 0,
  tiltDeg = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const local = Math.max(0, frame - startFrame);
  const enterState = applyEntrancePreset(entrance, {
    frame,
    fps,
    startFrame,
    scale: 0.2,
    distance: 0,
    springConfig: { damping: 10, mass: 0.5, stiffness: 180 },
  });

  const exitState =
    exitFrame !== undefined
      ? applyExitPreset(exit, {
          frame,
          startFrame: exitFrame,
          durationInFrames: exitDuration,
        })
      : { opacity: 1, translateX: 0, translateY: 0, scaleX: 1, scaleY: 1, rotateDeg: 0 };

  const isStarted = frame >= startFrame;
  const waveY = isStarted ? floatLoop(local, floatAmp, floatSpeed, phase) : 0;
  const waveRot = isStarted ? Math.sin(local * 0.06 + phase) * 4 : 0;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: enterState.opacity * exitState.opacity,
        transform: formatTransform({
          translateX: enterState.translateX + exitState.translateX,
          translateY: enterState.translateY + exitState.translateY + waveY,
          rotateDeg: tiltDeg + waveRot + enterState.rotateDeg + exitState.rotateDeg,
          scaleX: enterState.scaleX * exitState.scaleX,
          scaleY: enterState.scaleY * exitState.scaleY,
        }),
        userSelect: 'none',
        pointerEvents: 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
