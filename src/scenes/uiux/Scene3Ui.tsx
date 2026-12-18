import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BrandColors } from '../../styles/colors';
import { CursorPointerSvg, SparkleStarSvg, VectorIcon, VectorIconName } from '../../svg';
import { CameraController } from '../../components/CameraController';
import { CatSticker } from '../../components/CatSticker';
import { PhoneMockup } from '../../components/PhoneMockup';
import { KeywordPill } from '../../components/KeywordPill';
import { SceneTransition } from '../../components/SceneTransition';
import { CLAMP, EASE_IN_OUT, EASE_OUT, progress, smoothCameraPath } from '../../utils/animations';
import { UIUX_SCENES } from '../../utils/timing';
import {
  ExtendedBackground,
  FullPanel,
  Keyword,
  PanelHeader,
  SECTION_GAP,
  UI_THEME,
  getActiveKeyword,
  track,
} from './UiUxShared';

/**
 * SCENE 3 — UI (User Interface) — "UI Design Playground"
 * VO: "UI atau User Interface berfokus pada tampilan aplikasi,
 *      mulai dari warna, ikon, tombol, sampai layout."
 */

type Cues = (typeof UIUX_SCENES.scene03Ui)['cues'];
type CueKey = keyof Cues;
type UiKeyword = 'Colors' | 'Icons' | 'Buttons' | 'Layout';

const PHONE_WIDTH = 400;
const PHONE_HEIGHT = 640;
const K = PHONE_WIDTH / 310;
const px = (n: number) => Math.round(n * K);

const UI_KEYWORDS: ReadonlyArray<Keyword<UiKeyword, CueKey>> = [
  { label: 'Colors', cue: 'hlColors' },
  { label: 'Icons', cue: 'hlIcons' },
  { label: 'Buttons', cue: 'hlButtons' },
  { label: 'Layout', cue: 'hlLayout' },
];

const UI_KEYWORD_ICONS: Record<UiKeyword, VectorIconName> = {
  Colors: 'palette',
  Icons: 'shapes',
  Buttons: 'cursor',
  Layout: 'layout',
};

const PALETTE_SWATCHES = [
  { hex: '#0553C6', name: 'Primary', targetX: -315, targetY: -220, rot: -8 },
  { hex: '#FF9900', name: 'Accent', targetX: 315, targetY: -210, rot: 7 },
  { hex: '#38BDF8', name: 'Sky', targetX: -322, targetY: -50, rot: -5 },
  { hex: '#F472B6', name: 'Coral', targetX: 322, targetY: -40, rot: 5 },
] as const;

type NavIconId = 'home' | 'search' | 'star' | 'user';
const FLOATING_ICON_CARDS: ReadonlyArray<{
  id: NavIconId;
  label: string;
  color: string;
  bg: string;
  targetX: number;
  targetY: number;
  kind: 'bounce' | 'rotate' | 'sparkle' | 'pop';
}> = [
  {
    id: 'home',
    label: 'Home',
    color: BrandColors.primary,
    bg: '#EFF6FF',
    targetX: -310,
    targetY: -170,
    kind: 'bounce',
  },
  {
    id: 'search',
    label: 'Explore',
    color: '#0284C7',
    bg: '#E0F2FE',
    targetX: 310,
    targetY: -160,
    kind: 'rotate',
  },
  {
    id: 'star',
    label: 'Featured',
    color: BrandColors.orange,
    bg: '#FFF7ED',
    targetX: -314,
    targetY: 28,
    kind: 'sparkle',
  },
  {
    id: 'user',
    label: 'Profile',
    color: '#7C3AED',
    bg: '#F5F3FF',
    targetX: 314,
    targetY: 38,
    kind: 'pop',
  },
];

// ─────────────────────────────────────────────────────────────
// Background Playground Decorations (Parallax Shapes & Dot Grid)
// ─────────────────────────────────────────────────────────────

const PlaygroundBackdrop: React.FC<{
  frame: number;
  parallaxX: number;
  parallaxY: number;
}> = ({ frame, parallaxX, parallaxY }) => {
  const driftA = Math.sin(frame * 0.035) * 9;
  const driftB = Math.cos(frame * 0.03) * 11;

  return (
    <div
      style={{
        position: 'absolute',
        inset: -260,
        pointerEvents: 'none',
        transform: `translate3d(${parallaxX}px, ${parallaxY}px, 0)`,
      }}
    >
      {/* Subtle Figma-style playground dot grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(5, 83, 198, 0.11) 1.6px, transparent 1.6px)',
          backgroundSize: '34px 34px',
          opacity: 0.55,
        }}
      />

      {/* Soft parallax floating geometric accents */}
      <div
        style={{
          position: 'absolute',
          top: 430 + driftA,
          left: 330,
          width: 78,
          height: 78,
          borderRadius: 22,
          border: '3px solid rgba(5, 83, 198, 0.15)',
          backgroundColor: 'rgba(219, 234, 254, 0.45)',
          transform: `rotate(${14 + frame * 0.14}deg)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 520 - driftB,
          right: 330,
          width: 58,
          height: 58,
          borderRadius: '50%',
          border: '3px solid rgba(255, 153, 0, 0.22)',
          backgroundColor: 'rgba(255, 237, 213, 0.52)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 510 + driftB,
          left: 355,
          width: 48,
          height: 48,
          borderRadius: 14,
          backgroundColor: 'rgba(56, 189, 248, 0.18)',
          transform: `rotate(${-18 - frame * 0.12}deg)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 470 - driftA,
          right: 350,
          width: 68,
          height: 68,
          borderRadius: 18,
          border: '2.5px dashed rgba(5, 83, 198, 0.18)',
          transform: `rotate(${10 + frame * 0.1}deg)`,
        }}
      />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// Phase 1 Overlay: Floating Color Swatches + Palette Pill
// ─────────────────────────────────────────────────────────────

const FloatingColorPlayground: React.FC<{
  frame: number;
  fps: number;
  startFrame: number;
  endFrame: number;
  activeSwatchIdx: number;
}> = ({ frame, fps, startFrame, endFrame, activeSwatchIdx }) => {
  // Retract smoothly cleanly before Icons starts at `endFrame`
  if (frame < startFrame - 2 || frame > endFrame + 2) return null;

  const returnP = progress(frame, endFrame - 12, 11, EASE_IN_OUT);
  const pillIn = spring({
    frame: Math.max(0, frame - (startFrame + 6)),
    fps,
    config: { damping: 14, stiffness: 165, mass: 0.75 },
  });
  const pillFactor = pillIn * (1 - returnP);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 30,
      }}
    >
      {/* Staggered Floating Color Swatch Cards masuk dari sisi kiri/kanan */}
      {PALETTE_SWATCHES.map((swatch, idx) => {
        const pop = spring({
          frame: Math.max(0, frame - (startFrame + idx * 4)),
          fps,
          config: { damping: 12, stiffness: 175, mass: 0.72 },
        });
        const factor = pop * (1 - returnP);
        if (factor <= 0.01) return null;

        const isSelected = activeSwatchIdx === idx;
        const sideDir = swatch.targetX < 0 ? -1 : 1;
        const slideFromSideX = sideDir * 140 * (1 - factor);
        const floatY = Math.sin(frame * 0.1 + idx * 1.4) * 5 * factor;
        const scale = interpolate(factor, [0, 1], [0.75, 1], CLAMP) * (isSelected ? 1.1 : 1);

        return (
          <div
            key={swatch.hex}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 118,
              padding: 9,
              borderRadius: 18,
              backgroundColor: '#FFFFFF',
              border: `2.5px solid ${isSelected ? swatch.hex : '#E2E8F0'}`,
              boxShadow: isSelected
                ? `0 16px 32px -6px ${swatch.hex}55, 0 0 0 4px ${swatch.hex}25`
                : '0 12px 24px -8px rgba(15, 23, 42, 0.16)',
              transform: `translate(-50%, -50%) translate3d(${swatch.targetX + slideFromSideX}px, ${
                swatch.targetY + floatY
              }px, 0) rotate(${swatch.rot * factor}deg) scale(${scale})`,
              opacity: Math.min(1, factor * 1.4),
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                height: 54,
                borderRadius: 11,
                backgroundColor: swatch.hex,
                marginBottom: 7,
              }}
            />
            <div
              style={{
                fontSize: 13,
                fontWeight: 900,
                color: BrandColors.textPrimary,
                lineHeight: 1.1,
              }}
            >
              {swatch.name}
            </div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: '#64748B',
                fontFamily: 'monospace',
                marginTop: 2,
              }}
            >
              {swatch.hex}
            </div>
          </div>
        );
      })}

      {/* Floating Palette Annotation Pill at top of phone */}
      {pillFactor > 0.02 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: -54,
            transform: `translate(-50%, ${interpolate(pillFactor, [0, 1], [18, 0], CLAMP)}px) scale(${interpolate(
              pillFactor,
              [0, 1],
              [0.82, 1],
              CLAMP,
            )})`,
            opacity: pillFactor,
            padding: '8px 16px',
            borderRadius: 99,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${BrandColors.primary}`,
            boxShadow: '0 12px 24px -6px rgba(5, 83, 198, 0.25)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 900, color: BrandColors.primaryDark }}>
            Color Morph
          </span>
          <div style={{ display: 'flex', gap: 5 }}>
            {PALETTE_SWATCHES.map((s, i) => (
              <div
                key={s.hex}
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  backgroundColor: s.hex,
                  transform: activeSwatchIdx === i ? 'scale(1.35)' : 'scale(0.95)',
                  boxShadow: activeSwatchIdx === i ? `0 0 0 2.5px #FFFFFF, 0 0 0 4.5px ${s.hex}` : 'none',
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// Phase 2 Overlay: Floating Icon Cards (Bounce, Rotate, Sparkle, Pop)
// ─────────────────────────────────────────────────────────────

const FloatingIconsPlayground: React.FC<{
  frame: number;
  fps: number;
  startFrame: number;
  endFrame: number;
}> = ({ frame, fps, startFrame, endFrame }) => {
  if (frame < startFrame - 2 || frame > endFrame + 2) return null;

  const returnP = progress(frame, endFrame - 12, 11, EASE_IN_OUT);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 32,
      }}
    >
      {FLOATING_ICON_CARDS.map((card, idx) => {
        const local = Math.max(0, frame - (startFrame + idx * 4));
        const pop = spring({
          frame: local,
          fps,
          config: { damping: 11, stiffness: 185, mass: 0.7 },
        });
        const factor = pop * (1 - returnP);
        if (factor <= 0.01) return null;

        // Micro-animations bertempo nyaman & playful
        let microY = 0;
        let microRot = 0;
        let microScaleX = 1;
        let microScaleY = 1;

        if (card.kind === 'bounce') {
          const b = Math.abs(Math.sin(local * 0.17));
          microY = -b * 13;
          microScaleX = 1 + (1 - b) * 0.07;
          microScaleY = 1 - (1 - b) * 0.07;
        } else if (card.kind === 'rotate') {
          microRot = Math.sin(local * 0.16) * 14;
          microY = Math.cos(local * 0.11) * 5;
        } else if (card.kind === 'sparkle') {
          const pulse = 1 + Math.sin(local * 0.19) * 0.09;
          microScaleX = pulse;
          microScaleY = pulse;
          microRot = Math.sin(local * 0.12) * 7;
        } else {
          const wave = Math.sin(local * 0.15);
          microY = wave * 7;
          microScaleX = 1 + wave * 0.045;
          microScaleY = 1 - wave * 0.04;
        }

        const sideDir = card.targetX < 0 ? -1 : 1;
        const slideFromSideX = sideDir * 140 * (1 - factor);
        const baseScale = interpolate(factor, [0, 1], [0.75, 1], CLAMP);

        return (
          <div
            key={card.id}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 118,
              padding: '14px 10px 12px',
              borderRadius: 22,
              backgroundColor: '#FFFFFF',
              border: `2.5px solid ${card.color}40`,
              boxShadow: `0 18px 34px -10px ${card.color}45, 0 4px 12px rgba(15, 23, 42, 0.08)`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
              transform: `translate(-50%, -50%) translate3d(${card.targetX + slideFromSideX}px, ${
                card.targetY + microY * factor
              }px, 0) scale(${baseScale * microScaleX}, ${baseScale * microScaleY}) rotate(${
                microRot * factor
              }deg)`,
              opacity: Math.min(1, factor * 1.4),
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: card.bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <VectorIcon name={card.id} size={30} color={card.color} strokeWidth={2.4} />
            </div>
            <span style={{ fontSize: 13, fontWeight: 900, color: BrandColors.textPrimary }}>
              {card.label}
            </span>

            {/* Sparkle burst on Featured Star card */}
            {card.kind === 'sparkle' && (
              <>
                <div
                  style={{
                    position: 'absolute',
                    top: -12,
                    right: -10,
                    transform: `scale(${0.75 + Math.sin(local * 0.2) * 0.3}) rotate(${local * 3.5}deg)`,
                  }}
                >
                  <SparkleStarSvg size={26} color={BrandColors.orange} />
                </div>
                <div
                  style={{
                    position: 'absolute',
                    bottom: -8,
                    left: -10,
                    transform: `scale(${0.7 + Math.cos(local * 0.19) * 0.25}) rotate(${-local * 3}deg)`,
                  }}
                >
                  <SparkleStarSvg size={18} color="#38BDF8" />
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// Phase 4 Overlay: Figma-Style Bounding Box & Handles around Phone
// ─────────────────────────────────────────────────────────────

const LayoutGuidesOverlay: React.FC<{
  frame: number;
  startFrame: number;
  endFrame: number;
}> = ({ frame, startFrame, endFrame }) => {
  if (frame < startFrame || frame > endFrame + 8) return null;

  const enterP = progress(frame, startFrame, 10, EASE_OUT);
  const exitP = progress(frame, endFrame - 6, 10, EASE_IN_OUT);
  const opacity = enterP * (1 - exitP);
  if (opacity <= 0.01) return null;

  const handleStyle: React.CSSProperties = {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
    border: `2.5px solid ${BrandColors.primary}`,
    boxShadow: '0 2px 6px rgba(5, 83, 198, 0.25)',
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: -18,
        borderRadius: 58,
        border: `2.5px dashed ${BrandColors.primary}`,
        opacity,
        pointerEvents: 'none',
        zIndex: 35,
      }}
    >
      <div style={{ ...handleStyle, top: -6, left: -6 }} />
      <div style={{ ...handleStyle, top: -6, right: -6 }} />
      <div style={{ ...handleStyle, bottom: -6, left: -6 }} />
      <div style={{ ...handleStyle, bottom: -6, right: -6 }} />

      <div
        style={{
          position: 'absolute',
          top: -36,
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '4px 12px',
          borderRadius: 8,
          backgroundColor: BrandColors.primary,
          color: '#FFFFFF',
          fontSize: 13,
          fontWeight: 800,
          fontFamily: 'monospace',
          whiteSpace: 'nowrap',
          boxShadow: '0 6px 14px rgba(5, 83, 198, 0.28)',
        }}
      >
        400 × 640 • Auto Layout
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// Interactive Smartphone Screen (Colors, Icons, Buttons, Layout, Final)
// ─────────────────────────────────────────────────────────────

const UiPhoneScreen: React.FC<{
  frame: number;
  fps: number;
  cues: Cues;
  active: UiKeyword | null;
  bottomInset?: number;
  primaryMorph: string;
  accentMorph: string;
  softTintMorph: string;
  colorsEjected: number;
  iconsEjected: number;
  closingStart: number;
}> = ({
  frame,
  fps,
  cues,
  active,
  bottomInset = 0,
  primaryMorph,
  accentMorph,
  softTintMorph,
  colorsEjected,
  iconsEjected,
  closingStart,
}) => {
  // Phase 3: Cursor moves cleanly to CTA button, clicks with squash/stretch + ripple + toast
  const clickFrame = cues.hlButtons + 20;
  const clickLocal = frame - clickFrame;
  const isButtonClicked = frame >= clickFrame && frame < cues.hlLayout;
  const cursorInP = progress(frame, cues.hlButtons, 18, EASE_IN_OUT);
  const cursorOutP = progress(frame, cues.hlLayout - 10, 10, EASE_IN_OUT);
  const showCursor = frame >= cues.hlButtons && frame <= cues.hlLayout;

  // Squash on press (0..4f), stretch rebound (4..9f), settle (9..16f)
  const btnScaleX = isButtonClicked
    ? interpolate(clickLocal, [0, 4, 9, 16], [1, 1.09, 0.96, 1], CLAMP)
    : 1;
  const btnScaleY = isButtonClicked
    ? interpolate(clickLocal, [0, 4, 9, 16], [1, 0.86, 1.06, 1], CLAMP)
    : 1;

  const rippleP = isButtonClicked ? progress(frame, clickFrame, 18, EASE_OUT) : 0;
  const toastSpring = isButtonClicked
    ? spring({
        frame: Math.max(0, clickLocal - 4),
        fps,
        config: { damping: 14, stiffness: 200, mass: 0.7 },
      })
    : 0;
  const toastDismiss = progress(frame, cues.hlLayout - 8, 8, EASE_IN_OUT);
  const toastVis = toastSpring * (1 - toastDismiss);

  // Dead-center on CTA button inside 374×558 content box
  const cursorX = interpolate(cursorInP, [0, 1], [px(275), px(145)], CLAMP);
  const cursorY =
    interpolate(cursorInP, [0, 1], [px(330), px(382)], CLAMP) -
    Math.sin(cursorInP * Math.PI) * 24;
  const cursorPressScale =
    clickLocal >= 0 && clickLocal <= 7
      ? interpolate(clickLocal, [0, 3, 7], [1, 0.8, 1], CLAMP)
      : 1;

  // Phase 4: Wireframe grid & Snap-to-Position assembly (paced across 54f)
  const layoutWireIn = progress(frame, cues.hlLayout, 10, EASE_OUT);
  const layoutWireOut = progress(frame, closingStart - 4, 8, EASE_IN_OUT);
  const wireOpacity = frame >= cues.hlLayout ? layoutWireIn * (1 - layoutWireOut) : 0;

  const snapBlock = (idx: number, offsetX: number, offsetY: number) => {
    if (frame < cues.hlLayout) return { x: 0, y: 0, scale: 1, flash: 0 };
    const snapStart = cues.hlLayout + 6 + idx * 7;
    const s = spring({
      frame: Math.max(0, frame - snapStart),
      fps,
      config: { damping: 13, stiffness: 205, mass: 0.65 },
    });
    const preScatter = progress(frame, cues.hlLayout, 6, EASE_OUT);
    const scatterAmt = preScatter * (1 - s);
    const flash =
      frame >= snapStart && frame <= snapStart + 12
        ? Math.sin(progress(frame, snapStart, 12) * Math.PI)
        : 0;
    return {
      x: offsetX * scatterAmt,
      y: offsetY * scatterAmt,
      scale: 1 - 0.05 * scatterAmt + 0.025 * flash,
      flash,
    };
  };

  const snapHeader = snapBlock(0, -18, -14);
  const snapCards = snapBlock(1, 22, -8);
  const snapIcons = snapBlock(2, -16, 12);
  const snapCta = snapBlock(3, 14, 16);

  // Closing shimmer sweep
  const shimmerP = progress(frame, closingStart + 4, 22, EASE_IN_OUT);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        padding: `${px(14)}px ${px(14)}px ${px(14) + bottomInset}px`,
        backgroundColor: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        gap: px(10),
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* Wireframe 4-Column Blueprint Grid (Phase 4: Layout) */}
      {wireOpacity > 0.01 && (
        <div
          style={{
            position: 'absolute',
            inset: `${px(10)}px ${px(14)}px`,
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: px(8),
            opacity: wireOpacity * 0.42,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          {[0, 1, 2, 3].map((col) => (
            <div
              key={col}
              style={{
                backgroundColor: 'rgba(5, 83, 198, 0.14)',
                borderLeft: '1px dashed rgba(5, 83, 198, 0.35)',
                borderRight: '1px dashed rgba(5, 83, 198, 0.35)',
                borderRadius: 4,
              }}
            />
          ))}
        </div>
      )}

      {/* Confirmation Toast (Phase 3: Buttons response) */}
      {toastVis > 0.02 && (
        <div
          style={{
            position: 'absolute',
            top: px(10),
            left: px(14),
            right: px(14),
            zIndex: 25,
            padding: `${px(8)}px ${px(12)}px`,
            borderRadius: px(12),
            backgroundColor: '#0F172A',
            color: '#FFFFFF',
            fontSize: px(12),
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 10px 24px rgba(15, 23, 42, 0.28)',
            transform: `translateY(${interpolate(toastVis, [0, 1], [-36, 0], CLAMP)}px)`,
            opacity: toastVis,
          }}
        >
          <span>✓ Pendaftaran Berhasil!</span>
          <span style={{ color: '#4ADE80', fontSize: px(11) }}>Live UI</span>
        </div>
      )}

      {/* 1. App Header + Live Color Swatches Bar */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          padding: px(10),
          borderRadius: px(14),
          background: `linear-gradient(135deg, ${primaryMorph} 0%, ${accentMorph} 100%)`,
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          gap: px(8),
          transform: `translate3d(${snapHeader.x}px, ${snapHeader.y}px, 0) scale(${snapHeader.scale})`,
          boxShadow:
            snapHeader.flash > 0.05
              ? `0 0 0 3px rgba(5, 83, 198, ${snapHeader.flash * 0.7})`
              : '0 8px 18px -6px rgba(5, 83, 198, 0.3)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: px(13), fontWeight: 900, letterSpacing: -0.2 }}>
            Akademi UI Kit
          </span>
          <span
            style={{
              fontSize: px(10),
              fontWeight: 800,
              padding: `${px(2)}px ${px(7)}px`,
              borderRadius: 99,
              backgroundColor: 'rgba(255,255,255,0.22)',
            }}
          >
            v2.0
          </span>
        </div>
        <div style={{ display: 'flex', gap: px(6) }}>
          {PALETTE_SWATCHES.map((s) => (
            <div
              key={s.hex}
              style={{
                flex: 1,
                height: px(18),
                borderRadius: px(6),
                backgroundColor: s.hex,
                border: '1.5px solid rgba(255,255,255,0.7)',
                opacity: 1 - colorsEjected * 0.65,
                transform: `scale(${1 - colorsEjected * 0.12})`,
              }}
            />
          ))}
        </div>
      </div>

      {/* 2. Layout Feature Grid Cards */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: px(8),
          padding: px(6),
          borderRadius: px(14),
          backgroundColor: softTintMorph,
          border: `2px ${wireOpacity > 0.1 ? 'dashed' : 'solid'} ${
            wireOpacity > 0.1 ? BrandColors.primary : 'rgba(5, 83, 198, 0.1)'
          }`,
          transform: `translate3d(${snapCards.x}px, ${snapCards.y}px, 0) scale(${snapCards.scale})`,
          boxShadow:
            snapCards.flash > 0.05
              ? `0 0 0 3px rgba(5, 83, 198, ${snapCards.flash * 0.7})`
              : 'none',
        }}
      >
        <div
          style={{
            height: px(86),
            padding: px(10),
            borderRadius: px(11),
            backgroundColor: '#FFFFFF',
            border: `1.5px solid ${primaryMorph}30`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              width: px(24),
              height: px(24),
              borderRadius: px(7),
              backgroundColor: `${primaryMorph}1F`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <VectorIcon name="palette" size={px(14)} color={primaryMorph} />
          </div>
          <div>
            <div style={{ height: px(7), width: '75%', borderRadius: 99, backgroundColor: primaryMorph }} />
            <div
              style={{
                height: px(5),
                width: '50%',
                borderRadius: 99,
                backgroundColor: '#CBD5E1',
                marginTop: px(5),
              }}
            />
          </div>
        </div>

        <div
          style={{
            height: px(86),
            padding: px(10),
            borderRadius: px(11),
            backgroundColor: '#FFFFFF',
            border: `1.5px solid ${accentMorph}35`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              width: px(24),
              height: px(24),
              borderRadius: px(7),
              backgroundColor: `${accentMorph}24`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <VectorIcon name="sparkle" size={px(14)} color={accentMorph} />
          </div>
          <div>
            <div style={{ height: px(7), width: '72%', borderRadius: 99, backgroundColor: accentMorph }} />
            <div
              style={{
                height: px(5),
                width: '56%',
                borderRadius: 99,
                backgroundColor: '#CBD5E1',
                marginTop: px(5),
              }}
            />
          </div>
        </div>
      </div>

      {/* 3. Navigation Icons Dock */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          padding: `${px(9)}px ${px(6)}px`,
          borderRadius: px(14),
          backgroundColor: '#F8FAFC',
          border: `2px ${active === 'Icons' || wireOpacity > 0.1 ? 'dashed' : 'solid'} ${
            active === 'Icons'
              ? BrandColors.orange
              : wireOpacity > 0.1
              ? BrandColors.primary
              : '#E2E8F0'
          }`,
          transform: `translate3d(${snapIcons.x}px, ${snapIcons.y}px, 0) scale(${snapIcons.scale})`,
          boxShadow:
            snapIcons.flash > 0.05
              ? `0 0 0 3px rgba(5, 83, 198, ${snapIcons.flash * 0.7})`
              : 'none',
        }}
      >
        {FLOATING_ICON_CARDS.map(({ id, color }) => (
          <div
            key={id}
            style={{
              width: px(36),
              height: px(36),
              borderRadius: px(11),
              backgroundColor: '#FFFFFF',
              border: `1.5px solid ${BrandColors.borderSubtle}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: 1 - iconsEjected * 0.72,
              transform: `scale(${1 - iconsEjected * 0.16})`,
            }}
          >
            <VectorIcon name={id} size={px(18)} color={id === 'home' ? primaryMorph : color} />
          </div>
        ))}
      </div>

      {/* 4. Interactive CTA Button ("Daftar Sekarang") with Squash & Stretch + Ripple */}
      <div
        style={{
          position: 'relative',
          zIndex: 6,
          marginTop: 'auto',
          transform: `translate3d(${snapCta.x}px, ${snapCta.y}px, 0) scale(${
            snapCta.scale * btnScaleX
          }, ${snapCta.scale * btnScaleY})`,
        }}
      >
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            padding: `${px(13)}px ${px(14)}px`,
            borderRadius: px(14),
            backgroundColor: isButtonClicked && clickLocal >= 4 ? '#16A34A' : accentMorph,
            color: '#FFFFFF',
            fontSize: px(16),
            fontWeight: 900,
            textAlign: 'center',
            boxShadow:
              active === 'Buttons'
                ? '0 0 0 4px rgba(5, 83, 198, 0.3), 0 12px 24px -6px rgba(255, 153, 0, 0.45)'
                : snapCta.flash > 0.05
                ? `0 0 0 3px rgba(5, 83, 198, ${snapCta.flash * 0.7})`
                : BrandColors.shadowButtonOrange,
          }}
        >
          {rippleP > 0 && rippleP < 1 && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: px(280),
                height: px(280),
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.45)',
                transform: `translate(-50%, -50%) scale(${rippleP})`,
                opacity: 1 - rippleP,
                pointerEvents: 'none',
              }}
            />
          )}
          <span style={{ position: 'relative', zIndex: 2 }}>
            {isButtonClicked && clickLocal >= 4 ? '✓ Terdaftar!' : 'Daftar Sekarang'}
          </span>
        </div>
      </div>

      {/* Animated Pointer Cursor (Phase 3: Buttons) */}
      {showCursor && (
        <div
          style={{
            position: 'absolute',
            left: cursorX,
            top: cursorY,
            zIndex: 30,
            pointerEvents: 'none',
            opacity: Math.min(1, cursorInP * 2.5) * (1 - cursorOutP),
            transform: `scale(${1.15 * cursorPressScale})`,
            transformOrigin: '4px 4px',
            filter: 'drop-shadow(0 6px 12px rgba(15, 23, 42, 0.35))',
          }}
        >
          <CursorPointerSvg color="#0F172A" />
        </div>
      )}

      {/* Celebratory Shimmer Sweep on Final UI Composition (Closing) */}
      {shimmerP > 0 && shimmerP < 1 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 28,
            background:
              'linear-gradient(112deg, transparent 28%, rgba(255,255,255,0.58) 50%, transparent 72%)',
            transform: `translateX(${interpolate(shimmerP, [0, 1], [-120, 120], CLAMP)}%)`,
          }}
        />
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// Main Scene03Ui Component
// ─────────────────────────────────────────────────────────────

export const Scene03Ui: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { duration, cues } = UIUX_SCENES.scene03Ui;

  const closingStart = cues.closing;
  const isClosing = frame >= closingStart;
  const activeUiKeyword = getActiveKeyword(frame, UI_KEYWORDS, cues, closingStart);

  // Live Color Morph timeline across 64f (Colors: 52..116) — slow & deliberate
  const colorMorphPhase = interpolate(
    frame,
    [cues.hlColors + 4, cues.hlColors + 22, cues.hlColors + 40, cues.hlIcons - 8],
    [0, 1, 2, 0],
    { ...CLAMP, easing: EASE_IN_OUT },
  );
  const primaryMorph = interpolateColors(
    colorMorphPhase,
    [0, 1, 2],
    [BrandColors.primary, '#EA580C', '#0284C7'],
  );
  const accentMorph = interpolateColors(
    colorMorphPhase,
    [0, 1, 2],
    [BrandColors.orange, '#0553C6', '#7C3AED'],
  );
  const softTintMorph = interpolateColors(
    colorMorphPhase,
    [0, 1, 2],
    ['#EFF6FF', '#FFF7ED', '#E0F2FE'],
  );

  const activeSwatchIdx =
    frame >= cues.hlColors && frame < cues.hlIcons
      ? Math.min(3, Math.floor((frame - cues.hlColors) / 15))
      : -1;

  // Normalized ejection factor for phone screen ghosting
  const colorsEjected =
    progress(frame, cues.hlColors, 12, EASE_OUT) *
    (1 - progress(frame, cues.hlIcons - 12, 11, EASE_IN_OUT));
  const iconsEjected =
    progress(frame, cues.hlIcons, 12, EASE_OUT) *
    (1 - progress(frame, cues.hlButtons - 12, 11, EASE_IN_OUT));

  // Smooth, subtle camera choreography (tanpa zoom ekstrem atau tepi atas kosong)
  const camera = smoothCameraPath(
    frame,
    (f) => ({
      focusX: 540,
      focusY: track(f, {
        frames: [
          0,
          cues.phoneIn - 6,
          cues.hlColors,
          cues.hlButtons,
          cues.hlButtons + 20,
          cues.hlLayout + 16,
          closingStart + 8,
          duration - 16,
        ],
        values: [960, 960, 905, 910, 935, 910, 960, 960],
      }),
      zoom: track(f, {
        frames: [
          0,
          cues.phoneIn - 6,
          cues.hlColors,
          cues.hlButtons,
          cues.hlButtons + 20,
          cues.hlLayout + 16,
          closingStart + 8,
          duration - 16,
        ],
        values: [1.0, 1.0, 1.08, 1.08, 1.14, 1.09, 1.0, 1.0],
      }),
    }),
    duration - 1,
    12,
  );

  // Subtle counter-parallax for playground backdrop
  const parallaxX = (540 - camera.focusX) * 0.4;
  const parallaxY = (960 - camera.focusY) * 0.25;

  // Smooth continuous Cat reactions (interpolated across phases — no abrupt 1-frame angle snaps)
  const proudPop = isClosing
    ? spring({
        frame: Math.max(0, frame - closingStart),
        fps,
        config: { damping: 10, stiffness: 190, mass: 0.72 },
      })
    : 0;

  const clickTime = cues.hlButtons + 20;
  const clickJump =
    frame >= clickTime
      ? Math.sin(progress(frame, clickTime, 14) * Math.PI) * -10
      : 0;

  const catReactY =
    track(frame, {
      frames: [
        0,
        cues.hlColors,
        cues.hlIcons,
        cues.hlButtons,
        cues.hlLayout,
        closingStart,
      ],
      values: [0, -5, -8, -4, -3, 0],
    }) +
    clickJump -
    proudPop * 10;

  const catReactTilt = track(frame, {
    frames: [
      0,
      cues.hlColors,
      cues.hlIcons,
      cues.hlButtons,
      cues.hlLayout,
      closingStart,
    ],
    values: [-3, -5, 4, -3, 2, 4],
  });

  const catBadge =
    isClosing
      ? 'Desain Selesai! ✨'
      : activeUiKeyword === 'Colors'
      ? 'Pilih Warna 🎨'
      : activeUiKeyword === 'Icons'
      ? 'Susun Ikon ✨'
      : activeUiKeyword === 'Buttons'
      ? 'Tes Tombol 👆'
      : activeUiKeyword === 'Layout'
      ? 'Rapikan Grid 📐'
      : 'UI Designer';

  return (
    <AbsoluteFill
      style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        overflow: 'hidden',
        backgroundColor: UI_THEME.bg,
      }}
    >
      <SceneTransition
        durationInFrames={duration}
        enterMode="slide-right"
        exitMode="slide-up"
        enterDuration={14}
        exitDuration={16}
      >
        <CameraController focusX={camera.focusX} focusY={camera.focusY} zoom={camera.zoom}>
          <ExtendedBackground color={UI_THEME.bg} />
          <PlaygroundBackdrop frame={frame} parallaxX={parallaxX} parallaxY={parallaxY} />

          <FullPanel theme={UI_THEME}>
            {/* PanelHeader di kiri + CatSticker di kanan */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                maxWidth: 920,
                gap: 24,
              }}
            >
              <PanelHeader
                icon="brush"
                title={['User', 'Interface']}
                theme={UI_THEME}
              />

              {/* Reactive UI Designer Cat Sticker */}
              <div
                style={{
                  position: 'relative',
                  flexShrink: 0,
                  transform: `translateY(${catReactY}px) scale(${1 + proudPop * 0.08})`,
                }}
              >
                <CatSticker
                  pose="pelukis"
                  size={250}
                  startFrame={cues.catIn}
                  tiltDeg={catReactTilt}
                  badge={catBadge}
                />

                {/* Proud celebration sparkles around CatSticker at closing */}
                {isClosing && (
                  <>
                    <div
                      style={{
                        position: 'absolute',
                        top: 8,
                        left: -26,
                        transform: `scale(${proudPop}) rotate(${(frame - closingStart) * 4}deg)`,
                      }}
                    >
                      <SparkleStarSvg size={34} color={BrandColors.orange} />
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        top: 22,
                        right: -28,
                        transform: `scale(${proudPop * 0.9}) rotate(${-(frame - closingStart) * 3.5}deg)`,
                      }}
                    >
                      <SparkleStarSvg size={28} color={BrandColors.primary} />
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        bottom: 42,
                        right: -18,
                        transform: `scale(${proudPop * 0.75}) rotate(${(frame - closingStart) * 5}deg)`,
                      }}
                    >
                      <SparkleStarSvg size={22} color="#38BDF8" />
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Central Smartphone Playground Stage */}
            <div style={{ marginTop: 48, position: 'relative' }}>
              <FloatingColorPlayground
                frame={frame}
                fps={fps}
                startFrame={cues.hlColors}
                endFrame={cues.hlIcons}
                activeSwatchIdx={activeSwatchIdx}
              />

              <FloatingIconsPlayground
                frame={frame}
                fps={fps}
                startFrame={cues.hlIcons}
                endFrame={cues.hlButtons}
              />

              <LayoutGuidesOverlay
                frame={frame}
                startFrame={cues.hlLayout}
                endFrame={closingStart}
              />

              <PhoneMockup
                width={PHONE_WIDTH}
                height={PHONE_HEIGHT}
                startFrame={cues.phoneIn}
                maskRevealStart={cues.phoneIn + 6}
                accentColor={primaryMorph}
              >
                {({ safeBottom }) => (
                  <UiPhoneScreen
                    frame={frame}
                    fps={fps}
                    cues={cues}
                    active={activeUiKeyword}
                    bottomInset={safeBottom}
                    primaryMorph={primaryMorph}
                    accentMorph={accentMorph}
                    softTintMorph={softTintMorph}
                    colorsEjected={colorsEjected}
                    iconsEjected={iconsEjected}
                    closingStart={closingStart}
                  />
                )}
              </PhoneMockup>
            </div>

            {/* Keyword Pills Grid */}
            <div
              style={{
                marginTop: SECTION_GAP,
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 12,
                width: '100%',
                maxWidth: 820,
              }}
            >
              {UI_KEYWORDS.map(({ label }, idx) => (
                <KeywordPill
                  key={label}
                  label={label}
                  icon={<VectorIcon name={UI_KEYWORD_ICONS[label]} size={24} />}
                  theme={UI_THEME}
                  isLit={activeUiKeyword === label || isClosing}
                  appear={progress(frame, 32 + idx * 5, 12)}
                />
              ))}
            </div>
          </FullPanel>
        </CameraController>
      </SceneTransition>
    </AbsoluteFill>
  );
};
