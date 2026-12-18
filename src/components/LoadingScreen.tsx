import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from 'remotion';
import { AkademiLogo } from './AkademiLogo';
import { BrandColors } from '../styles/colors';

export interface LoadingScreenProps {
  /** Optional custom styling */
  style?: React.CSSProperties;
}

/**
 * Reusable LoadingScreen Component
 * Displays inside the browser viewport during Scene 03.
 * Features:
 * - Top edge animated horizontal progress bar (0% -> 100%)
 * - Centered Akademi Competition brand logo with scale overshoot entrance
 * - Refined progress track with dual-tone gradient fill
 * - Subtle geometric floating particles around the logo
 * - Seamless exit fade preparing for Scene 04 Homepage Showcase
 */
export const LoadingScreen: React.FC<LoadingScreenProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ---------------------------------------------------------------------------
  // 1. Top Edge Browser Loading Bar (0% to 100%)
  // ---------------------------------------------------------------------------
  // Eased progression that mimics real network loading: brisk start, steady mid, quick finish
  const loadingProgress = interpolate(frame, [4, 48], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  // Top bar fades in softly after handoff and fades out after completion
  const topBarOpacity =
    interpolate(frame, [4, 12], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) *
    interpolate(frame, [48, 54], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

  // ---------------------------------------------------------------------------
  // 2. Logo Entrance with Spring Overshoot (Frame 8–26, synced with viewport unfold)
  // ---------------------------------------------------------------------------
  const logoSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: {
      damping: 11,
      mass: 0.6,
      stiffness: 130,
    },
  });

  const logoScale = interpolate(logoSpring, [0, 1], [0.75, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const logoEntranceOpacity = interpolate(frame, [8, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // ---------------------------------------------------------------------------
  // 3. Exit Transition for Scene 04 Handoff (Frame 50–58)
  // ---------------------------------------------------------------------------
  const exitOpacity = interpolate(frame, [50, 58], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 1, 0.5, 1),
  });

  const contentOpacity = logoEntranceOpacity * exitOpacity;

  // ---------------------------------------------------------------------------
  // 4. Subtle Ambient Floating Particles (Frame deterministic)
  // ---------------------------------------------------------------------------
  const particle1Y = Math.sin(frame * 0.12) * 4;
  const particle2Y = Math.cos(frame * 0.1) * 3;
  const particlePulse = interpolate(
    Math.sin(frame * 0.15),
    [-1, 1],
    [0.7, 1.1]
  );

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: BrandColors.surface,
        overflow: 'hidden',
        userSelect: 'none',
        ...style,
      }}
    >
      {/* Top Edge Slim Loading Bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: `${loadingProgress}%`,
          height: 3.5,
          background: `linear-gradient(90deg, ${BrandColors.primary} 0%, ${BrandColors.primaryLight} 70%, ${BrandColors.orange} 100%)`,
          boxShadow: `0 0 8px ${BrandColors.orangeGlow}`,
          opacity: topBarOpacity,
          zIndex: 20,
        }}
      />

      {/* Blueprint Grid Lines on Loading Canvas */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, ${BrandColors.gridLine} 1px, transparent 1px),
            linear-gradient(to bottom, ${BrandColors.gridLine} 1px, transparent 1px)
          `,
          backgroundSize: '36px 36px',
          opacity: 0.8,
          pointerEvents: 'none',
        }}
      />

      {/* Soft Radial Center Brand Glow */}
      <div
        style={{
          position: 'absolute',
          width: 320,
          height: 320,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${BrandColors.primaryMuted} 0%, rgba(255, 255, 255, 0) 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Main Content Area: Centered Logo + Progress */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
          opacity: contentOpacity,
          transform: `scale(${logoScale})`,
          willChange: 'transform, opacity',
          zIndex: 10,
        }}
      >
        {/* Decorative Particle: Sparkle Star (Top-Left) */}
        <div
          style={{
            position: 'absolute',
            top: -12,
            left: -32,
            transform: `translateY(${particle1Y}px) scale(${particlePulse})`,
            color: BrandColors.orange,
            pointerEvents: 'none',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </div>

        {/* Decorative Particle: Sparkle Star (Bottom-Right) */}
        <div
          style={{
            position: 'absolute',
            bottom: 30,
            right: -36,
            transform: `translateY(${particle2Y}px) scale(${particlePulse})`,
            color: BrandColors.primary,
            opacity: 0.85,
            pointerEvents: 'none',
          }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </div>

        {/* Decorative Ambient Dot (Top-Right) */}
        <div
          style={{
            position: 'absolute',
            top: 4,
            right: -24,
            width: 6,
            height: 6,
            borderRadius: '50%',
            backgroundColor: BrandColors.orange,
            opacity: 0.6,
            pointerEvents: 'none',
          }}
        />

        {/* Decorative Ambient Dot (Bottom-Left) */}
        <div
          style={{
            position: 'absolute',
            bottom: 40,
            left: -24,
            width: 5,
            height: 5,
            borderRadius: '50%',
            backgroundColor: BrandColors.primary,
            opacity: 0.5,
            pointerEvents: 'none',
          }}
        />

        {/* Brand Logo with Overshoot Entrance */}
        <AkademiLogo variant="stacked" size={62} />

        {/* Pill Progress Track & Percentage Indicator */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            marginTop: 6,
          }}
        >
          {/* Progress Pill Bar */}
          <div
            style={{
              width: 220,
              height: 5,
              borderRadius: 999,
              backgroundColor: '#E8EFF9',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <div
              style={{
                width: `${loadingProgress}%`,
                height: '100%',
                background: `linear-gradient(90deg, ${BrandColors.primary} 0%, ${BrandColors.orange} 100%)`,
                borderRadius: 999,
              }}
            />
          </div>

          {/* Micro Status Text */}
          <span
            style={{
              fontFamily:
                'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              fontSize: 12,
              fontWeight: 600,
              color: BrandColors.textMuted,
              letterSpacing: '0.04em',
            }}
          >
            Memuat platform...
          </span>
        </div>
      </div>
    </div>
  );
};
