import React from 'react';
import { BrandColors } from '../styles/colors';
import { CrosshairPlusSvg, SparkleStarSvg } from '../svg';

// Deterministic seed data for ambient particles (wrapping across 1080 × 1920 viewport)
const PARTICLES = [
  { id: 1, x: 120, y: 280, size: 6, speed: 0.6, type: 'orb', color: BrandColors.primary },
  { id: 2, x: 920, y: 340, size: 14, speed: 0.8, type: 'star', color: BrandColors.orange },
  { id: 3, x: 220, y: 520, size: 10, speed: 0.5, type: 'star', color: BrandColors.primaryLight },
  { id: 4, x: 860, y: 580, size: 5, speed: 0.7, type: 'orb', color: BrandColors.orangeLight },
  { id: 5, x: 80, y: 880, size: 12, speed: 0.9, type: 'star', color: BrandColors.primary },
  { id: 6, x: 980, y: 920, size: 7, speed: 0.6, type: 'orb', color: BrandColors.orange },
  { id: 7, x: 160, y: 1180, size: 5, speed: 0.5, type: 'orb', color: BrandColors.primaryLight },
  { id: 8, x: 890, y: 1240, size: 12, speed: 0.8, type: 'star', color: BrandColors.orangeLight },
  { id: 9, x: 310, y: 380, size: 4, speed: 0.4, type: 'orb', color: BrandColors.primary },
  { id: 10, x: 740, y: 440, size: 6, speed: 0.7, type: 'orb', color: BrandColors.orange },
  { id: 11, x: 140, y: 1480, size: 11, speed: 0.6, type: 'star', color: BrandColors.primary },
  { id: 12, x: 940, y: 1540, size: 6, speed: 0.7, type: 'orb', color: BrandColors.orange },
  { id: 13, x: 540, y: 240, size: 8, speed: 0.5, type: 'star', color: BrandColors.orangeLight },
  { id: 14, x: 420, y: 1050, size: 5, speed: 0.6, type: 'orb', color: BrandColors.primaryLight },
  { id: 15, x: 680, y: 1120, size: 9, speed: 0.7, type: 'star', color: BrandColors.primary },
  { id: 16, x: 260, y: 1350, size: 5, speed: 0.5, type: 'orb', color: BrandColors.orange },
  // Additional filler particles for rich negative space
  { id: 17, x: 60, y: 640, size: 8, speed: 0.65, type: 'star', color: BrandColors.orange },
  { id: 18, x: 1020, y: 700, size: 7, speed: 0.55, type: 'star', color: BrandColors.primary },
  { id: 19, x: 180, y: 1660, size: 9, speed: 0.75, type: 'star', color: BrandColors.orangeLight },
  { id: 20, x: 880, y: 1720, size: 6, speed: 0.45, type: 'orb', color: BrandColors.primaryLight },
  { id: 21, x: 500, y: 1400, size: 5, speed: 0.5, type: 'orb', color: BrandColors.orange },
  { id: 22, x: 520, y: 720, size: 7, speed: 0.6, type: 'star', color: BrandColors.primaryLight },
];

/**
 * Modern Tech Crosshair Marker (+)
 */
const TechCrosshair: React.FC<{
  x: number;
  y: number;
  label?: string;
  color?: string;
  opacity?: number;
}> = ({ x, y, label, color = BrandColors.primary, opacity = 0.28 }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: 'translate(-50%, -50%)',
      pointerEvents: 'none',
      opacity,
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      userSelect: 'none',
    }}
  >
    <CrosshairPlusSvg size={14} color={color} />
    {label && (
      <span
        style={{
          fontSize: 10,
          fontWeight: 700,
          fontFamily: 'monospace',
          letterSpacing: '0.08em',
          color,
        }}
      >
        {label}
      </span>
    )}
  </div>
);

export interface CompetitionUniverseBackgroundProps {
  frame: number;
}

/**
 * Cinematic "Competition Universe" Background
 * Provides rich atmospheric mesh glows, blueprint technical grid,
 * subtle tech registration marks, and looping ambient particles
 * so the canvas feels full, sophisticated, and alive.
 */
export const CompetitionUniverseBackground: React.FC<
  CompetitionUniverseBackgroundProps
> = ({ frame }) => {
  // Ambient breathing opacity and subtle slow drift
  const ambientPulse = 0.88 + Math.sin(frame * 0.04) * 0.12;
  const driftOrangeX = Math.sin(frame * 0.03) * 15;
  const driftBlueY = Math.cos(frame * 0.025) * 20;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* 1. Multi-Stop Studio Mesh Glows (Warm Orange & Royal Blue Ambiance) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: ambientPulse,
          background: `
            radial-gradient(
              circle 680px at ${15 + driftOrangeX * 0.2}% 12%,
              rgba(255, 153, 0, 0.10) 0%,
              rgba(255, 153, 0, 0.03) 45%,
              transparent 70%
            ),
            radial-gradient(
              circle 740px at 85% ${28 + driftBlueY * 0.2}%,
              rgba(5, 83, 198, 0.12) 0%,
              rgba(5, 83, 198, 0.03) 50%,
              transparent 75%
            ),
            radial-gradient(
              circle 800px at 12% 82%,
              rgba(5, 83, 198, 0.10) 0%,
              rgba(5, 83, 198, 0.02) 48%,
              transparent 70%
            ),
            radial-gradient(
              circle 720px at ${88 + driftOrangeX * 0.15}% 86%,
              rgba(255, 153, 0, 0.11) 0%,
              rgba(255, 153, 0, 0.03) 45%,
              transparent 70%
            )
          `,
        }}
      />

      {/* 2. Brand Blueprint Grid with Accent Lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, ${BrandColors.gridLine} 1px, transparent 1px),
            linear-gradient(to bottom, ${BrandColors.gridLine} 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* 3. Outer Edge Blueprint Registration Tick Marks */}
      <div
        style={{
          position: 'absolute',
          left: 28,
          top: 200,
          bottom: 200,
          width: 2,
          backgroundImage: `repeating-linear-gradient(to bottom, ${BrandColors.primaryMuted} 0px, ${BrandColors.primaryMuted} 8px, transparent 8px, transparent 48px)`,
          opacity: 0.6,
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: 28,
          top: 200,
          bottom: 200,
          width: 2,
          backgroundImage: `repeating-linear-gradient(to bottom, ${BrandColors.orangeMuted} 0px, ${BrandColors.orangeMuted} 8px, transparent 8px, transparent 48px)`,
          opacity: 0.6,
        }}
      />

      {/* 4. Tech Crosshairs at Negative-Space Grid Intersections */}
      <TechCrosshair x={80} y={180} label="SYS.01" color={BrandColors.primary} opacity={0.3} />
      <TechCrosshair x={1000} y={180} label="REC" color={BrandColors.orange} opacity={0.3} />
      <TechCrosshair x={80} y={1740} label="1080×1920" color={BrandColors.primary} opacity={0.25} />
      <TechCrosshair x={1000} y={1740} label="AKADEMI" color={BrandColors.orange} opacity={0.3} />

      {/* 5. Subtle Curved Motion Arc Trails */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        fill="none"
        style={{ position: 'absolute', inset: 0, opacity: 0.45 }}
      >
        <path
          d="M 60 480 C 180 380, 320 420, 460 360"
          stroke="url(#blueArc)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <path
          d="M 640 400 C 780 440, 920 380, 1020 450"
          stroke="url(#orangeArc)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <path
          d="M 80 820 C 140 920, 220 980, 320 1020"
          stroke="url(#blueArc)"
          strokeWidth="1.2"
          strokeDasharray="3 5"
        />
        <path
          d="M 760 1000 C 860 960, 940 900, 1000 780"
          stroke="url(#orangeArc)"
          strokeWidth="1.2"
          strokeDasharray="3 5"
        />
        <defs>
          <linearGradient id="blueArc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={BrandColors.primary} stopOpacity="0.45" />
            <stop offset="100%" stopColor={BrandColors.primary} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="orangeArc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={BrandColors.orange} stopOpacity="0.5" />
            <stop offset="100%" stopColor={BrandColors.orange} stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* 6. Deterministic Floating Sparkle Stars & Glowing Orbs (Looping Seamlessly) */}
      {PARTICLES.map((p) => {
        const floatY = Math.sin(frame * 0.05 * p.speed + p.id) * 8;
        const floatX = Math.cos(frame * 0.04 * p.speed + p.id) * 5;
        const pulse = 0.5 + Math.sin(frame * 0.08 + p.id * 1.2) * 0.35;

        // Upward drift with modulo wrapping across 1920 viewport so particles never run out
        const rawY = p.y + floatY - frame * (p.speed * 0.35);
        const currentY = ((rawY % 1920) + 1920) % 1920;

        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: p.x + floatX,
              top: currentY,
              transform: 'translate(-50%, -50%)',
            }}
          >
            {p.type === 'star' ? (
              <SparkleStarSvg size={p.size} color={p.color} opacity={pulse} />
            ) : (
              <div
                style={{
                  width: p.size,
                  height: p.size,
                  borderRadius: '50%',
                  backgroundColor: p.color,
                  opacity: pulse * 0.7,
                  boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
