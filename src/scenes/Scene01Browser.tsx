import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

import { CameraController } from '../components/CameraController';
import { BrowserWindow } from '../components/BrowserWindow';
import { Cursor } from '../components/Cursor';
import { TypingText } from '../components/TypingText';
import { CompetitionUniverseBackground } from '../components/CompetitionUniverseBackground';
import { AnimatedBadge } from '../components/AnimatedBadge';
import { GrandLogo } from '../components/GrandLogo';

import { BrandColors } from '../styles/colors';
import { WavyUnderlineSvg } from '../svg';
import { BROWSER_DEFAULTS, VIDEO_CONFIG } from '../constants';

import {
  WORLD_COORDINATES,
  getCursorState,
} from '../utils/cameraTimeline';
import { getSmoothedCameraState } from '../utils/smoothCamera';
import { getDualSideBounce } from '../utils/bounceMotion';

export interface Scene01BrowserProps {
  url?: string;
  showGrandLogo?: boolean;
  showCornerStars?: boolean;
}

const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

const FONT_STACK =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

/**
 * Seluruh timing scene dikumpulkan di satu tempat (240 frame)
 * supaya mudah di-tweak tanpa mencari angka di dalam JSX.
 */
const T = {
  headlineFadeOut: [70, 95] as const,
  badge1: { in: 45, out: [95, 120] as const },
  badge2: { in: 75, out: [115, 136] as const },
  browserIn: 105,
  click: 136,
  caretStart: 138,
  typeStart: 145,
  typeDuration: 55,
  enterBadge: 204,
  enterPress: [222, 226] as const,
  addressBarDone: 228,
};

interface WordItem {
  text: string;
  startFrame: number;
  isHighlight?: boolean;
}

const LINE_1_WORDS: WordItem[] = [
  { text: 'Akses', startFrame: 4 },
  { text: 'panduan', startFrame: 9 },
  { text: 'terarah', startFrame: 15, isHighlight: true },
];

const LINE_2_WORDS: WordItem[] = [
  { text: 'dari', startFrame: 22 },
  { text: 'kurasi', startFrame: 26 },
  { text: 'lomba', startFrame: 30 },
  { text: 'hingga', startFrame: 34 },
  { text: 'mentoring', startFrame: 38 },
];

/**
 * Kata dengan reveal spring + garis bawah yang "digambar" untuk kata highlight.
 */
const AnimatedWord: React.FC<{
  item: WordItem;
  currentFrame: number;
  fps: number;
}> = ({ item, currentFrame, fps }) => {
  const local = currentFrame - item.startFrame;
  const isStarted = local >= 0;

  const wordSpring = spring({
    frame: Math.max(0, local),
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 180 },
  });

  const scale = isStarted ? interpolate(wordSpring, [0, 1], [0.65, 1], clamp) : 0.65;
  const translateY = isStarted ? interpolate(wordSpring, [0, 1], [14, 0], clamp) : 14;
  const opacity = isStarted ? interpolate(local, [0, 2], [0, 1], clamp) : 0;
  const blur = isStarted ? interpolate(local, [0, 6], [4, 0], clamp) : 4;

  // Garis bawah digambar setelah kata muncul (delay 6 frame, durasi 14 frame)
  const underlineProgress = interpolate(local, [6, 20], [0, 1], clamp);
  // Kilau kecil melintas setelah garis selesai
  const glintX = interpolate(local, [20, 34], [-10, 106], clamp);
  const glintOpacity = interpolate(local, [20, 24, 30, 34], [0, 1, 1, 0], clamp);

  return (
    <span
      style={{
        display: 'inline-block',
        marginRight: 11,
        opacity,
        filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformOrigin: '50% 60%',
        color: item.isHighlight ? BrandColors.orange : BrandColors.textPrimary,
        fontWeight: item.isHighlight ? 900 : 800,
        position: 'relative',
        textShadow: item.isHighlight
          ? '0 3px 16px rgba(255, 153, 0, 0.4)'
          : undefined,
      }}
    >
      {item.text}
      {item.isHighlight && isStarted && (
        <>
          <WavyUnderlineSvg
            progress={underlineProgress}
            color={BrandColors.orange}
            width="100%"
            height={8}
            strokeWidth={3.2}
            style={{ position: 'absolute', bottom: -5, left: 0 }}
          />
          <span
            style={{
              position: 'absolute',
              bottom: -3,
              left: `${glintX}%`,
              width: 5,
              height: 5,
              borderRadius: '50%',
              backgroundColor: '#fff',
              opacity: glintOpacity,
              pointerEvents: 'none',
              transform: 'translateX(-50%)',
            }}
          />
        </>
      )}
    </span>
  );
};

export const Scene01Browser: React.FC<Scene01BrowserProps> = ({
  url = BROWSER_DEFAULTS.url,
  showGrandLogo = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --------------------------------------------------
  // 1. Camera & Cursor
  // --------------------------------------------------
  const camera = getSmoothedCameraState(frame, { radius: 10, lastFrame: 239 });
  const cursor = getCursorState(frame);

  // --------------------------------------------------
  // 2. Headline entrance & exit (fade + naik + sedikit blur)
  // --------------------------------------------------
  const headlineEnter = interpolate(frame, [0, 10], [0, 1], clamp);
  const headlineExit = interpolate(
    frame,
    [T.headlineFadeOut[0], T.headlineFadeOut[1]],
    [0, 1],
    clamp,
  );
  const headlineOpacity = headlineEnter * (1 - headlineExit);
  const headlineLift = (1 - headlineEnter) * 18 - 24 * headlineExit;
  const headlineBlur = 6 * headlineExit;

  // --------------------------------------------------
  // 3. Browser entrance (non-linear dual-side bounce)
  // --------------------------------------------------
  const browserBounce = getDualSideBounce({
    frame,
    fps,
    startFrame: T.browserIn,
    startY: 360,
    sideStagger: 3.5,
    stiffness: 175,
    damping: 9.5,
    mass: 0.65,
    tiltFactor: 0.032,
    maxTiltDeg: 3.5,
    squashIntensity: 0.35,
    startScale: 0.92,
  });
  const browserTranslateY = browserBounce.translateY;
  const browserOpacity = interpolate(frame, [T.browserIn, T.browserIn + 5], [0, 1], clamp);
  const browserScale = 1;

  // --------------------------------------------------
  // 4. Address bar & Enter states
  // --------------------------------------------------
  const isAddressBarClick = frame >= T.click && frame <= T.click + 3;
  const isAddressBarActive = frame >= T.click;
  const showEnterBadge = frame >= T.enterBadge;
  const isEnterPressed = frame >= T.enterPress[0] && frame <= T.enterPress[1];
  const isAddressBarSubmitted = frame >= T.enterPress[0];
  const isEnterHovered = frame >= 218 && frame < T.enterPress[0];
  const showTextCaret = frame >= T.caretStart && frame < T.enterPress[1];

  // Entrance spring for Enter button when it first pops up (frame 204)
  const enterBadgeEntrance = spring({
    frame: Math.max(0, frame - T.enterBadge),
    fps,
    config: { damping: 14, mass: 0.5, stiffness: 180 },
  });
  const enterButtonEntranceScale = interpolate(enterBadgeEntrance, [0, 1], [0.65, 1], clamp);
  const enterButtonOpacity = interpolate(enterBadgeEntrance, [0, 0.4], [0, 1], clamp);

  // Hover spring (smooth lift + scale anticipation when cursor hovers over Enter key)
  const hoverSpring = spring({
    frame: Math.max(0, frame - 218),
    fps,
    config: { damping: 14, mass: 0.4, stiffness: 200 },
  });
  const hoverScale = isEnterHovered ? interpolate(hoverSpring, [0, 1], [1, 1.05], clamp) : 1;
  const hoverTranslateY = isEnterHovered ? interpolate(hoverSpring, [0, 1], [0, -1.5], clamp) : 0;

  // Press & Rebound springs (buttery smooth physical actuation on button itself)
  const pressDown = spring({
    frame: Math.max(0, frame - 221.5),
    fps,
    config: { damping: 14, mass: 0.35, stiffness: 320 },
  });
  const releaseSpring = spring({
    frame: Math.max(0, frame - 224),
    fps,
    config: { damping: 11, mass: 0.45, stiffness: 200 },
  });

  let enterButtonScale = enterButtonEntranceScale * hoverScale;
  let enterButtonTranslateY = hoverTranslateY;
  let enterArrowTranslateX = 0;

  if (frame >= 221.5 && frame < 224) {
    // Sinking down
    enterButtonScale = interpolate(pressDown, [0, 1], [1.05, 0.82], clamp);
    enterButtonTranslateY = interpolate(pressDown, [0, 1], [-1.5, 2.8], clamp);
    enterArrowTranslateX = interpolate(pressDown, [0, 1], [0, -2.5], clamp);
  } else if (frame >= 224 && frame <= 234) {
    // Rebounding back up with spring overshoot and settle
    enterButtonScale = interpolate(releaseSpring, [0, 1], [0.82, 1.0], clamp);
    enterButtonTranslateY = interpolate(releaseSpring, [0, 1], [2.8, 0], clamp);
    enterArrowTranslateX = interpolate(releaseSpring, [0, 1], [-2.5, 0], clamp);
  }

  // Ripple wave progress: expands smoothly
  const enterRippleProgress = interpolate(
    frame,
    [T.enterPress[0], T.enterPress[0] + 12],
    [0, 1],
    clamp,
  );

  // Loading progress bar in address bar after submission
  const loadingProgress = isAddressBarSubmitted
    ? interpolate(frame, [T.enterPress[0], 240], [0, 0.52], {
        ...clamp,
        easing: (t) => Math.sin((t * Math.PI) / 2),
      })
    : 0;

  // Address bar tactile shock
  const addressBarScale =
    frame >= T.click && frame <= T.click + 3
      ? interpolate(frame, [T.click, T.click + 1.5, T.click + 3], [1, 0.985, 1], clamp)
      : frame >= T.enterPress[0] && frame <= T.enterPress[0] + 5
      ? interpolate(
          frame,
          [T.enterPress[0], T.enterPress[0] + 2, T.enterPress[0] + 5],
          [1, 0.986, 1],
          clamp,
        )
      : 1;

  // Glow di belakang browser: berdenyut halus saat bar aktif, "pop" saat Enter
  const activePulse = isAddressBarActive ? 0.85 + 0.15 * Math.sin(frame / 5) : 1;
  const enterBoost = interpolate(
    frame,
    [T.enterPress[0], T.enterPress[1], T.enterPress[1] + 14],
    [0, 1, 0],
    clamp,
  );
  const glowOpacity = browserOpacity * activePulse * (1 + enterBoost * 0.9);
  const glowScaleX = 1 + enterBoost * 0.06;

  const urlContent = (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        whiteSpace: 'nowrap',
      }}
    >
      {frame >= T.caretStart && (
        <span
          style={{
            color: BrandColors.textMuted,
            marginRight: 2,
            fontWeight: 500,
          }}
        >
          https://
        </span>
      )}

      {frame >= T.caretStart ? (
        <TypingText
          text={url}
          startFrame={T.typeStart}
          durationInFrames={T.typeDuration}
          showCaret={showTextCaret}
          caretBlinkRate={8}
          caretColor={BrandColors.primary}
          caretBlinkAfterComplete={frame < T.enterPress[0]}
          textStyle={{
            color: BrandColors.textPrimary,
            fontWeight: 600,
          }}
        />
      ) : (
        <span style={{ color: BrandColors.textMuted, fontSize: 14 }}>
          Search or enter website URL...
        </span>
      )}
    </div>
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BrandColors.canvasBg,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Ambient background (melanjutkan frame global dari Scene 00 tanpa putus) */}
      <CompetitionUniverseBackground
        frame={VIDEO_CONFIG.scene00DurationInFrames + frame}
      />

      {/* Top Right Corner Brand Logo (screen space) */}
      {showGrandLogo && <GrandLogo />}


      {/* Virtual camera (world space) */}
      <CameraController
        focusX={camera.focusX}
        focusY={camera.focusY}
        zoom={camera.zoom}
        screenTargetX={camera.screenTargetX}
        screenTargetY={camera.screenTargetY}
      >
        {/* 1. Headline */}
        {headlineOpacity > 0 && (
          <div
            style={{
              position: 'absolute',
              left: WORLD_COORDINATES.browserLeft,
              top: WORLD_COORDINATES.headlineCenterY - 60,
              width: WORLD_COORDINATES.browserWidth,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              opacity: headlineOpacity,
              transform: `translateY(${headlineLift}px)`,
              filter: headlineBlur > 0.05 ? `blur(${headlineBlur}px)` : undefined,
              transformOrigin: '50% 50%',
              userSelect: 'none',
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: 40,
                fontWeight: 800,
                fontFamily: FONT_STACK,
                lineHeight: 1.35,
                letterSpacing: '-0.03em',
                textAlign: 'center',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                {LINE_1_WORDS.map((item) => (
                  <AnimatedWord key={item.text} item={item} currentFrame={frame} fps={fps} />
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: 6 }}>
                {LINE_2_WORDS.map((item) => (
                  <AnimatedWord key={item.text} item={item} currentFrame={frame} fps={fps} />
                ))}
              </div>
            </h1>
          </div>
        )}

        {/* 2. Badge utama */}
        <AnimatedBadge
          frame={frame}
          fps={fps}
          startFrame={T.badge1.in}
          fadeOut={T.badge1.out}
          top={WORLD_COORDINATES.badge1CenterY - 20}
          emoji="🧭"
          label="Roadmap & Strategi Persiapan"
          variant="colored"
          color="blue"
          entrance="bounceIn"
          exit="floatAway"
          shimmer
        />

        {/* 3. Badge sekunder */}
        <AnimatedBadge
          frame={frame}
          fps={fps}
          startFrame={T.badge2.in}
          fadeOut={T.badge2.out}
          top={WORLD_COORDINATES.badge2CenterY - 18}
          emoji="✨"
          label="100+ Kurasi Lomba Terpercaya"
          variant="colored"
          entrance="bounceIn"
          exit="floatAway"
          shimmer
        />

        {/* 4. Glow di belakang browser */}
        <div
          style={{
            position: 'absolute',
            left: WORLD_COORDINATES.browserLeft - 20,
            top: WORLD_COORDINATES.browserTop - 20,
            width: WORLD_COORDINATES.browserWidth + 40,
            height: 96,
            borderRadius: 30,
            background: `radial-gradient(ellipse at 50% 50%, rgba(5, 83, 198, 0.18) 0%, rgba(255, 153, 0, 0.08) 55%, transparent 80%)`,
            filter: 'blur(16px)',
            pointerEvents: 'none',
            opacity: Math.min(glowOpacity, 1),
            transform: `translateY(${browserTranslateY}px) rotate(${browserBounce.rotateDeg}deg) scaleX(${glowScaleX * browserBounce.scaleX}) scaleY(${browserBounce.scaleY})`,
            transformOrigin: '50% 50%',
          }}
        />

        {/* 5. Browser window */}
        <div
          style={{
            position: 'absolute',
            left: WORLD_COORDINATES.browserLeft,
            top: WORLD_COORDINATES.browserTop,
          }}
        >
          <BrowserWindow
            width={WORLD_COORDINATES.browserWidth}
            scale={browserScale}
            scaleX={browserBounce.scaleX}
            scaleY={browserBounce.scaleY}
            rotate={browserBounce.rotateDeg}
            leftControlsOffsetY={browserBounce.leftSideOffsetY}
            rightControlsOffsetY={browserBounce.rightSideOffsetY}
            opacity={browserOpacity}
            translateY={browserTranslateY}
            hideViewport={true}
            urlContent={urlContent}
            isAddressBarActive={isAddressBarActive}
            addressBarScale={addressBarScale}
            showEnterBadge={showEnterBadge}
            isEnterPressed={isEnterPressed}
            isEnterHovered={isEnterHovered}
            enterButtonScale={enterButtonScale}
            enterButtonOpacity={enterButtonOpacity}
            enterButtonTranslateY={enterButtonTranslateY}
            enterArrowTranslateX={enterArrowTranslateX}
            enterRippleProgress={enterRippleProgress}
            isAddressBarSubmitted={isAddressBarSubmitted}
            loadingProgress={loadingProgress}
          />
        </div>

        {/* 6. Cursor */}
        {cursor.visible && (
          <Cursor
            x={cursor.x}
            y={cursor.y}
            opacity={cursor.opacity}
            scale={cursor.scale}
            isClicking={cursor.isClicking || isAddressBarClick}
            visible={true}
          />
        )}
      </CameraController>
    </AbsoluteFill>
  );
};