import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BrowserWindow } from '../components/BrowserWindow';
import { WebsiteNavbar } from '../components/WebsiteNavbar';
import { HeroSection } from '../components/HeroSection';
import { BrandColors } from '../styles/colors';
import { BROWSER_DEFAULTS } from '../constants';

export interface Scene04HomepageRevealProps {
  /** Target URL displayed on address bar */
  url?: string;
}

/**
 * Scene 04: Homepage Reveal
 *
 * Storyboard:
 * 1. Frame 0–10:
 *    Loading screen has faded away. The authentic Akademi Competition homepage appears inside the browser window.
 *    Subtle whole-page scale (0.985 -> 1.0) gives an organic landing impact.
 * 2. Frame 4–18:
 *    WebsiteNavbar slides in from above with logo, active "Beranda" pill, and Masuk/Daftar buttons.
 * 3. Frame 10–30:
 *    Headline appears with line-by-line stagger:
 *    - Line 1: "Jadi Juara Bukan" (starts frame 10)
 *    - Line 2: "Lagi Sekedar Mimpi!" (starts frame 16)
 * 4. Frame 24–38:
 *    Supporting description fades in and slides upward smoothly.
 * 5. Frame 32–45:
 *    Primary CTA button ("Mulai Jadi Juara!") scales up with dynamic Remotion spring.
 * 6. Frame 36–58:
 *    Hero bundle cards illustration slides in gracefully from the right side.
 * 7. Frame 58–90:
 *    Harmonious full layout with floating side badges, completely stable and ready for Scene 05.
 */
export const Scene04HomepageReveal: React.FC<Scene04HomepageRevealProps> = ({
  url = BROWSER_DEFAULTS.url,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // ---------------------------------------------------------------------------
  // 1. Layout & Geometry
  // ---------------------------------------------------------------------------
  const browserWidth = BROWSER_DEFAULTS.width; // 940
  const browserHeight = BROWSER_DEFAULTS.height; // 640
  const browserLeft = (width - browserWidth) / 2; // 70
  const browserTop = (height - browserHeight) / 2; // 640

  // ---------------------------------------------------------------------------
  // 2. Subtle Homepage Entrance Scale (0.985 -> 1.0)
  // ---------------------------------------------------------------------------
  const pageEntranceSpring = spring({
    frame,
    fps,
    config: {
      damping: 16,
      mass: 0.8,
      stiffness: 90,
    },
  });

  const pageScale = interpolate(pageEntranceSpring, [0, 1], [0.985, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pageOpacity = interpolate(frame, [0, 8], [0.85, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BrandColors.canvasBg,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Background Layer: White Base + Royal Blue & Orange Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            radial-gradient(circle at 50% 38%, ${BrandColors.primaryGlow} 0%, rgba(5, 83, 198, 0.04) 40%, rgba(255, 255, 255, 0) 70%),
            radial-gradient(circle at 85% 85%, ${BrandColors.orangeGlow} 0%, rgba(255, 255, 255, 0) 55%),
            radial-gradient(circle at 15% 15%, rgba(5, 83, 198, 0.06) 0%, rgba(255, 255, 255, 0) 50%)
          `,
          pointerEvents: 'none',
        }}
      />

      {/* Blueprint Grid Lines (Matches reference website background) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, ${BrandColors.gridLine} 1px, transparent 1px),
            linear-gradient(to bottom, ${BrandColors.gridLine} 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          pointerEvents: 'none',
        }}
      />

      {/* Top subtle brand tint gradient */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 200,
          background:
            'linear-gradient(180deg, rgba(5, 83, 198, 0.05) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Center Container for Browser Window */}
      <div
        style={{
          position: 'absolute',
          left: browserLeft,
          top: browserTop,
        }}
      >
        <BrowserWindow
          width={browserWidth}
          height={browserHeight}
          scale={1}
          opacity={1}
          translateY={0}
          url={url}
          isAddressBarActive={false}
        >
          {/* Viewport Content: Authentic Homepage with Navbar and HeroSection */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              height: '100%',
              transform: `scale(${pageScale})`,
              opacity: pageOpacity,
              willChange: 'transform, opacity',
            }}
          >
            {/* Top Navigation Bar */}
            <WebsiteNavbar startFrame={4} />

            {/* Hero Section */}
            <HeroSection />
          </div>
        </BrowserWindow>
      </div>
    </AbsoluteFill>
  );
};
