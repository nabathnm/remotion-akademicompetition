import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BrandColors,
  FontWeights,
  LetterSpacing,
} from '../design-system';
import {
  CLAMP,
  EntrancePresetName,
  applyEntrancePreset,
  progressCurve,
  staggerStart,
} from '../motion';

export interface AnimatedHeadlineProps {
  lines: string[];
  startFrame?: number;
  stagger?: number;
  entrance?: EntrancePresetName;
  fontSize?: number;
  color?: string;
  highlightWord?: string;
  highlightColor?: string;
  align?: 'left' | 'center';
  style?: React.CSSProperties;
}

/**
 * AnimatedHeadline
 * Mendukung staggered reveal berbasis `src/motion` dan penekanan kata kunci.
 */
export const AnimatedHeadline: React.FC<AnimatedHeadlineProps> = ({
  lines,
  startFrame = 0,
  stagger = 8,
  entrance = 'springPop',
  fontSize = 64,
  color = BrandColors.textPrimary,
  highlightWord,
  highlightColor = BrandColors.orange,
  align = 'center',
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const renderLineContent = (line: string, lineStart: number) => {
    if (!highlightWord || !line.includes(highlightWord)) {
      return line;
    }
    const parts = line.split(highlightWord);
    const hlProgress = progressCurve(frame, lineStart + 10, 16);

    return (
      <>
        {parts[0]}
        <span style={{ position: 'relative', display: 'inline-block', zIndex: 1 }}>
          <span
            style={{
              position: 'absolute',
              left: -6,
              right: -6,
              bottom: 4,
              height: '38%',
              borderRadius: 10,
              backgroundColor: `${highlightColor}38`,
              transform: `scaleX(${hlProgress})`,
              transformOrigin: 'left center',
              zIndex: -1,
            }}
          />
          <span style={{ color: highlightColor }}>{highlightWord}</span>
        </span>
        {parts.slice(1).join(highlightWord)}
      </>
    );
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'center' ? 'center' : 'flex-start',
        textAlign: align,
        fontSize,
        fontWeight: FontWeights.black,
        lineHeight: 1.12,
        letterSpacing: LetterSpacing.tight,
        color,
        ...style,
      }}
    >
      {lines.map((line, idx) => {
        const lineStart = staggerStart(startFrame, idx, stagger);
        const state = applyEntrancePreset(entrance, {
          frame,
          fps,
          startFrame: lineStart,
          scale: 0.92,
          distance: 34,
          springConfig: { damping: 13, mass: 0.6, stiffness: 170 },
        });

        return (
          <div
            key={`${idx}-${line}`}
            style={{
              opacity: state.opacity,
              transform: state.transform,
              transformOrigin: align === 'center' ? '50% 50%' : '0% 50%',
            }}
          >
            {renderLineContent(line, lineStart)}
          </div>
        );
      })}
    </div>
  );
};

export interface TypewriterLineProps {
  text: string;
  startFrame: number;
  durationInFrames?: number;
  fontSize?: number;
  color?: string;
  showCursor?: boolean;
  style?: React.CSSProperties;
}

/**
 * Deterministic typewriter text reveal driven strictly by current frame.
 */
export const TypewriterLine: React.FC<TypewriterLineProps> = ({
  text,
  startFrame,
  durationInFrames = 36,
  fontSize = 36,
  color = BrandColors.primary,
  showCursor = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const local = Math.max(0, frame - startFrame);
  const p = interpolate(local, [0, durationInFrames], [0, 1], CLAMP);
  const charCount = Math.floor(p * text.length);
  const isTyping = frame >= startFrame && p < 1;
  const cursorVisible = showCursor && (isTyping || Math.floor(frame / 10) % 2 === 0);

  return (
    <span
      style={{
        fontSize,
        fontWeight: FontWeights.medium,
        color,
        fontVariantNumeric: 'tabular-nums',
        ...style,
      }}
    >
      {text.slice(0, charCount)}
      {cursorVisible && (
        <span
          style={{
            display: 'inline-block',
            width: 3,
            height: '0.9em',
            backgroundColor: BrandColors.orange,
            marginLeft: 4,
            verticalAlign: 'middle',
          }}
        />
      )}
    </span>
  );
};
