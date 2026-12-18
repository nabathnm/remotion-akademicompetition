import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import {
  FontWeights,
  Shadows,
  StickyNoteVariants,
} from '../design-system';
import {
  EntrancePresetName,
  applyEntrancePreset,
  floatLoop,
  formatTransform,
} from '../motion';

export interface StickyNoteProps {
  title?: string;
  body: string;
  color?: keyof typeof StickyNoteVariants;
  startFrame?: number;
  entrance?: EntrancePresetName;
  tiltDeg?: number;
  width?: number;
  style?: React.CSSProperties;
}

export const StickyNote: React.FC<StickyNoteProps> = ({
  title,
  body,
  color = 'yellow',
  startFrame = 0,
  entrance = 'springPop',
  tiltDeg = -3,
  width = 250,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const local = Math.max(0, frame - startFrame);
  const enterState = applyEntrancePreset(entrance, {
    frame,
    fps,
    startFrame,
    scale: 0.7,
    distance: -24,
    springConfig: { damping: 12, mass: 0.6, stiffness: 160 },
  });

  const waveY = frame >= startFrame ? floatLoop(local, 4, 0.06, tiltDeg) : 0;
  const theme = StickyNoteVariants[color];

  return (
    <div
      style={{
        position: 'relative',
        width,
        padding: '22px 20px 18px',
        borderRadius: '4px 18px 16px 18px',
        backgroundColor: theme.bg,
        border: `2px solid ${theme.border}`,
        boxShadow: Shadows.stickyNote,
        opacity: enterState.opacity,
        transform: formatTransform({
          translateX: enterState.translateX,
          translateY: enterState.translateY + waveY,
          rotateDeg: tiltDeg + enterState.rotateDeg,
          scaleX: enterState.scaleX,
          scaleY: enterState.scaleY,
        }),
        transformOrigin: '50% 20%',
        userSelect: 'none',
        ...style,
      }}
    >
      {/* Cute push-pin dot */}
      <div
        style={{
          position: 'absolute',
          top: -8,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 16,
          height: 16,
          borderRadius: '50%',
          backgroundColor: theme.pin,
          border: '2.5px solid #FFFFFF',
          boxShadow: '0 3px 6px rgba(0,0,0,0.2)',
        }}
      />

      {title && (
        <div
          style={{
            fontSize: 17,
            fontWeight: FontWeights.black,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: theme.pin,
            marginBottom: 4,
          }}
        >
          {title}
        </div>
      )}
      <div
        style={{
          fontSize: 23,
          fontWeight: FontWeights.bold,
          lineHeight: 1.25,
          color: theme.text,
        }}
      >
        {body}
      </div>
    </div>
  );
};
