import React from 'react';
import { BrandColors } from '../styles/colors';
import { CursorPointerSvg } from '../svg';

export interface CursorProps {
  /** X position in canvas pixels (points to the cursor tip) */
  x: number;
  /** Y position in canvas pixels (points to the cursor tip) */
  y: number;
  /** Cursor opacity (0 to 1) */
  opacity?: number;
  /** Cursor scale factor (default 1) */
  scale?: number;
  /** Cursor rotation angle in degrees */
  rotation?: number;
  /** Whether the cursor is visible */
  visible?: boolean;
  /** Whether the cursor is currently clicking (applies subtle click scale) */
  isClicking?: boolean;
  /** Primary fill color of the cursor arrow */
  color?: string;
  /** Optional custom styles */
  style?: React.CSSProperties;
}

/**
 * Reusable Cursor Component
 * High-definition vector cursor with crisp outline and subtle drop shadow.
 * The origin (0, 0) is perfectly anchored at the tip of the cursor arrow.
 */
export const Cursor: React.FC<CursorProps> = ({
  x,
  y,
  opacity = 1,
  scale = 1,
  rotation = 0,
  visible = true,
  isClicking = false,
  color = BrandColors.textPrimary,
  style,
}) => {
  if (!visible || opacity <= 0) {
    return null;
  }

  const effectiveScale = isClicking ? scale * 0.88 : scale;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        opacity,
        transform: `rotate(${rotation}deg) scale(${effectiveScale})`,
        transformOrigin: '0px 0px',
        pointerEvents: 'none',
        zIndex: 100,
        filter: BrandColors.shadowCursor,
        willChange: 'transform, opacity, left, top',
        ...style,
      }}
    >
      <CursorPointerSvg color={color} />
    </div>
  );
};
