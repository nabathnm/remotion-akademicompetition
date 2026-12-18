import React from 'react';
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from 'remotion';
import { BrandColors } from '../styles/colors';

export interface HeroSectionProps {
  /** Custom inline style overrides */
  style?: React.CSSProperties;
}

/**
 * HeroSection Component
 * Replicates the authentic Akademi Competition hero section using actual website assets.
 * Animations:
 * - Line-by-line staggered headline entrance (opacity + translateY)
 * - Supporting description fade-in and slide-up
 * - CTA button ("Mulai Jadi Juara!") scale-up spring animation
 * - Hero illustration & bundle cards sliding in smoothly from the right
 * - Floating side 3D membership badges with ambient micro-motion
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ---------------------------------------------------------------------------
  // 1. Headline Staggered Animation per Line
  // ---------------------------------------------------------------------------
  // Line 1: "Jadi Juara Bukan" (starts frame 10)
  const line1Progress = interpolate(frame, [10, 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const line1TranslateY = interpolate(line1Progress, [0, 1], [24, 0]);
  const line1Opacity = line1Progress;

  // Line 2: "Lagi Sekedar Mimpi!" (starts frame 16)
  const line2Progress = interpolate(frame, [16, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const line2TranslateY = interpolate(line2Progress, [0, 1], [24, 0]);
  const line2Opacity = line2Progress;

  // ---------------------------------------------------------------------------
  // 2. Supporting Description (starts frame 24)
  // ---------------------------------------------------------------------------
  const descProgress = interpolate(frame, [24, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const descTranslateY = interpolate(descProgress, [0, 1], [18, 0]);
  const descOpacity = descProgress;

  // ---------------------------------------------------------------------------
  // 3. CTA Button Spring Scale-up (starts frame 32)
  // ---------------------------------------------------------------------------
  const ctaSpring = spring({
    frame: frame - 32,
    fps,
    config: {
      damping: 12,
      mass: 0.6,
      stiffness: 140,
    },
  });
  const ctaScale = interpolate(ctaSpring, [0, 1], [0.72, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ctaOpacity = interpolate(frame, [32, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ---------------------------------------------------------------------------
  // 4. Hero Illustration & Bundle Cards (Slides in from the right, frame 36)
  // ---------------------------------------------------------------------------
  const illustrationSpring = spring({
    frame: frame - 36,
    fps,
    config: {
      damping: 15,
      mass: 0.8,
      stiffness: 95,
    },
  });

  const illustrationTranslateX = interpolate(
    illustrationSpring,
    [0, 1],
    [130, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const illustrationOpacity = interpolate(frame, [36, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Continuous subtle float for cards once in position
  const cardsFloatY =
    frame >= 50 ? Math.sin((frame - 50) * 0.08) * 3 : 0;

  // ---------------------------------------------------------------------------
  // 5. Floating Side Badges (Top-Left & Top-Right)
  // ---------------------------------------------------------------------------
  const badgeRightSpring = spring({
    frame: frame - 28,
    fps,
    config: { damping: 14, mass: 0.7, stiffness: 100 },
  });
  const badgeRightTranslateX = interpolate(badgeRightSpring, [0, 1], [60, 0]);
  const badgeRightOpacity = interpolate(frame, [28, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badgeRightFloatY = Math.sin(frame * 0.09) * 4;

  const badgeLeftProgress = interpolate(frame, [24, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badgeLeftFloatY = Math.cos(frame * 0.08) * 3;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '16px 20px 0 20px',
        backgroundColor: BrandColors.surface,
        overflow: 'hidden',
        userSelect: 'none',
        ...style,
      }}
    >
      {/* Blueprint Grid Lines Background on Hero Viewport */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, ${BrandColors.gridLine} 1px, transparent 1px),
            linear-gradient(to bottom, ${BrandColors.gridLine} 1px, transparent 1px)
          `,
          backgroundSize: '36px 36px',
          opacity: 0.85,
          pointerEvents: 'none',
        }}
      />

      {/* Subtle Central Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          top: '15%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 500,
          height: 300,
          background: `radial-gradient(ellipse at 50% 50%, rgba(5, 83, 198, 0.04) 0%, rgba(255, 153, 0, 0.03) 40%, rgba(255, 255, 255, 0) 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* Floating 3D Badge (Top-Left) */}
      <div
        style={{
          position: 'absolute',
          top: 15,
          left: 10,
          width: 80,
          transform: `translateY(${badgeLeftFloatY}px)`,
          opacity: badgeLeftProgress,
          pointerEvents: 'none',
          zIndex: 5,
        }}
      >
        <Img
          src={staticFile('hero-badge-left.png')}
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
      </div>

      {/* Floating 3D Badge (Top-Right) */}
      <div
        style={{
          position: 'absolute',
          top: 10,
          right: 10,
          width: 90,
          transform: `translateX(${badgeRightTranslateX}px) translateY(${badgeRightFloatY}px)`,
          opacity: badgeRightOpacity,
          pointerEvents: 'none',
          zIndex: 5,
        }}
      >
        <Img
          src={staticFile('hero-badge-right.png')}
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
      </div>

      {/* Hero Content Column */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 12,
          zIndex: 10,
          maxWidth: 620,
        }}
      >
        {/* Line 1: "Jadi Juara Bukan" */}
        <h1
          style={{
            margin: 0,
            fontSize: 27,
            fontWeight: 800,
            color: BrandColors.textPrimary,
            letterSpacing: '-0.03em',
            fontFamily:
              'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            lineHeight: 1.25,
            transform: `translateY(${line1TranslateY}px)`,
            opacity: line1Opacity,
          }}
        >
          Jadi <span style={{ color: BrandColors.orange }}>Juara</span> Bukan
        </h1>

        {/* Line 2: "Lagi Sekedar Mimpi!" */}
        <h2
          style={{
            margin: 0,
            fontSize: 27,
            fontWeight: 800,
            color: BrandColors.textPrimary,
            letterSpacing: '-0.03em',
            fontFamily:
              'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            lineHeight: 1.25,
            transform: `translateY(${line2TranslateY}px)`,
            opacity: line2Opacity,
          }}
        >
          Lagi Sekedar{' '}
          <span style={{ color: BrandColors.primary }}>Mimpi!</span>
        </h2>

        {/* Supporting Description */}
        <p
          style={{
            margin: '2px 0 0 0',
            fontSize: 12.5,
            color: BrandColors.textSecondary,
            maxWidth: 480,
            lineHeight: 1.55,
            fontFamily: 'system-ui, -apple-system, sans-serif',
            transform: `translateY(${descTranslateY}px)`,
            opacity: descOpacity,
          }}
        >
          Platform bimbingan kompetisi terlengkap dengan mentor-mentor juara
          nasional & internasional. Waktunya kamu yang menang!
        </p>

        {/* CTA Button: "Mulai Jadi Juara!" */}
        <div
          style={{
            marginTop: 4,
            padding: '9px 28px',
            borderRadius: 999,
            backgroundColor: BrandColors.orange,
            color: BrandColors.white,
            fontSize: 13,
            fontWeight: 700,
            boxShadow: BrandColors.shadowButtonOrange,
            fontFamily: 'system-ui, -apple-system, sans-serif',
            transform: `scale(${ctaScale})`,
            opacity: ctaOpacity,
            willChange: 'transform, opacity',
          }}
        >
          Mulai Jadi Juara!
        </div>
      </div>

      {/* Hero Illustration: Bundle Cards Row (Slides in from the right) */}
      <div
        style={{
          position: 'relative',
          width: 580,
          marginTop: 10,
          transform: `translateX(${illustrationTranslateX}px) translateY(${cardsFloatY}px)`,
          opacity: illustrationOpacity,
          willChange: 'transform, opacity',
          zIndex: 8,
        }}
      >
        <Img
          src={staticFile('hero-bundle-cards.png')}
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            filter: 'drop-shadow(0 10px 25px rgba(5, 83, 198, 0.08))',
          }}
        />
      </div>

      {/* Bottom Golden Curved Swoosh Accent Line */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 18,
          borderTop: `2px solid ${BrandColors.orange}`,
          borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
          opacity: 0.85,
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
