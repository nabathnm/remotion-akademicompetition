import React from 'react';
import { useCurrentFrame } from 'remotion';
import { BrandColors } from '../styles/colors';
import { SparkleStarSvg } from '../svg';

const COLLAGE_DECORS = [
  { x: 96, y: 260, kind: 'star', size: 22, color: '#FBBF24', speed: 0.04 },
  { x: 950, y: 340, kind: 'circle', size: 18, color: '#93C5FD', speed: 0.05 },
  { x: 140, y: 780, kind: 'ring', size: 26, color: '#FDBA74', speed: 0.035 },
  { x: 930, y: 980, kind: 'star', size: 20, color: '#60A5FA', speed: 0.045 },
  { x: 110, y: 1460, kind: 'circle', size: 16, color: '#FCA5A5', speed: 0.05 },
  { x: 960, y: 1580, kind: 'ring', size: 24, color: '#FCD34D', speed: 0.04 },
] as const;

export interface CreamCollageBackgroundProps {
  /** Global frame offset agar parallax dan float dekoratif mulus antar scene */
  globalFrame?: number;
  variant?: 'cream' | 'workspace-dots';
}

/**
 * Cream / Off-White Pastel Collage Background
 * Memberikan nuansa playful editorial notebook yang hangat dan konsisten di resolusi 1080×1920.
 */
export const CreamCollageBackground: React.FC<CreamCollageBackgroundProps> = ({
  globalFrame,
  variant = 'cream',
}) => {
  const localFrame = useCurrentFrame();
  const f = globalFrame ?? localFrame;

  const blob1Y = Math.sin(f * 0.025) * 18;
  const blob2Y = Math.cos(f * 0.022) * 20;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#FFFBF2',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* Subtle Pastel Gradient Blobs (pure multi-stop radial gradients for fast deterministic rendering) */}
      <div
        style={{
          position: 'absolute',
          top: -150 + blob1Y,
          left: -170,
          width: 700,
          height: 700,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(255, 214, 153, 0.34) 0%, rgba(255, 214, 153, 0.14) 38%, transparent 72%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -170 + blob2Y,
          right: -150,
          width: 760,
          height: 760,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(147, 197, 253, 0.28) 0%, rgba(147, 197, 253, 0.11) 40%, transparent 72%)',
        }}
      />

      {/* Pattern Overlay: Subtle Paper Grid or Figma Dot-Board */}
      {variant === 'workspace-dots' ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'radial-gradient(rgba(5, 83, 198, 0.16) 2px, transparent 2px)',
            backgroundSize: '36px 36px',
            opacity: 0.65,
          }}
        />
      ) : (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(to right, ${BrandColors.gridLineAccent} 1px, transparent 1px), linear-gradient(to bottom, ${BrandColors.gridLineAccent} 1px, transparent 1px)`,
            backgroundSize: '56px 56px',
          }}
        />
      )}

      {/* Subtle Floating Pastel Stars, Circles & Rings */}
      {COLLAGE_DECORS.map((d, idx) => {
        const dy = Math.sin(f * d.speed + idx * 1.4) * 10;
        const rot = Math.sin(f * 0.03 + idx) * 15;

        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: d.x,
              top: d.y + dy,
              transform: `translate(-50%, -50%) rotate(${rot}deg)`,
              opacity: 0.55,
            }}
          >
            {d.kind === 'star' && (
              <SparkleStarSvg size={d.size} color={d.color} />
            )}
            {d.kind === 'circle' && (
              <div
                style={{
                  width: d.size,
                  height: d.size,
                  borderRadius: '50%',
                  backgroundColor: d.color,
                }}
              />
            )}
            {d.kind === 'ring' && (
              <div
                style={{
                  width: d.size,
                  height: d.size,
                  borderRadius: '50%',
                  border: `3.5px solid ${d.color}`,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
