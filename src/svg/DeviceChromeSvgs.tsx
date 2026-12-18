import React from 'react';

export const SignalBarsSvg: React.FC<{ height: number }> = ({ height }) => (
  <svg width={height * 1.55} height={height} viewBox="0 0 19 12" fill="currentColor">
    <rect x="0" y="8" width="3" height="4" rx="0.9" />
    <rect x="5" y="5.5" width="3" height="6.5" rx="0.9" />
    <rect x="10" y="3" width="3" height="9" rx="0.9" />
    <rect x="15" y="0" width="3" height="12" rx="0.9" />
  </svg>
);

export const WifiSvg: React.FC<{ height: number }> = ({ height }) => (
  <svg width={height * 1.4} height={height} viewBox="0 0 17 12" fill="currentColor">
    <path d="M8.5 2.3c2.3 0 4.4.9 6 2.4.1.1.3.1.4 0l1-1c.1-.1.1-.3 0-.4C13.9 1.3 11.3.2 8.5.2S3.1 1.3 1.1 3.3c-.1.1-.1.3 0 .4l1 1c.1.1.3.1.4 0 1.6-1.5 3.7-2.4 6-2.4Z" />
    <path d="M8.5 6.2c1.3 0 2.5.5 3.4 1.3.1.1.3.1.4 0l1-1c.1-.1.1-.3 0-.4a7.1 7.1 0 0 0-9.6 0c-.1.1-.1.3 0 .4l1 1c.1.1.3.1.4 0 .9-.8 2.1-1.3 3.4-1.3Z" />
    <path d="M10.7 9.3c.1-.1.1-.3 0-.4a3.2 3.2 0 0 0-4.4 0c-.1.1-.1.3 0 .4l1.9 1.9c.1.1.3.1.4 0l2.1-1.9Z" />
  </svg>
);

export const BatterySvg: React.FC<{ height: number; level: number }> = ({
  height,
  level,
}) => {
  const clamped = Math.max(0, Math.min(100, level));
  return (
    <svg width={height * 2.3} height={height} viewBox="0 0 27 13" fill="none">
      <rect
        x="0.5"
        y="0.5"
        width="22"
        height="12"
        rx="3.6"
        stroke="currentColor"
        opacity="0.4"
      />
      <rect
        x="2"
        y="2"
        width={(19 * clamped) / 100}
        height="9"
        rx="2.2"
        fill="currentColor"
      />
      <path
        d="M24 4.4v4.2c.9-.3 1.6-1.2 1.6-2.1s-.7-1.8-1.6-2.1Z"
        fill="currentColor"
        opacity="0.45"
      />
    </svg>
  );
};

export const CursorPointerSvg: React.FC<{ color?: string }> = ({
  color = '#0F172A',
}) => (
  <svg
    width="28"
    height="34"
    viewBox="0 0 24 30"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M1.5 2.5V23.5L7.2 18.2L11.5 27.5L15.2 25.8L11 16.6H18.2L1.5 2.5Z"
      fill={color}
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  </svg>
);
