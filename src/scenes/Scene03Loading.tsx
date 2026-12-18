import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BrowserWindow } from '../components/BrowserWindow';
import { CameraController } from '../components/CameraController';
import { CompetitionUniverseBackground } from '../components/CompetitionUniverseBackground';
import { Cursor } from '../components/Cursor';
import { LoadingScreen } from '../components/LoadingScreen';
import { BrandColors } from '../styles/colors';
import { BROWSER_DEFAULTS, VIDEO_CONFIG } from '../constants';
import { CAMERA_ZOOM_LEVELS, WORLD_COORDINATES } from '../utils/cameraTimeline';

export interface Scene03LoadingProps {
  /** Target URL displayed on address bar */
  url?: string;
}

const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

const smoothInOut = Easing.bezier(0.65, 0, 0.35, 1);
const easeOutQuart = Easing.bezier(0.22, 1, 0.36, 1);

/**
 * Scene 02 (Component: Scene03Loading): Website Loading
 *
 * Seamlessly picks up from Scene 01's exact final frame:
 * - Camera pulls back smoothly from 1.85x close-up on the Enter button to 1.0x full browser.
 * - Browser window unfolds downward from toolbar-only (56px) to full height (640px).
 * - Background crossfades from CompetitionUniverseBackground to the Loading/Homepage blueprint grid.
 * - Cursor, Enter badge, and submit glow fade out cleanly as LoadingScreen completes and hands off to Scene 03.
 */
export const Scene03Loading: React.FC<Scene03LoadingProps> = ({
  url = BROWSER_DEFAULTS.url,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // ---------------------------------------------------------------------------
  // 1. Layout & Coordinates (Matches Scene 01 WORLD_COORDINATES & Scene 03)
  // ---------------------------------------------------------------------------
  const browserWidth = BROWSER_DEFAULTS.width; // 940
  const browserHeight = BROWSER_DEFAULTS.height; // 640
  const browserLeft = (width - browserWidth) / 2; // 70
  const browserTop = (height - browserHeight) / 2; // 640
  const viewportTargetHeight = browserHeight - BROWSER_DEFAULTS.toolbarHeight; // 584

  // ---------------------------------------------------------------------------
  // 2. Seamless Camera Pull-Back (Frames 0–22)
  //    Matches Scene 01 frame 239 at t=0, settles to 1.0x centered for Scene 03.
  // ---------------------------------------------------------------------------
  const camT = interpolate(frame, [0, 22], [0, 1], {
    ...clamp,
    easing: smoothInOut,
  });

  const focusX = interpolate(camT, [0, 1], [620, width / 2]);
  const focusY = interpolate(
    camT,
    [0, 1],
    [WORLD_COORDINATES.addressBarCenterY, height / 2],
  );
  const zoom = Math.exp(
    interpolate(camT, [0, 1], [Math.log(CAMERA_ZOOM_LEVELS.enterPullBack), 0]),
  );
  const screenTargetX = width / 2;
  const screenTargetY = interpolate(camT, [0, 1], [860, height / 2]);

  // ---------------------------------------------------------------------------
  // 3. Browser Viewport Unfold (56px toolbar -> 640px full window)
  // ---------------------------------------------------------------------------
  const unfoldProgress = interpolate(frame, [0, 22], [0, 1], {
    ...clamp,
    easing: easeOutQuart,
  });
  const currentBrowserHeight = interpolate(
    unfoldProgress,
    [0, 1],
    [BROWSER_DEFAULTS.toolbarHeight, browserHeight],
  );

  // ---------------------------------------------------------------------------
  // 4. Scene 01 -> Scene 02 State Handoff (Glow, Enter Badge, Loading Bar, Cursor)
  // ---------------------------------------------------------------------------
  const bgCrossfade = interpolate(frame, [0, 20], [0, 1], {
    ...clamp,
    easing: smoothInOut,
  });

  const globalFrame =
    VIDEO_CONFIG.scene00DurationInFrames +
    VIDEO_CONFIG.scene01DurationInFrames +
    frame;
  const activePulse = 0.85 + 0.15 * Math.sin(globalFrame / 5);
  const behindGlowOpacity =
    activePulse * interpolate(frame, [0, 18], [1, 0], clamp);

  const submitGlowOpacity = interpolate(frame, [0, 16], [1, 0], clamp);
  const enterButtonOpacity = interpolate(frame, [0, 10], [1, 0], clamp);
  const enterButtonScale = interpolate(frame, [0, 10], [1, 0.72], clamp);
  const addressBarLoadingProgress = interpolate(frame, [0, 12], [0.52, 1], clamp);
  const addressBarLoadingOpacity = interpolate(frame, [10, 18], [1, 0], clamp);

  // Cursor starts at Scene 01's exact end position (750, 668) inside CameraController
  const cursorOpacity = interpolate(frame, [0, 12], [1, 0], clamp);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BrandColors.canvasBg,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Outgoing Scene 01 Ambient Background (crossfades out 1 -> 0) */}
      {bgCrossfade < 1 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 1 - bgCrossfade,
            pointerEvents: 'none',
          }}
        >
          <CompetitionUniverseBackground frame={globalFrame} />
        </div>
      )}

      {/* Incoming Scene 02/03 Background Layer (crossfades in 0 -> 1) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: bgCrossfade,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `
              radial-gradient(circle at 50% 38%, ${BrandColors.primaryGlow} 0%, rgba(5, 83, 198, 0.04) 40%, rgba(255, 255, 255, 0) 70%),
              radial-gradient(circle at 85% 85%, ${BrandColors.orangeGlow} 0%, rgba(255, 255, 255, 0) 55%),
              radial-gradient(circle at 15% 15%, rgba(5, 83, 198, 0.06) 0%, rgba(255, 255, 255, 0) 50%)
            `,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(to right, ${BrandColors.gridLine} 1px, transparent 1px),
              linear-gradient(to bottom, ${BrandColors.gridLine} 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 200,
            background:
              'linear-gradient(180deg, rgba(5, 83, 198, 0.05) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* Virtual Camera pulling back smoothly to 1.0x */}
      <CameraController
        focusX={focusX}
        focusY={focusY}
        zoom={zoom}
        screenTargetX={screenTargetX}
        screenTargetY={screenTargetY}
      >
        {/* Ambient Glow behind toolbar from Scene 01 fading out gently */}
        {behindGlowOpacity > 0 && (
          <div
            style={{
              position: 'absolute',
              left: browserLeft - 20,
              top: browserTop - 20,
              width: browserWidth + 40,
              height: 96,
              borderRadius: 30,
              background: `radial-gradient(ellipse at 50% 50%, rgba(5, 83, 198, 0.18) 0%, rgba(255, 153, 0, 0.08) 55%, transparent 80%)`,
              filter: 'blur(16px)',
              pointerEvents: 'none',
              opacity: behindGlowOpacity,
            }}
          />
        )}

        {/* Center Container for Unfolding Browser Window */}
        <div
          style={{
            position: 'absolute',
            left: browserLeft,
            top: browserTop,
          }}
        >
          <BrowserWindow
            width={browserWidth}
            height={currentBrowserHeight}
            scale={1}
            opacity={1}
            translateY={0}
            url={url}
            isAddressBarActive={false}
            showEnterBadge={enterButtonOpacity > 0}
            enterButtonOpacity={enterButtonOpacity}
            enterButtonScale={enterButtonScale}
            isAddressBarSubmitted={submitGlowOpacity > 0}
            submitGlowOpacity={submitGlowOpacity}
            loadingProgress={addressBarLoadingProgress}
            loadingProgressOpacity={addressBarLoadingOpacity}
          >
            {/* Fixed-height wrapper prevents LoadingScreen from squashing while viewport unfolds */}
            <div
              style={{
                width: '100%',
                height: viewportTargetHeight,
                flexShrink: 0,
              }}
            >
              <LoadingScreen />
            </div>
          </BrowserWindow>
        </div>

        {/* Cursor releasing & fading out from exact Scene 01 end coordinate */}
        {cursorOpacity > 0 && (
          <Cursor
            x={WORLD_COORDINATES.enterButtonCursorX}
            y={WORLD_COORDINATES.enterButtonCursorY}
            opacity={cursorOpacity}
            scale={1.1}
            visible={true}
          />
        )}
      </CameraController>
    </AbsoluteFill>
  );
};
