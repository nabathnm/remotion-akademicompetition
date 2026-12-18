import React from 'react';

export interface SparkleStarSvgProps {
  size?: number;
  color?: string;
  opacity?: number;
  style?: React.CSSProperties;
}

/**
 * Reusable 4-point sparkle star vector used across backgrounds & celebratory scenes.
 */
export const SparkleStarSvg: React.FC<SparkleStarSvgProps> = ({
  size = 24,
  color = '#FF9900',
  opacity = 1,
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ opacity, display: 'block', flexShrink: 0, ...style }}
  >
    <path
      d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z"
      fill={color}
    />
  </svg>
);
