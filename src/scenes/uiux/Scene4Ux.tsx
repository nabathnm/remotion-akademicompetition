import React from 'react';
import {
  AbsoluteFill,
  interpolate,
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
  UX_THEME,
  getActiveKeyword,
  track,
} from './UiUxShared';

/**
 * SCENE 4 — UX (User Experience) — "User Journey Adventure"
 * VO: "Sedangkan UX atau User Experience berfokus pada pengalaman pengguna.
 *      Apakah aplikasinya mudah dipahami? Apakah pengguna bisa menyelesaikan
 *      kebutuhannya tanpa kebingungan?"
 */

type Cues = (typeof UIUX_SCENES.scene04Ux)['cues'];
type CueKey = keyof Cues;
type UxKeyword = 'Easy to Use' | 'User Journey' | 'User Experience';

const UX_KEYWORDS: ReadonlyArray<Keyword<UxKeyword, CueKey>> = [
  { label: 'Easy to Use', cue: 'hlEasyToUse' },
  { label: 'User Journey', cue: 'hlUserJourney' },
  { label: 'User Experience', cue: 'hlUserExperience' },
];

const UX_KEYWORD_ICONS: Record<UxKeyword, VectorIconName> = {
  'Easy to Use': 'sparkle',
  'User Journey': 'route',
  'User Experience': 'smile',
};

const UX_JOURNEY_STEPS: ReadonlyArray<{
  step: string;
  title: string;
  sub: string;
  chip: string;
  icon: VectorIconName;
  cue: CueKey;
}> = [
  {
    step: 'Step 1',
    title: 'Pilih Kategori',
    sub: 'Langsung ketemu, 1 klik',
    chip: 'Mudah',
    icon: 'layout',
    cue: 'flowStart',
  },
  {
    step: 'Step 2',
    title: 'Isi 1 Form',
    sub: 'Ringkas tanpa bingung',
    chip: 'Cepat',
    icon: 'cursor',
    cue: 'step2',
  },
  {
    step: 'Step 3',
    title: 'Selesai & Sukses',
    sub: 'Tujuan langsung tercapai!',
    chip: 'Berhasil',
    icon: 'smile',
    cue: 'step3',
  },
];

// Deterministic confetti seeds for celebratory success burst
const CONFETTI_PIECES = [
  { dx: -145, dy: -115, rot: -140, color: BrandColors.orange, w: 12, h: 7, round: false },
  { dx: -95, dy: -150, rot: 110, color: BrandColors.primary, w: 10, h: 10, round: true },
  { dx: -35, dy: -165, rot: -90, color: '#22C55E', w: 13, h: 6, round: false },
  { dx: 35, dy: -160, rot: 150, color: '#38BDF8', w: 11, h: 7, round: false },
  { dx: 100, dy: -140, rot: -120, color: '#FACC15', w: 10, h: 10, round: true },
  { dx: 150, dy: -105, rot: 130, color: '#F472B6', w: 12, h: 7, round: false },
  { dx: -120, dy: -55, rot: 95, color: '#FACC15', w: 9, h: 9, round: true },
  { dx: 125, dy: -48, rot: -110, color: BrandColors.primary, w: 12, h: 6, round: false },
  { dx: -65, dy: -125, rot: 165, color: '#22C55E', w: 10, h: 6, round: false },
  { dx: 70, dy: -120, rot: -145, color: BrandColors.orange, w: 9, h: 9, round: true },
] as const;

// Journey geometry (fixed heights so traveler aligns with every card center)
const CARD_H = 148;
const STEP_GAP = 36;
const JOURNEY_LANE = 58;
const JOURNEY_HEIGHT = CARD_H * 3 + STEP_GAP * 2;
const STEP_TRAVEL = CARD_H + STEP_GAP;

// ─────────────────────────────────────────────────────────────
// Background Adventure Decorations (Parallax Doodles & Dot Grid)
// ─────────────────────────────────────────────────────────────

const AdventureBackdrop: React.FC<{
  frame: number;
  parallaxX: number;
  parallaxY: number;
}> = ({ frame, parallaxX, parallaxY }) => {
  const driftA = Math.sin(frame * 0.036) * 9;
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
      {/* Subtle warm dot grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(255, 153, 0, 0.14) 1.6px, transparent 1.6px)',
          backgroundSize: '34px 34px',
          opacity: 0.55,
        }}
      />

      {/* Soft parallax floating shapes */}
      <div
        style={{
          position: 'absolute',
          top: 430 + driftA,
          left: 325,
          width: 72,
          height: 72,
          borderRadius: '50%',
          border: '3px solid rgba(255, 153, 0, 0.22)',
          backgroundColor: 'rgba(255, 237, 213, 0.55)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 520 - driftB,
          right: 335,
          width: 64,
          height: 64,
          borderRadius: 18,
          border: '2.5px dashed rgba(5, 83, 198, 0.2)',
          backgroundColor: 'rgba(219, 234, 254, 0.42)',
          transform: `rotate(${12 + frame * 0.12}deg)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 490 + driftB,
          left: 340,
          width: 54,
          height: 54,
          borderRadius: 16,
          backgroundColor: 'rgba(253, 224, 71, 0.25)',
          transform: `rotate(${-16 - frame * 0.1}deg)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 460 - driftA,
          right: 345,
          width: 68,
          height: 68,
          borderRadius: '50%',
          border: '3px dashed rgba(255, 153, 0, 0.22)',
          transform: `rotate(${frame * 0.15}deg)`,
        }}
      />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// Left Column: Live Mini Smartphone Preview (3-Screen Adventure)
// ─────────────────────────────────────────────────────────────

const MiniAdventurePhoneScreen: React.FC<{
  frame: number;
  fps: number;
  cues: Cues;
  bottomInset?: number;
}> = ({ frame, fps, cues, bottomInset = 0 }) => {
  // Screen transitions (0 -> 1 at step2, 1 -> 2 at step3)
  const toScreen2 = progress(frame, cues.step2, 14, EASE_IN_OUT);
  const toScreen3 = progress(frame, cues.step3, 14, EASE_IN_OUT);
  const trackShiftPct = -(toScreen2 * 100 + toScreen3 * 100);

  // Screen 1: Easy to Use cursor interaction (clicks "UI/UX" chip effortlessly)
  const clickAt = cues.flowStart + 16;
  const cursorGlide = progress(frame, cues.hlEasyToUse, 24, EASE_IN_OUT);
  const cursorFadeOut = progress(frame, cues.step2 - 12, 10, EASE_IN_OUT);
  const showCursor = frame >= cues.hlEasyToUse && frame <= cues.step2;
  const isCatSelected = frame >= clickAt;
  const clickLocal = frame - clickAt;

  const chipScaleX = isCatSelected
    ? interpolate(clickLocal, [0, 3, 8, 14], [1, 1.09, 0.96, 1], CLAMP)
    : 1;
  const chipScaleY = isCatSelected
    ? interpolate(clickLocal, [0, 3, 8, 14], [1, 0.88, 1.05, 1], CLAMP)
    : 1;
  const cursorPress =
    clickLocal >= 0 && clickLocal <= 7
      ? interpolate(clickLocal, [0, 3, 7], [1, 0.8, 1], CLAMP)
      : 1;

  // Screen 2: Auto-filling single clean form + instant checkmark
  const formFillP = progress(frame, cues.step2 + 12, 26, EASE_OUT);
  const typedText = 'Tim Inovasi UI/UX';
  const visibleChars = Math.round(formFillP * typedText.length);
  const formDone = formFillP >= 0.95;

  // Screen 3: Success checkmark draw + celebratory glow
  const checkPop = spring({
    frame: Math.max(0, frame - (cues.step3 + 6)),
    fps,
    config: { damping: 10, stiffness: 195, mass: 0.7 },
  });
  const checkDrawP = progress(frame, cues.step3 + 10, 14, EASE_OUT);

  // Top progress bar (33% -> 66% -> 100%)
  const topProgressPct = 33 + toScreen2 * 33 + toScreen3 * 34;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#FFFDF8',
        display: 'flex',
        flexDirection: 'column',
        paddingBottom: bottomInset,
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* Mini App Header + Step Progress Bar */}
      <div
        style={{
          padding: '12px 16px 10px',
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #FDE68A',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 900, color: BrandColors.textPrimary }}>
            Daftar Lomba
          </span>
          <span
            style={{
              fontSize: 11,
              fontWeight: 800,
              color: toScreen3 > 0.5 ? '#15803D' : BrandColors.orangeDark,
              backgroundColor: toScreen3 > 0.5 ? '#DCFCE7' : '#FFEDD5',
              padding: '2px 8px',
              borderRadius: 99,
            }}
          >
            {toScreen3 > 0.5 ? 'Selesai!' : toScreen2 > 0.5 ? '2 / 3' : '1 / 3'}
          </span>
        </div>
        <div
          style={{
            height: 6,
            borderRadius: 99,
            backgroundColor: '#FEF3C7',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${topProgressPct}%`,
              height: '100%',
              borderRadius: 99,
              backgroundColor: toScreen3 > 0.5 ? '#22C55E' : BrandColors.orange,
            }}
          />
        </div>
      </div>

      {/* Horizontal 3-Screen Track */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <div
          style={{
            display: 'flex',
            width: '100%',
            height: '100%',
            transform: `translate3d(${trackShiftPct}%, 0, 0)`,
          }}
        >
          {/* SCREEN 1: Pilih Kategori (Easy to Use) */}
          <div
            style={{
              minWidth: '100%',
              height: '100%',
              padding: 16,
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              position: 'relative',
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 900, color: BrandColors.textPrimary }}>
              Pilih Kategori
            </div>
            <div style={{ fontSize: 11, fontWeight: 600, color: BrandColors.textSecondary }}>
              Cukup 1 tap, langsung lanjut
            </div>

            {(
              [
                { label: 'UI/UX Design', icon: 'palette', primary: true },
                { label: 'Business Case', icon: 'compass', primary: false },
                { label: 'Web App', icon: 'layout', primary: false },
              ] as const
            ).map((item) => {
              const active = item.primary && isCatSelected;
              return (
                <div
                  key={item.label}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 14,
                    backgroundColor: active ? '#FFF7ED' : '#FFFFFF',
                    border: `2px solid ${active ? BrandColors.orange : '#E2E8F0'}`,
                    boxShadow: active
                      ? '0 10px 20px -6px rgba(255, 153, 0, 0.35)'
                      : '0 2px 6px rgba(15, 23, 42, 0.04)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transform: item.primary ? `scale(${chipScaleX}, ${chipScaleY})` : 'scale(1)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 9,
                        backgroundColor: active ? BrandColors.orange : '#F1F5F9',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <VectorIcon
                        name={item.icon}
                        size={16}
                        color={active ? '#FFFFFF' : '#64748B'}
                      />
                    </div>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 800,
                        color: active ? BrandColors.orangeDark : BrandColors.textPrimary,
                      }}
                    >
                      {item.label}
                    </span>
                  </div>
                  {active && (
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 900,
                        color: '#15803D',
                        backgroundColor: '#DCFCE7',
                        padding: '2px 7px',
                        borderRadius: 99,
                      }}
                    >
                      ✓
                    </span>
                  )}
                </div>
              );
            })}

            {/* Positive sparkle feedback on selection */}
            {isCatSelected && (
              <div
                style={{
                  position: 'absolute',
                  top: 64,
                  right: 14,
                  transform: `scale(${interpolate(clickLocal, [0, 8, 18], [0, 1.2, 1], CLAMP)}) rotate(${
                    clickLocal * 4
                  }deg)`,
                }}
              >
                <SparkleStarSvg size={24} color={BrandColors.orange} />
              </div>
            )}

            {/* Animated Cursor effortlessly finding "UI/UX Design" */}
            {showCursor && (
              <div
                style={{
                  position: 'absolute',
                  left: interpolate(cursorGlide, [0, 1], [210, 142], CLAMP),
                  top:
                    interpolate(cursorGlide, [0, 1], [240, 102], CLAMP) -
                    Math.sin(cursorGlide * Math.PI) * 20,
                  opacity: Math.min(1, cursorGlide * 2.5) * (1 - cursorFadeOut),
                  transform: `scale(${0.95 * cursorPress})`,
                  transformOrigin: '4px 4px',
                  zIndex: 20,
                  filter: 'drop-shadow(0 5px 10px rgba(15, 23, 42, 0.3))',
                }}
              >
                <CursorPointerSvg color="#0F172A" />
              </div>
            )}
          </div>

          {/* SCREEN 2: Isi 1 Form (Tanpa Bingung) */}
          <div
            style={{
              minWidth: '100%',
              height: '100%',
              padding: 16,
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 900, color: BrandColors.textPrimary }}>
              Isi 1 Form Singkat
            </div>
            <div
              style={{
                padding: 14,
                borderRadius: 14,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${formDone ? '#22C55E' : BrandColors.primary}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 700, color: '#64748B' }}>Nama Tim</span>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  color: BrandColors.textPrimary,
                  minHeight: 20,
                }}
              >
                {typedText.slice(0, visibleChars)}
                {!formDone && frame >= cues.step2 + 10 && (
                  <span style={{ color: BrandColors.orange }}>|</span>
                )}
              </div>
            </div>

            <div
              style={{
                padding: '10px 12px',
                borderRadius: 12,
                backgroundColor: '#EFF6FF',
                border: '1.5px solid #BFDBFE',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 12,
                fontWeight: 700,
                color: BrandColors.primaryDark,
              }}
            >
              <VectorIcon name="sparkle" size={16} color={BrandColors.primary} />
              <span>Otomatis tervalidasi!</span>
            </div>

            <div
              style={{
                marginTop: 'auto',
                padding: '12px 14px',
                borderRadius: 12,
                backgroundColor: formDone ? BrandColors.orange : '#CBD5E1',
                color: '#FFFFFF',
                fontSize: 14,
                fontWeight: 900,
                textAlign: 'center',
              }}
            >
              {formDone ? 'Kirim Sekarang →' : 'Mengisi...'}
            </div>
          </div>

          {/* SCREEN 3: Selesai & Sukses (User Experience Victory) */}
          <div
            style={{
              minWidth: '100%',
              height: '100%',
              padding: 18,
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              textAlign: 'center',
              background: 'linear-gradient(180deg, #F0FDF4 0%, #FFFFFF 100%)',
            }}
          >
            {/* Animated Success Checkmark Circle */}
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: '50%',
                backgroundColor: '#22C55E',
                boxShadow: '0 14px 28px -6px rgba(34, 197, 94, 0.45), 0 0 0 10px rgba(34, 197, 94, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${checkPop})`,
              }}
            >
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 13l4 4L19 7"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - checkDrawP}
                />
              </svg>
            </div>

            <div style={{ fontSize: 18, fontWeight: 900, color: '#14532D' }}>
              Berhasil Terdaftar!
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#475569', lineHeight: 1.4 }}>
              Tanpa ribet, tujuan langsung tercapai dalam 3 langkah.
            </div>
            <div
              style={{
                marginTop: 4,
                padding: '6px 14px',
                borderRadius: 99,
                backgroundColor: '#DCFCE7',
                color: '#15803D',
                fontSize: 12,
                fontWeight: 900,
              }}
            >
              Great UX ✨
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// Right Column: Expressive 3-Step Adventure Journey Cards + Path
// ─────────────────────────────────────────────────────────────

const AdventureStepCard: React.FC<{
  step: string;
  title: string;
  sub: string;
  chip: string;
  icon: VectorIconName;
  index: number;
  reached: boolean;
  completed: boolean;
  enterSpring: number;
  hitLocal: number;
  isLast: boolean;
}> = ({
  step,
  title,
  sub,
  chip,
  icon,
  index,
  reached,
  completed,
  enterSpring,
  hitLocal,
  isLast,
}) => {
  // Squash & stretch pop when the traveler hits this step
  const hitScaleX =
    reached && hitLocal >= 0 && hitLocal <= 14
      ? interpolate(hitLocal, [0, 3, 8, 14], [0.97, 1.05, 0.985, 1], CLAMP)
      : 1;
  const hitScaleY =
    reached && hitLocal >= 0 && hitLocal <= 14
      ? interpolate(hitLocal, [0, 3, 8, 14], [1.03, 0.94, 1.02, 1], CLAMP)
      : 1;

  const isSuccess = isLast && reached;
  const accentColor = isSuccess ? '#16A34A' : BrandColors.orange;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: CARD_H,
        padding: '16px 22px',
        boxSizing: 'border-box',
        borderRadius: 22,
        backgroundColor: reached ? '#FFFFFF' : 'rgba(255, 255, 255, 0.72)',
        border: `2.5px solid ${reached ? accentColor : '#FDE68A'}`,
        boxShadow: reached
          ? isSuccess
            ? '0 16px 32px -8px rgba(34, 197, 94, 0.28), 0 0 0 4px rgba(34, 197, 94, 0.14)'
            : '0 14px 28px -8px rgba(255, 153, 0, 0.24)'
          : 'none',
        transform: `translate3d(${(1 - enterSpring) * 42}px, 0, 0) scale(${
          (0.92 + 0.08 * enterSpring) * hitScaleX
        }, ${(0.92 + 0.08 * enterSpring) * hitScaleY})`,
        opacity: Math.min(1, enterSpring * 1.3),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 14,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, minWidth: 0 }}>
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: 16,
            backgroundColor: isSuccess ? '#DCFCE7' : reached ? '#FFEDD5' : '#F1F5F9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <VectorIcon
            name={icon}
            size={28}
            color={reached ? accentColor : '#94A3B8'}
          />
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
            <span
              style={{
                fontSize: 13,
                fontWeight: 900,
                color: reached ? accentColor : '#94A3B8',
                textTransform: 'uppercase',
                letterSpacing: 0.6,
              }}
            >
              {step}
            </span>
            {reached && (
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  color: isSuccess ? '#15803D' : BrandColors.orangeDark,
                  backgroundColor: isSuccess ? '#DCFCE7' : '#FEF3C7',
                  padding: '2px 9px',
                  borderRadius: 99,
                }}
              >
                {chip}
              </span>
            )}
          </div>
          <div
            style={{
              fontSize: 27,
              fontWeight: 900,
              color: BrandColors.textPrimary,
              lineHeight: 1.15,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: BrandColors.textSecondary,
              marginTop: 2,
            }}
          >
            {sub}
          </div>
        </div>
      </div>

      {/* Step status badge (number -> checkmark when completed or final reached) */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 14,
          backgroundColor: completed || isSuccess ? '#22C55E' : reached ? BrandColors.orange : '#F1F5F9',
          color: reached ? '#FFFFFF' : '#94A3B8',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 900,
          fontSize: 21,
          flexShrink: 0,
          boxShadow: reached ? '0 6px 14px -4px rgba(15, 23, 42, 0.2)' : 'none',
        }}
      >
        {completed || isSuccess ? '✓' : index + 1}
      </div>

      {/* Sparkle pop when step is reached */}
      {reached && hitLocal >= 0 && hitLocal < 28 && (
        <div
          style={{
            position: 'absolute',
            top: -12,
            right: -10,
            transform: `scale(${interpolate(hitLocal, [0, 8, 26], [0, 1.15, 0], CLAMP)}) rotate(${
              hitLocal * 6
            }deg)`,
            pointerEvents: 'none',
          }}
        >
          <SparkleStarSvg size={26} color={accentColor} />
        </div>
      )}
    </div>
  );
};

const UxAdventureJourney: React.FC<{
  frame: number;
  fps: number;
  cues: Cues;
}> = ({ frame, fps, cues }) => {
  // Smooth expressive traveler Y from Step 1 center -> Step 2 center -> Step 3 center
  const travelP1 = progress(frame, cues.flowStart + 24, cues.step2 - (cues.flowStart + 24), EASE_IN_OUT);
  const travelP2 = progress(frame, cues.step2 + 20, cues.step3 - (cues.step2 + 20), EASE_IN_OUT);
  const travelerY = (travelP1 + travelP2) * STEP_TRAVEL;
  const totalTrackLen = STEP_TRAVEL * 2;
  const trackFillH = Math.min(totalTrackLen, travelerY);

  const travelerScale =
    frame >= cues.flowStart
      ? 1 + Math.sin((frame - cues.flowStart) * 0.18) * 0.08
      : 0;
  const reachedGoal = frame >= cues.step3;

  return (
    <div
      style={{
        position: 'relative',
        flex: 1,
        height: JOURNEY_HEIGHT,
        paddingLeft: JOURNEY_LANE,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: STEP_GAP,
      }}
    >
      {/* Vertical Adventure Track Rail + Glowing Progress Fill */}
      <div
        style={{
          position: 'absolute',
          left: 22,
          top: CARD_H / 2,
          width: 6,
          height: totalTrackLen,
          borderRadius: 99,
          backgroundColor: '#FDE68A',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 22,
          top: CARD_H / 2,
          width: 6,
          height: trackFillH,
          borderRadius: 99,
          background: reachedGoal
            ? `linear-gradient(180deg, ${BrandColors.orange} 0%, #22C55E 100%)`
            : BrandColors.orange,
          boxShadow: '0 0 12px rgba(255, 153, 0, 0.5)',
        }}
      />

      {/* Expressive Moving Traveler Indicator (Compass/Star Capsule + Pulse Ring) */}
      {frame >= cues.flowStart && (
        <div
          style={{
            position: 'absolute',
            left: 7,
            top: CARD_H / 2 - 18 + travelerY,
            width: 36,
            height: 36,
            borderRadius: '50%',
            backgroundColor: reachedGoal ? '#22C55E' : BrandColors.orange,
            border: '3.5px solid #FFFFFF',
            boxShadow: reachedGoal
              ? '0 0 0 6px rgba(34, 197, 94, 0.22), 0 8px 18px rgba(34, 197, 94, 0.45)'
              : '0 0 0 6px rgba(255, 153, 0, 0.22), 0 8px 18px rgba(255, 153, 0, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${travelerScale})`,
            zIndex: 30,
          }}
        >
          <VectorIcon
            name={reachedGoal ? 'smile' : 'compass'}
            size={18}
            color="#FFFFFF"
            strokeWidth={2.5}
          />
        </div>
      )}

      {/* 3 Journey Step Cards */}
      {UX_JOURNEY_STEPS.map((scr, idx) => {
        const activeAt = cues[scr.cue];
        const nextCue = idx === 0 ? cues.step2 : idx === 1 ? cues.step3 : Infinity;
        const enterSpring = spring({
          frame: Math.max(0, frame - (20 + idx * 7)),
          fps,
          config: { damping: 13, stiffness: 180, mass: 0.75 },
        });
        const isLast = idx === UX_JOURNEY_STEPS.length - 1;

        return (
          <AdventureStepCard
            key={scr.step}
            step={scr.step}
            title={scr.title}
            sub={scr.sub}
            chip={scr.chip}
            icon={scr.icon}
            index={idx}
            reached={frame >= activeAt}
            completed={frame >= nextCue}
            enterSpring={enterSpring}
            hitLocal={frame - activeAt}
            isLast={isLast}
          />
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// Deterministic Confetti Burst on User Experience Victory
// ─────────────────────────────────────────────────────────────

const SuccessConfettiBurst: React.FC<{ frame: number; startFrame: number }> = ({
  frame,
  startFrame,
}) => {
  const local = frame - startFrame;
  if (local < 0 || local > 68) return null;
  const p = progress(frame, startFrame, 56, EASE_OUT);
  const fade = 1 - progress(frame, startFrame + 38, 22, EASE_IN_OUT);

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '62%',
        pointerEvents: 'none',
        zIndex: 45,
      }}
    >
      {CONFETTI_PIECES.map((c, idx) => {
        const x = c.dx * p;
        const y = c.dy * p + p * p * 110; // parabolic gravity arc
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              width: c.w,
              height: c.h,
              borderRadius: c.round ? '50%' : 3,
              backgroundColor: c.color,
              transform: `translate3d(${x}px, ${y}px, 0) rotate(${c.rot * p}deg) scale(${
                0.7 + (1 - p) * 0.4
              })`,
              opacity: fade,
            }}
          />
        );
      })}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// Main Scene04Ux Component
// ─────────────────────────────────────────────────────────────

export const Scene04Ux: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { duration, cues } = UIUX_SCENES.scene04Ux;

  const closingStart = 265;
  const isClosing = frame >= closingStart;
  const isSuccess = frame >= cues.step3;
  const activeUxKeyword = getActiveKeyword(frame, UX_KEYWORDS, cues, closingStart);

  // Calm, purposeful camera movement tracking the 3-step adventure
  const camFrames = [
    0,
    cues.flowStart - 16,
    cues.flowStart + 14,
    cues.step2 + 12,
    cues.step3 + 12,
    closingStart,
    duration - 16,
  ];
  const camera = smoothCameraPath(
    frame,
    (f) => ({
      focusX: 540,
      focusY: track(f, {
        frames: camFrames,
        values: [960, 960, 905, 925, 945, 960, 960],
      }),
      zoom: track(f, {
        frames: camFrames,
        values: [1.0, 1.0, 1.08, 1.11, 1.11, 1.0, 1.0],
      }),
    }),
    duration - 1,
    12,
  );

  // Subtle counter-parallax for backdrop doodles
  const parallaxX = (540 - camera.focusX) * 0.4;
  const parallaxY = (960 - camera.focusY) * 0.25;

  // Mini smartphone gentle ambient float after entrance
  const phoneFloatY = Math.sin(frame * 0.065) * 6;

  // Cat reactions across the adventure + proud celebration on success & closing
  const successPop = isSuccess
    ? spring({
        frame: Math.max(0, frame - cues.step3),
        fps,
        config: { damping: 10, stiffness: 190, mass: 0.72 },
      })
    : 0;

  const step2Bounce =
    frame >= cues.step2
      ? Math.sin(progress(frame, cues.step2, 14) * Math.PI) * -9
      : 0;

  const catReactY =
    track(frame, {
      frames: [0, cues.hlEasyToUse, cues.step2, cues.step3, closingStart],
      values: [0, -5, -7, -10, -8],
    }) + step2Bounce;

  const catReactTilt = track(frame, {
    frames: [0, cues.hlEasyToUse, cues.step2, cues.step3, closingStart],
    values: [3, 5, -2, 5, 4],
  });

  const catBadge =
    isClosing || isSuccess
      ? 'Tujuan Tercapai! 🎉'
      : activeUxKeyword === 'User Journey'
      ? 'Lancar Tanpa Bingung 🚀'
      : activeUxKeyword === 'Easy to Use'
      ? 'Mudah Dipahami ✨'
      : 'Pengguna App';

  return (
    <AbsoluteFill
      style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        overflow: 'hidden',
        backgroundColor: UX_THEME.bg,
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
          <ExtendedBackground color={UX_THEME.bg} />
          <AdventureBackdrop frame={frame} parallaxX={parallaxX} parallaxY={parallaxY} />

          <FullPanel theme={UX_THEME}>
            {/* PanelHeader di kiri + Reactive CatSticker di kanan */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                maxWidth: 940,
                gap: 24,
              }}
            >
              <PanelHeader
                icon="compass"
                title={['User', 'Experience']}
                theme={UX_THEME}
              />

              <div
                style={{
                  position: 'relative',
                  flexShrink: 0,
                  transform: `translateY(${catReactY}px) scale(${1 + successPop * 0.07})`,
                }}
              >
                <CatSticker
                  pose="hp"
                  size={250}
                  startFrame={cues.catIn}
                  tiltDeg={catReactTilt}
                  badge={catBadge}
                />

                {/* Celebration sparkles around CatSticker on Success / Closing */}
                {isSuccess && (
                  <>
                    <div
                      style={{
                        position: 'absolute',
                        top: 8,
                        left: -24,
                        transform: `scale(${successPop}) rotate(${(frame - cues.step3) * 4}deg)`,
                      }}
                    >
                      <SparkleStarSvg size={32} color={BrandColors.orange} />
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        top: 24,
                        right: -24,
                        transform: `scale(${successPop * 0.85}) rotate(${-(frame - cues.step3) * 3.5}deg)`,
                      }}
                    >
                      <SparkleStarSvg size={26} color="#22C55E" />
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* User Journey Adventure Stage: Live Mini Phone (Left) + 3-Step Path (Right) */}
            <div
              style={{
                marginTop: 44,
                position: 'relative',
                width: '100%',
                maxWidth: 940,
                display: 'flex',
                alignItems: 'center',
                gap: 28,
              }}
            >
              {/* Left: Pop-up Floating Mini Smartphone */}
              <div
                style={{
                  flexShrink: 0,
                  transform: `translateY(${phoneFloatY}px)`,
                }}
              >
                <PhoneMockup
                  width={296}
                  height={556}
                  startFrame={18}
                  maskRevealStart={24}
                  accentColor={isSuccess ? '#22C55E' : BrandColors.orange}
                  screenBackground="#FFFFFF"
                >
                  {({ safeBottom }) => (
                    <MiniAdventurePhoneScreen
                      frame={frame}
                      fps={fps}
                      cues={cues}
                      bottomInset={safeBottom}
                    />
                  )}
                </PhoneMockup>
              </div>

              {/* Right: Expressive 3-Step Adventure Journey */}
              <UxAdventureJourney frame={frame} fps={fps} cues={cues} />

              {/* Celebratory Confetti Burst when reaching Step 3 */}
              <SuccessConfettiBurst frame={frame} startFrame={cues.step3 + 6} />
            </div>

            {/* Keyword Pills (all 3 light up at Closing to summarize completed UX) */}
            <div
              style={{
                marginTop: 38,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                width: '100%',
                maxWidth: 820,
              }}
            >
              {UX_KEYWORDS.map(({ label }, idx) => (
                <KeywordPill
                  key={label}
                  label={label}
                  icon={<VectorIcon name={UX_KEYWORD_ICONS[label]} size={24} />}
                  theme={UX_THEME}
                  isLit={activeUxKeyword === label || isClosing}
                  appear={progress(frame, 30 + idx * 5, 12)}
                />
              ))}
            </div>
          </FullPanel>
        </CameraController>
      </SceneTransition>
    </AbsoluteFill>
  );
};
