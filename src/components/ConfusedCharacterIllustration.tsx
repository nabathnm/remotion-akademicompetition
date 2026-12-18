import React from 'react';
import { Img, interpolate, spring, staticFile } from 'remotion';
import { BrandColors } from '../styles/colors';

export interface ConfusedCharacterIllustrationProps {
  frame: number;
  fps: number;
  startFrame?: number;
  showDilemmaCards?: boolean;
  disableDefaultSlide?: boolean;
  style?: React.CSSProperties;
}

const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

/**
 * Confused Character / Cat Visual Component
 * Displays the iconic confused cat (public/kucing-bingung.jpg)
 * with animated head tilt, breathing bob, 3D orbiting question marks,
 * and dilemma thought badges.
 */
export const ConfusedCharacterIllustration: React.FC<
  ConfusedCharacterIllustrationProps
> = ({
  frame,
  fps,
  startFrame = 5,
  showDilemmaCards = false,
  disableDefaultSlide = false,
  style,
}) => {
  const localFrame = Math.max(0, frame - startFrame);

  // Entrance spring for the character/card
  const entranceSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, mass: 0.6, stiffness: 120 },
  });

  const charScale = interpolate(
    entranceSpring,
    [0, 1],
    [disableDefaultSlide ? 0.92 : 0.75, 1],
    clamp,
  );
  const charTranslateY = disableDefaultSlide
    ? 0
    : interpolate(entranceSpring, [0, 1], [60, 0], clamp);
  const charOpacity = interpolate(localFrame, [0, disableDefaultSlide ? 4 : 8], [0, 1], clamp);

  // Gentle breathing and curious head tilt bob
  const breathY = Math.sin(localFrame * 0.08) * 4;
  const headTilt = Math.sin(localFrame * 0.06) * 3.2; // comical puzzled head tilt

  // Floating Question Marks with individual spring entrances and floating waves
  const q1Spring = spring({
    frame: Math.max(0, localFrame - 12),
    fps,
    config: { damping: 10, mass: 0.5, stiffness: 160 },
  });
  const q1Y = interpolate(q1Spring, [0, 1], [30, 0], clamp) + Math.sin(localFrame * 0.1) * 7;
  const q1Scale = interpolate(q1Spring, [0, 1], [0, 1], clamp);
  const q1Rot = Math.sin(localFrame * 0.08) * 8 - 12;

  const q2Spring = spring({
    frame: Math.max(0, localFrame - 18),
    fps,
    config: { damping: 10, mass: 0.5, stiffness: 150 },
  });
  const q2Y = interpolate(q2Spring, [0, 1], [35, 0], clamp) + Math.cos(localFrame * 0.09) * 6;
  const q2Scale = interpolate(q2Spring, [0, 1], [0, 1], clamp);
  const q2Rot = Math.cos(localFrame * 0.07) * 7 + 14;

  const q3Spring = spring({
    frame: Math.max(0, localFrame - 25),
    fps,
    config: { damping: 11, mass: 0.5, stiffness: 140 },
  });
  const q3Y = interpolate(q3Spring, [0, 1], [25, 0], clamp) + Math.sin(localFrame * 0.12) * 5;
  const q3Scale = interpolate(q3Spring, [0, 1], [0, 1], clamp);

  return (
    <div
      style={{
        position: 'relative',
        width: 440,
        height: 480,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: charOpacity,
        transform: `translateY(${charTranslateY + breathY}px) scale(${charScale})`,
        transformOrigin: '50% 80%',
        userSelect: 'none',
        pointerEvents: 'none',
        ...style,
      }}
    >
      {/* Background Soft Glow Aura behind the Cat */}
      <div
        style={{
          position: 'absolute',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(5, 83, 198, 0.16) 0%, rgba(255, 153, 0, 0.12) 50%, transparent 75%)`,
          filter: 'blur(24px)',
          pointerEvents: 'none',
        }}
      />

      {/* Floating 3D Question Mark 1 (Large Vibrant Orange - Top Left) */}
      <div
        style={{
          position: 'absolute',
          top: 10,
          left: 15,
          transform: `translateY(${q1Y}px) rotate(${q1Rot}deg) scale(${q1Scale})`,
          transformOrigin: '50% 50%',
          zIndex: 25,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 68,
            height: 68,
            borderRadius: 22,
            background: 'linear-gradient(135deg, #FFB84D 0%, #FF9900 60%, #E08500 100%)',
            boxShadow: '0 12px 28px -6px rgba(255, 153, 0, 0.45)',
            border: '2px solid rgba(255, 255, 255, 0.85)',
            color: '#FFFFFF',
            fontSize: 38,
            fontWeight: 900,
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          ?
        </div>
      </div>

      {/* Floating 3D Question Mark 2 (Medium Royal Blue - Top Right) */}
      <div
        style={{
          position: 'absolute',
          top: 35,
          right: 20,
          transform: `translateY(${q2Y}px) rotate(${q2Rot}deg) scale(${q2Scale})`,
          transformOrigin: '50% 50%',
          zIndex: 25,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 58,
            height: 58,
            borderRadius: 18,
            background: 'linear-gradient(135deg, #1E6DE8 0%, #0553C6 70%, #033B8E 100%)',
            boxShadow: '0 10px 24px -5px rgba(5, 83, 198, 0.4)',
            border: '2px solid rgba(255, 255, 255, 0.85)',
            color: '#FFFFFF',
            fontSize: 32,
            fontWeight: 900,
            fontFamily: 'system-ui, sans-serif',
          }}
        >
          ?
        </div>
      </div>

      {/* Floating 3D Question Mark 3 (Small Subtle Orange - Top Center) */}
      <div
        style={{
          position: 'absolute',
          top: -24,
          left: 215,
          transform: `translateY(${q3Y}px) scale(${q3Scale})`,
          transformOrigin: '50% 50%',
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 44,
            height: 44,
            borderRadius: 14,
            backgroundColor: BrandColors.orangeMuted,
            border: `2px solid ${BrandColors.orange}`,
            color: BrandColors.orangeDark,
            fontSize: 24,
            fontWeight: 900,
            boxShadow: '0 6px 16px rgba(255, 153, 0, 0.25)',
          }}
        >
          ?
        </div>
      </div>

      {/* Confused Cat Image Card (public/kucing-bingung.jpg) */}
      <div
        style={{
          position: 'relative',
          width: 330,
          height: 330,
          borderRadius: 36,
          overflow: 'hidden',
          backgroundColor: '#FFFFFF',
          border: '4px solid #FFFFFF',
          outline: `3px solid rgba(5, 83, 198, 0.18)`,
          boxShadow:
            '0 24px 50px -10px rgba(5, 83, 198, 0.22), 0 10px 24px -4px rgba(255, 153, 0, 0.18)',
          transform: `rotate(${headTilt}deg)`,
          transformOrigin: '50% 50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10,
        }}
      >
        <Img
          src={staticFile('kucing-bingung.jpg')}
          alt="Kucing Bingung"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
        {/* Subtle Bottom Card Glow Overlay */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 48,
            background:
              'linear-gradient(to top, rgba(5, 83, 198, 0.15) 0%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* Beat 2: Floating Goal Badges branching out when requested */}
      {showDilemmaCards && (
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 30 }}>
        </div>
      )}
    </div>
  );
};

export default ConfusedCharacterIllustration;
