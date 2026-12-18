import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import {
  FontWeights,
  LetterSpacing,
  Shadows,
  SpeechBubbleVariants,
} from '../design-system';
import {
  EntrancePresetName,
  ExitPresetName,
  applyEntrancePreset,
  applyExitPreset,
  floatLoop,
  formatTransform,
} from '../motion';

export interface SpeechBubbleProps {
  text: string;
  startFrame?: number;
  exitFrame?: number;
  exitDuration?: number;
  entrance?: EntrancePresetName;
  exit?: ExitPresetName;
  tailSide?: 'left' | 'right' | 'bottom-left' | 'bottom-right';
  variant?: keyof typeof SpeechBubbleVariants;
  fontSize?: number;
  maxWidth?: number;
  style?: React.CSSProperties;
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
  text,
  startFrame = 0,
  exitFrame,
  exitDuration = 12,
  entrance = 'bounceIn',
  exit = 'floatAway',
  tailSide = 'bottom-left',
  variant = 'white',
  fontSize = 28,
  maxWidth = 380,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const local = Math.max(0, frame - startFrame);
  const isBounce = entrance === 'bounceIn';
  const enterState = applyEntrancePreset(entrance, {
    frame,
    fps,
    startFrame,
    scale: isBounce ? 0.72 : 0.45,
    distance: isBounce ? 36 : 0,
    springConfig: isBounce
      ? { damping: 8.2, mass: 0.6, stiffness: 185 }
      : { damping: 11, mass: 0.5, stiffness: 190 },
  });

  const exitState =
    exitFrame !== undefined
      ? applyExitPreset(exit, {
          frame,
          startFrame: exitFrame,
          durationInFrames: exitDuration,
          distance: 16,
          scale: 0.86,
        })
      : { opacity: 1, translateX: 0, translateY: 0, scaleX: 1, scaleY: 1, rotateDeg: 0 };

  const bob = frame >= startFrame ? floatLoop(local, 3.5, 0.09) : 0;
  const palette = SpeechBubbleVariants[variant];

  const tailPositionStyle: React.CSSProperties =
    tailSide === 'bottom-left'
      ? { bottom: -12, left: 32 }
      : tailSide === 'bottom-right'
      ? { bottom: -12, right: 32 }
      : tailSide === 'left'
      ? { top: '50%', left: -12, marginTop: -10 }
      : { top: '50%', right: -12, marginTop: -10 };

  return (
    <div
      style={{
        position: 'relative',
        maxWidth,
        padding: '18px 26px',
        borderRadius: 26,
        backgroundColor: palette.bg,
        border: `3px solid ${palette.border}`,
        boxShadow: Shadows.bubble,
        opacity: enterState.opacity * exitState.opacity,
        transform: formatTransform({
          translateX: enterState.translateX + exitState.translateX,
          translateY: enterState.translateY + exitState.translateY + bob,
          scaleX: enterState.scaleX * exitState.scaleX,
          scaleY: enterState.scaleY * exitState.scaleY,
          rotateDeg: enterState.rotateDeg + exitState.rotateDeg,
        }),
        transformOrigin:
          tailSide === 'bottom-right' ? '85% 100%' : '15% 100%',
        userSelect: 'none',
        ...style,
      }}
    >
      <div
        style={{
          fontSize,
          fontWeight: FontWeights.medium,
          lineHeight: 1.25,
          color: palette.text,
          letterSpacing: LetterSpacing.snug,
        }}
      >
        {text}
      </div>

      {/* Speech Bubble Tail Pointer */}
      <div
        style={{
          position: 'absolute',
          width: 22,
          height: 22,
          backgroundColor: palette.bg,
          borderRight: `3px solid ${palette.border}`,
          borderBottom: `3px solid ${palette.border}`,
          transform: 'rotate(45deg)',
          ...tailPositionStyle,
        }}
      />
    </div>
  );
};
