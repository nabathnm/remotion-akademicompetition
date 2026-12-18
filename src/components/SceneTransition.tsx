import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import {
  CLAMP,
  EASE_IN,
  EASE_OUT,
  formatTransform,
  progressCurve,
} from '../motion';

export interface SceneTransitionProps {
  durationInFrames: number;
  enterMode?: 'none' | 'fade' | 'slide-up' | 'slide-right' | 'zoom';
  exitMode?: 'none' | 'fade' | 'slide-left' | 'slide-up' | 'zoom';
  enterDuration?: number;
  exitDuration?: number;
  children: React.ReactNode;
}

export const SceneTransition: React.FC<SceneTransitionProps> = ({
  durationInFrames,
  enterMode = 'slide-up',
  exitMode = 'slide-up',
  enterDuration = 14,
  exitDuration = 15,
  children,
}) => {
  const frame = useCurrentFrame();

  const enterP =
    enterMode === 'none'
      ? 1
      : progressCurve(frame, 0, enterDuration, EASE_OUT);

  const exitStart = durationInFrames - exitDuration;
  const exitP =
    exitMode === 'none' || exitDuration <= 0
      ? 0
      : progressCurve(frame, exitStart, exitDuration, EASE_IN);

  let translateX = 0;
  let translateY = 0;
  let scale = 1;

  if (enterMode === 'slide-up') translateY += (1 - enterP) * 44;
  if (enterMode === 'slide-right') translateX += (1 - enterP) * 140;
  if (enterMode === 'zoom') scale *= interpolate(enterP, [0, 1], [0.9, 1], CLAMP);

  if (exitMode === 'slide-up') translateY -= exitP * 48;
  if (exitMode === 'slide-left') translateX -= exitP * 180;
  if (exitMode === 'zoom') scale *= interpolate(exitP, [0, 1], [1, 1.12], CLAMP);

  const opacity = enterP * (1 - exitP);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity,
        transform: formatTransform({
          translateX,
          translateY,
          scaleX: scale,
          scaleY: scale,
        }),
        transformOrigin: '50% 50%',
      }}
    >
      {children}
    </div>
  );
};
