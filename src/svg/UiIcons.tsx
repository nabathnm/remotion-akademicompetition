import React from 'react';

export type VectorIconName =
  | 'palette'
  | 'shapes'
  | 'cursor'
  | 'layout'
  | 'sparkle'
  | 'route'
  | 'smile'
  | 'brush'
  | 'compass'
  | 'home'
  | 'search'
  | 'star'
  | 'user'
  | 'guide'
  | 'bootcamp';

const ICON_PATHS: Record<VectorIconName, string> = {
  palette:
    'M12 3a9 9 0 0 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A4.6 4.6 0 0 0 21 10.8C21 6.5 17 3 12 3zm-4.5 9a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm3-4a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm4 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm3 3.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z',
  shapes:
    'M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm13 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  cursor: 'M5 3l14 7-6 2-2 6L5 3zm9 11l5 5',
  layout:
    'M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5zm0 5h16M10 10v11',
  sparkle:
    'M12 3l1.8 4.8L18.5 9.5l-4.7 1.7L12 16l-1.8-4.8L5.5 9.5l4.7-1.7L12 3zM5 17l.8 2.2L8 20l-2.2.8L5 23l-.8-2.2L2 20l2.2-.8L5 17z',
  route:
    'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm12-10a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 17h4a3 3 0 0 0 3-3V9a2 2 0 0 1 2-2h-1',
  smile:
    'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 10h.01M15 10h.01M8.5 14.5a4 4 0 0 0 7 0',
  brush:
    'M18.37 2.63L14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3zM9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7',
  compass:
    'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm3.5-13.5l-2 5-5 2 2-5 5-2z',
  home:
    'M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm10 2l-4.35-4.35',
  star:
    'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  user:
    'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  guide:
    'M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z M9 7h6 M9 11h4',
  bootcamp:
    'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0 M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5',
};

export interface VectorIconProps {
  name: VectorIconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
  style?: React.CSSProperties;
}

export const VectorIcon: React.FC<VectorIconProps> = ({
  name,
  size = 20,
  color = 'currentColor',
  strokeWidth = 2.2,
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: 'block', flexShrink: 0, ...style }}
  >
    <path d={ICON_PATHS[name]} />
  </svg>
);

export const MagnifyingGlassSvg: React.FC<{
  size?: number;
  lensColor?: string;
  handleColor?: string;
}> = ({ size = 74, lensColor = '#0553C6', handleColor = '#FF9900' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <circle
      cx="27"
      cy="27"
      r="18"
      fill="rgba(5, 83, 198, 0.14)"
      stroke={lensColor}
      strokeWidth="5"
    />
    <path
      d="M40 40L56 56"
      stroke={handleColor}
      strokeWidth="7"
      strokeLinecap="round"
    />
  </svg>
);
