import React from 'react';

export interface WavyUnderlineSvgProps {
  /** Normalized draw progress [0..1] */
  progress: number;
  color: string;
  width?: number | string;
  height?: number;
  strokeWidth?: number;
  opacity?: number;
  style?: React.CSSProperties;
}

/**
 * Reusable animated hand-drawn wavy underline vector.
 */
export const WavyUnderlineSvg: React.FC<WavyUnderlineSvgProps> = ({
  progress,
  color,
  width = '100%',
  height = 14,
  strokeWidth = 5,
  opacity = 1,
  style,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 400 14"
    preserveAspectRatio="none"
    fill="none"
    style={{
      display: 'block',
      overflow: 'visible',
      pointerEvents: 'none',
      opacity,
      ...style,
    }}
  >
    <path
      d="M3 9C48 3 118 12 198 6S330 9 397 4"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1 - progress}
    />
  </svg>
);
