import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { BrandColors } from '../styles/colors';
import { BatterySvg, SignalBarsSvg, WifiSvg } from '../svg';
import { CLAMP, EASE_OUT, playfulSpring } from '../utils/animations';

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export type PhoneFramePreset =
  | 'natural' // Natural Titanium
  | 'black' // Black Titanium
  | 'blue' // Blue Titanium
  | 'white'; // White Titanium

/** Ukuran area layar yang bisa dipakai children (mis. untuk layout responsif). */
export interface PhoneScreenMetrics {
  /** Lebar layar (px) */
  screenWidth: number;
  /** Tinggi layar (px) */
  screenHeight: number;
  /** Tinggi status bar / safe area atas (px) */
  safeTop: number;
  /** Tinggi home indicator / safe area bawah (px) */
  safeBottom: number;
  /** Radius sudut layar (px) */
  screenRadius: number;
}

export interface PhoneMockupProps {
  /** Lebar total perangkat (px). Default 390 */
  width?: number;
  /** Tinggi total (px). Default mengikuti rasio iPhone (≈ 2.165 × width) */
  height?: number;

  /* ---- Animasi masuk ---- */
  /** Aktifkan animasi spring scale-in. Default true */
  animate?: boolean;
  startFrame?: number;
  /** Optional mask reveal dari bawah ke atas di dalam layar */
  maskRevealStart?: number;
  maskRevealDuration?: number;

  /* ---- Transform ---- */
  tiltDeg?: number; // rotateZ
  rotateXDeg?: number;
  rotateYDeg?: number;

  /* ---- Tampilan ---- */
  /** Preset warna titanium atau string warna CSS kustom. Default 'black' */
  frameColor?: PhoneFramePreset | string;
  /** Warna aksen untuk glow. Default BrandColors.primary */
  accentColor?: string;
  /** Background layar (di belakang children). Default '#FFFFFF' */
  screenBackground?: string;
  /** Tema status bar & home indicator. Default 'dark' (ikon gelap, untuk layar terang) */
  statusBarTheme?: 'dark' | 'light';
  showStatusBar?: boolean;
  /** Teks jam di status bar. Default '9:41' */
  statusBarTime?: string;
  /** Persentase baterai 0–100. Default 100 */
  batteryLevel?: number;
  showDynamicIsland?: boolean;
  showHomeIndicator?: boolean;
  /** Tombol samping (action, volume, power). Default true */
  showSideButtons?: boolean;
  /** Kilau kaca tipis di atas layar. Default true */
  glare?: boolean;
  /** Shadow di bawah perangkat. Default true */
  shadow?: boolean;
  /** Jika true, children digambar sampai ke tepi atas (di belakang status bar) */
  contentBehindStatusBar?: boolean;

  /** Children biasa, atau function yang menerima ukuran layar */
  children: React.ReactNode | ((metrics: PhoneScreenMetrics) => React.ReactNode);
  /** Style tambahan untuk wrapper terluar */
  style?: React.CSSProperties;
  /** Style tambahan untuk container konten layar */
  contentStyle?: React.CSSProperties;
}

/* -------------------------------------------------------------------------- */
/*  Frame presets                                                             */
/* -------------------------------------------------------------------------- */

const FRAME_PRESETS: Record<PhoneFramePreset, { base: string; highlight: string; shade: string }> = {
  natural: { base: '#B8B2A7', highlight: '#E3DED3', shade: '#8C877D' },
  black: { base: '#3A3B3E', highlight: '#6A6C71', shade: '#1D1E20' },
  blue: { base: '#4E5A6B', highlight: '#8795AA', shade: '#2D3644' },
  white: { base: '#D9D9D6', highlight: '#F5F5F3', shade: '#AFAFAB' },
};

const getFrameColors = (frameColor: string) => {
  if (frameColor in FRAME_PRESETS) {
    return FRAME_PRESETS[frameColor as PhoneFramePreset];
  }
  // Warna kustom: gunakan sebagai base, highlight/shade lewat overlay
  return { base: frameColor, highlight: 'rgba(255,255,255,0.45)', shade: 'rgba(0,0,0,0.35)' };
};

/* -------------------------------------------------------------------------- */
/*  Status bar icons                                                          */
/* -------------------------------------------------------------------------- */



/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

/**
 * Reusable iPhone-style mockup (gaya iPhone 15/16 Pro):
 * rangka titanium, bezel hitam tipis, Dynamic Island, status bar,
 * home indicator, tombol samping, kilau kaca, animasi spring scale-in
 * dan mask reveal opsional untuk isi layar.
 *
 * `children` bisa berupa node biasa atau function `(metrics) => node`
 * supaya konten bisa menyesuaikan ukuran layar.
 */
export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  width = 390,
  height,
  animate = true,
  startFrame = 0,
  maskRevealStart,
  maskRevealDuration = 20,
  tiltDeg = 0,
  rotateXDeg = 0,
  rotateYDeg = 0,
  frameColor = 'black',
  accentColor = BrandColors.primary,
  screenBackground = '#FFFFFF',
  statusBarTheme = 'dark',
  showStatusBar = true,
  statusBarTime = '9:41',
  batteryLevel = 100,
  showDynamicIsland = true,
  showHomeIndicator = true,
  showSideButtons = true,
  glare = true,
  shadow = true,
  contentBehindStatusBar = false,
  children,
  style,
  contentStyle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalHeight = height ?? Math.round(width * 2.165);

  /* ---- Entry animation ---- */
  const local = Math.max(0, frame - startFrame);
  const s = playfulSpring(frame, fps, startFrame, {
    damping: 14,
    mass: 0.7,
    stiffness: 135,
  });

  const isStarted = !animate || frame >= startFrame;
  const opacity = !animate ? 1 : isStarted ? interpolate(local, [0, 8], [0, 1], CLAMP) : 0;
  const scale = !animate ? 1 : isStarted ? interpolate(s, [0, 1], [0.78, 1], CLAMP) : 0.78;
  const translateY = !animate ? 0 : isStarted ? interpolate(s, [0, 1], [50, 0], CLAMP) : 50;

  /* ---- Mask reveal ---- */
  const maskProgress =
    maskRevealStart !== undefined
      ? interpolate(frame, [maskRevealStart, maskRevealStart + maskRevealDuration], [0, 1], {
          ...CLAMP,
          easing: EASE_OUT,
        })
      : 1;

  /* ---- Geometry (semua proporsional terhadap width) ---- */
  const outerRadius = Math.round(width * 0.165);
  const frameThickness = Math.max(3, Math.round(width * 0.013));
  const bezelThickness = Math.max(5, Math.round(width * 0.02));
  const inset = frameThickness + bezelThickness;
  const screenRadius = outerRadius - inset;
  const screenWidth = width - inset * 2;
  const screenHeight = totalHeight - inset * 2;

  const statusBarHeight = Math.round(width * 0.14);
  const homeIndicatorArea = showHomeIndicator ? Math.round(width * 0.05) : 0;
  const islandWidth = Math.round(width * 0.3);
  const islandHeight = Math.round(width * 0.088);
  const islandTop = Math.round(width * 0.027);

  const palette = getFrameColors(frameColor);
  const isCustom = !(frameColor in FRAME_PRESETS);
  const inkColor = statusBarTheme === 'dark' ? '#0B0B0F' : '#FFFFFF';
  const iconH = Math.round(width * 0.03);

  const metrics: PhoneScreenMetrics = {
    screenWidth,
    screenHeight,
    safeTop: showStatusBar || showDynamicIsland ? statusBarHeight : 0,
    safeBottom: homeIndicatorArea,
    screenRadius,
  };

  /* ---- Side buttons ---- */
  const btnW = Math.max(3, Math.round(width * 0.009));
  const btnStyle = (top: number, h: number, side: 'left' | 'right'): React.CSSProperties => ({
    position: 'absolute',
    top: Math.round(totalHeight * top),
    height: Math.round(totalHeight * h),
    width: btnW,
    [side]: -btnW + 1,
    borderRadius: side === 'left' ? `${btnW}px 0 0 ${btnW}px` : `0 ${btnW}px ${btnW}px 0`,
    background: `linear-gradient(${side === 'left' ? '270deg' : '90deg'}, ${palette.shade}, ${
      isCustom ? frameColor : palette.base
    })`,
  });

  return (
    <div
      style={{
        position: 'relative',
        width,
        height: totalHeight,
        opacity,
        transform: `perspective(1600px) translateY(${translateY}px) rotateX(${rotateXDeg}deg) rotateY(${rotateYDeg}deg) rotate(${tiltDeg}deg) scale(${scale})`,
        transformOrigin: '50% 60%',
        userSelect: 'none',
        ...style,
      }}
    >
      {/* Side buttons */}
      {showSideButtons && (
        <>
          <div style={btnStyle(0.115, 0.035, 'left')} /> {/* Action button */}
          <div style={btnStyle(0.185, 0.065, 'left')} /> {/* Volume up */}
          <div style={btnStyle(0.268, 0.065, 'left')} /> {/* Volume down */}
          <div style={btnStyle(0.215, 0.1, 'right')} /> {/* Power */}
        </>
      )}

      {/* Titanium frame */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: outerRadius,
          background: isCustom
            ? palette.base
            : `linear-gradient(145deg, ${palette.highlight} 0%, ${palette.base} 28%, ${palette.shade} 62%, ${palette.base} 100%)`,
          boxShadow: [
            shadow ? '0 30px 60px -18px rgba(15, 23, 42, 0.38)' : '',
            shadow ? '0 12px 24px -12px rgba(15, 23, 42, 0.25)' : '',
            `0 0 40px -10px ${accentColor}40`,
            'inset 0 0 0 1px rgba(255,255,255,0.22)',
            'inset 0 0 6px rgba(0,0,0,0.35)',
          ]
            .filter(Boolean)
            .join(', '),
        }}
      >
        {/* Overlay highlight untuk warna kustom */}
        {isCustom && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: outerRadius,
              background: `linear-gradient(145deg, ${palette.highlight}, transparent 40%, ${palette.shade})`,
            }}
          />
        )}
      </div>

      {/* Black bezel + screen */}
      <div
        style={{
          position: 'absolute',
          inset: frameThickness,
          borderRadius: outerRadius - frameThickness,
          backgroundColor: '#000',
          padding: bezelThickness,
          boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.06)',
        }}
      >
        {/* Screen */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            borderRadius: screenRadius,
            backgroundColor: screenBackground,
            overflow: 'hidden',
            // Safari/Chrome fix: paksa clipping rounded corner untuk child bertransform
            transform: 'translateZ(0)',
          }}
        >
          {/* Content area */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: contentBehindStatusBar ? 0 : metrics.safeTop,
              bottom: 0,
              overflow: 'hidden',
              clipPath: maskProgress < 1 ? `inset(${(1 - maskProgress) * 100}% 0 0 0)` : undefined,
              ...contentStyle,
            }}
          >
            {typeof children === 'function' ? children(metrics) : children}
          </div>

          {/* Status bar */}
          {showStatusBar && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: statusBarHeight,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: `${Math.round(width * 0.012)}px ${Math.round(width * 0.075)}px 0`,
                color: inkColor,
                zIndex: 20,
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  flex: 1,
                  textAlign: 'center',
                  fontFamily:
                    '-apple-system, "SF Pro Text", "SF Pro Display", "Inter", "Helvetica Neue", Arial, sans-serif',
                  fontWeight: 600,
                  fontSize: Math.round(width * 0.041),
                  letterSpacing: -0.2,
                  paddingRight: Math.round(width * 0.02),
                }}
              >
                {statusBarTime}
              </div>
              <div style={{ width: islandWidth }} />
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: Math.round(width * 0.014),
                  paddingLeft: Math.round(width * 0.02),
                }}
              >
                <SignalBarsSvg height={iconH} />
                <WifiSvg height={iconH} />
                <BatterySvg height={iconH} level={batteryLevel} />
              </div>
            </div>
          )}

          {/* Dynamic Island */}
          {showDynamicIsland && (
            <div
              style={{
                position: 'absolute',
                top: islandTop,
                left: '50%',
                width: islandWidth,
                height: islandHeight,
                transform: 'translateX(-50%)',
                borderRadius: 99,
                backgroundColor: '#000',
                zIndex: 30,
                boxShadow: '0 0 0 0.5px rgba(255,255,255,0.05)',
              }}
            >
              {/* Lensa kamera depan */}
              <div
                style={{
                  position: 'absolute',
                  right: Math.round(islandHeight * 0.28),
                  top: '50%',
                  width: Math.round(islandHeight * 0.34),
                  height: Math.round(islandHeight * 0.34),
                  transform: 'translateY(-50%)',
                  borderRadius: 99,
                  background:
                    'radial-gradient(circle at 35% 35%, #2B3550 0%, #0E1220 55%, #05060A 100%)',
                }}
              />
            </div>
          )}

          {/* Home indicator */}
          {showHomeIndicator && (
            <div
              style={{
                position: 'absolute',
                bottom: Math.round(width * 0.02),
                left: '50%',
                width: Math.round(width * 0.34),
                height: Math.max(4, Math.round(width * 0.013)),
                transform: 'translateX(-50%)',
                borderRadius: 99,
                backgroundColor: inkColor,
                opacity: 0.9,
                zIndex: 25,
                pointerEvents: 'none',
              }}
            />
          )}

          {/* Glass glare */}
          {glare && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: screenRadius,
                background:
                  'linear-gradient(125deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 22%, transparent 40%)',
                pointerEvents: 'none',
                zIndex: 40,
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};