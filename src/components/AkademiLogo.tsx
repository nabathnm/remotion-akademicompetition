import React from 'react';
import { BrandColors } from '../styles/colors';

export interface AkademiLogoProps {
  /** Layout orientation: stacked (vertical) or horizontal */
  variant?: 'stacked' | 'horizontal' | 'icon-only';
  /** Size multiplier for emblem icon (in pixels) */
  size?: number;
  /** Primary brand blue color */
  primaryColor?: string;
  /** Secondary brand orange color */
  orangeColor?: string;
  /** Optional custom styling */
  style?: React.CSSProperties;
}

/**
 * Reusable Akademi Competition Official Brand Logo Component
 * High-definition vector emblem featuring the Akademi Rocket & Star with dual-tone brand typography.
 */
export const AkademiLogo: React.FC<AkademiLogoProps> = ({
  variant = 'stacked',
  size = 56,
  primaryColor = BrandColors.primary,
  orangeColor = BrandColors.orange,
  style,
}) => {
  const iconSize = size;
  const gradientId = `akademi-logo-grad-${Math.round(iconSize)}`;

  // High-precision vector emblem: Rocket launching through victory orbit ring
  const emblem = (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={primaryColor} />
          <stop offset="100%" stopColor={BrandColors.primaryLight} />
        </linearGradient>
        <linearGradient
          id={`${gradientId}-orange`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor={orangeColor} />
          <stop offset="100%" stopColor={BrandColors.orangeLight} />
        </linearGradient>
      </defs>

      {/* Orbit Ring Backdrop */}
      <circle
        cx="32"
        cy="32"
        r="28"
        stroke={primaryColor}
        strokeWidth="3.5"
        strokeDasharray="6 3"
        opacity="0.25"
      />

      {/* Outer Glow Halo */}
      <circle
        cx="32"
        cy="32"
        r="25"
        fill="none"
        stroke={BrandColors.borderSubtle}
        strokeWidth="1.5"
      />

      {/* Rocket Main Fuselage */}
      <path
        d="M32 10C24 16 21 27 21 37L32 44L43 37C43 27 40 16 32 10Z"
        fill={`url(#${gradientId})`}
      />

      {/* Rocket Nosecone Highlight */}
      <path
        d="M32 10C28 14.5 26 20 26 26L32 29L38 26C38 20 36 14.5 32 10Z"
        fill="#FFFFFF"
        opacity="0.2"
      />

      {/* Porthole Window */}
      <circle cx="32" cy="27" r="5" fill="#FFFFFF" />
      <circle cx="32" cy="27" r="3" fill={primaryColor} />

      {/* Rocket Fins */}
      <path d="M21 34L14 38L18 45L23 41L21 34Z" fill={`url(#${gradientId})`} />
      <path d="M43 34L50 38L46 45L41 41L43 34Z" fill={`url(#${gradientId})`} />

      {/* Orange Rocket Booster Flame */}
      <path
        d="M27 44L32 54L37 44C35 46 29 46 27 44Z"
        fill={`url(#${gradientId}-orange})`}
      />
      <path
        d="M29 44L32 50L35 44C34 45 30 45 29 44Z"
        fill="#FFE8B2"
      />

      {/* Victory Sparkle Stars */}
      <polygon
        points="48,16 50,20 54,22 50,24 48,28 46,24 42,22 46,20"
        fill={orangeColor}
      />
      <circle cx="16" cy="22" r="2.5" fill={orangeColor} />
    </svg>
  );

  if (variant === 'icon-only') {
    return <div style={{ display: 'inline-flex', ...style }}>{emblem}</div>;
  }

  if (variant === 'horizontal') {
    return (
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          ...style,
        }}
      >
        {emblem}
        <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
          <span
            style={{
              fontFamily:
                'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              fontWeight: 900,
              fontSize: Math.round(iconSize * 0.42),
              letterSpacing: '-0.02em',
              color: primaryColor,
              lineHeight: 1.05,
            }}
          >
            AKADEMI
          </span>
          <span
            style={{
              fontFamily:
                'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              fontWeight: 800,
              fontSize: Math.round(iconSize * 0.28),
              letterSpacing: '0.08em',
              color: orangeColor,
              lineHeight: 1.15,
              marginTop: 2,
            }}
          >
            COMPETITION
          </span>
        </div>
      </div>
    );
  }

  // Stacked Lockup (Default)
  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 10,
        ...style,
      }}
    >
      {emblem}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <span
          style={{
            fontFamily:
              'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            fontWeight: 900,
            fontSize: Math.round(iconSize * 0.46),
            letterSpacing: '-0.02em',
            color: primaryColor,
            lineHeight: 1.1,
          }}
        >
          AKADEMI
        </span>
        <span
          style={{
            fontFamily:
              'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            fontWeight: 800,
            fontSize: Math.round(iconSize * 0.32),
            letterSpacing: '0.12em',
            color: orangeColor,
            lineHeight: 1.1,
            marginTop: 3,
          }}
        >
          COMPETITION
        </span>
      </div>
    </div>
  );
};
