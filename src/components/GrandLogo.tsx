import React from 'react';
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export interface GrandLogoProps {
  /** Distance from top edge in pixels (default: 56) */
  top?: number;
  /** Distance from right edge in pixels (default: 56) */
  right?: number;
  /** Display width in pixels (default: 110) */
  width?: number;
  /** Frame at which the entrance animation starts (default: 0) */
  startFrame?: number;
  /** Optional custom styling overrides */
  style?: React.CSSProperties;
}

const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

/**
 * GrandLogo Component
 * Renders the official brand logo (grand-logo.png) in the top-right corner.
 * Includes a smooth spring entrance with soft fade-in and subtle slide-down.
 */
export const GrandLogo: React.FC<GrandLogoProps> = ({
  top = 56,
  right = 56,
  width = 300,
  startFrame = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 140 },
  });

  const opacity = interpolate(frame, [startFrame, startFrame + 10], [0, 1], clamp);
  const translateY = interpolate(entrance, [0, 1], [-18, 0], clamp);
  const scale = interpolate(entrance, [0, 1], [0.88, 1], clamp);

  return (
    <div
      style={{
        position: 'absolute',
        top,
        right,
        zIndex: 100,
        pointerEvents: 'none',
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformOrigin: 'top right',
        userSelect: 'none',
        ...style,
      }}
    >
      <Img
        src={staticFile('grand-logo.png')}
        alt="Grand Logo"
        style={{
          width,
          height: 'auto',
          objectFit: 'contain',
          display: 'block',
          filter: 'drop-shadow(0 4px 16px rgba(0, 0, 0, 0.08))',
        }}
      />
    </div>
  );
};
