import React from 'react';
import { interpolate } from 'remotion';
import { CLAMP } from '../motion';

export const CrosshairPlusSvg: React.FC<{
  size?: number;
  color: string;
}> = ({ size = 14, color }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
    <path
      d="M7 1V13M1 7H13"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export type DoodleArrowDirection =
  | 'right'
  | 'left'
  | 'down'
  | 'curved-down'
  | 'curved-right';

const ARROW_PATHS: Record<
  DoodleArrowDirection,
  { viewBox: string; shaft: string; head: string }
> = {
  right: {
    viewBox: '0 0 120 40',
    shaft: 'M6 22 Q58 10 106 20',
    head: 'M94 10 L110 20 L95 30',
  },
  left: {
    viewBox: '0 0 120 40',
    shaft: 'M114 22 Q62 10 14 20',
    head: 'M26 10 L10 20 L25 30',
  },
  down: {
    viewBox: '0 0 50 100',
    shaft: 'M25 6 Q32 48 25 88',
    head: 'M14 76 L25 92 L36 76',
  },
  'curved-down': {
    viewBox: '0 0 100 100',
    shaft: 'M14 12 C68 16 74 52 56 86',
    head: 'M43 74 L55 89 L68 78',
  },
  'curved-right': {
    viewBox: '0 0 140 70',
    shaft: 'M10 52 C45 12 95 12 126 42',
    head: 'M112 44 L128 44 L124 28',
  },
};

export interface DoodleArrowSvgProps {
  width: number;
  height: number;
  direction: DoodleArrowDirection;
  color: string;
  progress: number;
  visible: boolean;
  dashed?: boolean;
  strokeWidth?: number;
  style?: React.CSSProperties;
}

export const DoodleArrowSvg: React.FC<DoodleArrowSvgProps> = ({
  width,
  height,
  direction,
  color,
  progress,
  visible,
  dashed = false,
  strokeWidth = 4.5,
  style,
}) => {
  const headP = interpolate(progress, [0.65, 1], [0, 1], CLAMP);
  const spec = ARROW_PATHS[direction];

  return (
    <svg
      width={width}
      height={height}
      viewBox={spec.viewBox}
      fill="none"
      style={{
        overflow: 'visible',
        opacity: visible ? 1 : 0,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <path
        d={spec.shaft}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? '10 9' : '1'}
        pathLength={dashed ? undefined : 1}
        strokeDashoffset={dashed ? (1 - progress) * 160 : 1 - progress}
        opacity={dashed ? interpolate(progress, [0, 0.2], [0, 1], CLAMP) : 1}
      />
      <path
        d={spec.head}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - headP}
      />
    </svg>
  );
};
