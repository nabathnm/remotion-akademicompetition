import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { BrandColors } from '../styles/colors';

export interface TypingTextProps {
  /** Complete text to be typed out */
  text: string;
  /** Frame at which typing begins */
  startFrame?: number;
  /** Duration in frames for typing the complete string */
  durationInFrames?: number;
  /** Whether to show blinking cursor/caret */
  showCaret?: boolean;
  /** Blinking cycle duration in frames (default 8 frames on, 8 frames off) */
  caretBlinkRate?: number;
  /** Whether the caret should continue blinking after typing is complete */
  caretBlinkAfterComplete?: boolean;
  /** Color of the blinking caret bar */
  caretColor?: string;
  /** Optional prefix text or component (e.g. "https://") */
  prefix?: React.ReactNode;
  /** Optional container style */
  style?: React.CSSProperties;
  /** Optional style for the typed text */
  textStyle?: React.CSSProperties;
}

/**
 * Reusable TypingText Component
 * Deterministic frame-based character-by-character typewriter effect
 * with an inline dynamic text insertion caret that naturally tracks text width.
 */
export const TypingText: React.FC<TypingTextProps> = ({
  text,
  startFrame = 0,
  durationInFrames = 30,
  showCaret = true,
  caretBlinkRate = 8,
  caretBlinkAfterComplete = true,
  caretColor = BrandColors.primary,
  prefix,
  style,
  textStyle,
}) => {
  const frame = useCurrentFrame();

  // Calculate deterministic number of characters to reveal based on frame
  const elapsed = Math.max(0, frame - startFrame);
  const characterProgress = interpolate(
    elapsed,
    [0, durationInFrames],
    [0, text.length],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const charCount = Math.floor(characterProgress);
  const visibleText = text.slice(0, charCount);
  const isComplete = charCount >= text.length;

  // Blinking caret logic (deterministic frame modulo)
  const isBlinkCycleOn = Math.floor(frame / caretBlinkRate) % 2 === 0;
  const isCaretVisible =
    showCaret &&
    (isComplete
      ? caretBlinkAfterComplete
        ? isBlinkCycleOn
        : false
      : isBlinkCycleOn);

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {prefix}
      <span style={textStyle}>{visibleText}</span>

      {/* Dynamic Text Insertion Caret: follows actual rendered text width */}
      {showCaret && (
        <span
          style={{
            display: 'inline-block',
            width: 2.2,
            height: '1.25em',
            marginLeft: 2,
            backgroundColor: isCaretVisible ? caretColor : 'transparent',
            verticalAlign: 'middle',
            borderRadius: 1,
            boxShadow: isCaretVisible
              ? `0 0 4px ${BrandColors.primaryGlow}`
              : 'none',
          }}
        />
      )}
    </span>
  );
};
