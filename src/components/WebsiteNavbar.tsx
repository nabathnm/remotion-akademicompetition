import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from 'remotion';
import { BrandColors } from '../styles/colors';

export interface WebsiteNavbarProps {
  /** Frame at which the navbar entrance begins */
  startFrame?: number;
  /** Custom inline style overrides */
  style?: React.CSSProperties;
}

/**
 * WebsiteNavbar Component
 * Replicates the authentic Akademi Competition navigation bar from the official website.
 * Features:
 * - Official dual-tone brand logo lockup (AKADEMI #0553C6 / COMPETITION #FF9900)
 * - Navigation links with active "Beranda" orange pill indicator
 * - Auth action buttons: "Masuk" (outline) and "Daftar" (filled orange)
 * - Deterministic slide-down and fade-in entrance animation
 */
export const WebsiteNavbar: React.FC<WebsiteNavbarProps> = ({
  startFrame = 4,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring animation from above
  const entranceSpring = spring({
    frame: frame - startFrame,
    fps,
    config: {
      damping: 14,
      mass: 0.7,
      stiffness: 130,
    },
  });

  const translateY = interpolate(entranceSpring, [0, 1], [-25, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 12],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    }
  );

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 24px',
        backgroundColor: BrandColors.surface,
        borderBottom: `1px solid ${BrandColors.borderSubtle}`,
        transform: `translateY(${translateY}px)`,
        opacity,
        willChange: 'transform, opacity',
        userSelect: 'none',
        flexShrink: 0,
        ...style,
      }}
    >
      {/* Left: Official Brand Logo & Name */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        {/* Rocket Emblem */}
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke={BrandColors.primary}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </svg>

        <span
          style={{
            fontFamily:
              'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            fontWeight: 800,
            fontSize: 16,
            letterSpacing: '-0.02em',
          }}
        >
          <span style={{ color: BrandColors.primary }}>AKADEMI </span>
          <span style={{ color: BrandColors.orange }}>COMPETITION</span>
        </span>
      </div>

      {/* Center: Navigation Links */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          fontSize: 13,
          fontWeight: 600,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {/* Active "Beranda" Pill with Home Icon */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            backgroundColor: BrandColors.orange,
            color: BrandColors.white,
            padding: '5px 14px',
            borderRadius: 999,
          }}
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          <span>Beranda</span>
        </div>

        {/* Trophy (Kompetisi) */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            color: BrandColors.textSecondary,
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
            <path d="M4 22h16" />
            <path d="M10 14.66V17c0 .55-.45 1-1 1H8c-.55 0-1 .45-1 1v1h10v-1c0-.55-.45-1-1-1h-1c-.55 0-1-.45-1-1v-2.34" />
            <path d="M6 4h12v7a6 6 0 0 1-12 0V4Z" />
          </svg>
        </div>

        {/* Bag/Module (Bootcamp) */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            color: BrandColors.textSecondary,
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v1" />
            <path d="M18 8h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4" />
            <circle cx="8" cy="12" r="2" />
          </svg>
        </div>

        {/* Info (Tentang) */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 3,
            color: BrandColors.textSecondary,
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
          </svg>
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>

      {/* Right: Masuk & Daftar Buttons */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div
          style={{
            padding: '5px 16px',
            borderRadius: 999,
            backgroundColor: BrandColors.white,
            border: `1.5px solid ${BrandColors.orange}`,
            color: BrandColors.orange,
            fontSize: 12,
            fontWeight: 700,
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          Masuk
        </div>
        <div
          style={{
            padding: '5px 18px',
            borderRadius: 999,
            backgroundColor: BrandColors.orange,
            color: BrandColors.white,
            fontSize: 12,
            fontWeight: 700,
            fontFamily: 'system-ui, -apple-system, sans-serif',
            boxShadow: '0 2px 8px rgba(255, 153, 0, 0.25)',
          }}
        >
          Daftar
        </div>
      </div>
    </div>
  );
};
