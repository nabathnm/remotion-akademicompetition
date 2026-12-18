import React from 'react';
import { AbsoluteFill, interpolate, interpolateColors, useCurrentFrame } from 'remotion';
import { BrandColors } from '../../styles/colors';
import { CameraController } from '../../components/CameraController';
import { CreamCollageBackground } from '../../components/CreamCollageBackground';
import { PhoneMockup } from '../../components/PhoneMockup';
import { CatSticker } from '../../components/CatSticker';
import { SpeechBubble } from '../../components/SpeechBubble';
import { AnimatedHeadline } from '../../components/AnimatedText';
import { SceneTransition } from '../../components/SceneTransition';
import { CLAMP, EASE_IN_OUT, progress, smoothCameraPath } from '../../utils/animations';
import { UIUX_SCENES } from '../../utils/timing';
import { HookPhoneScreen } from './HookPhoneScreen';

/**
 * SCENE 1 — HOOK (0–9.0 detik / 0–270 frame)
 * Fase 1 (0–130f): Kamera zoom-in fokus pada simulasi proses UI/UX yang buruk & membingungkan.
 * Fase 2 (130–175f): Kamera zoom-out ke full layar, mockup HP bergeser ke kiri & stiker kucing + bubble muncul di kanan.
 * Fase 3 (175–270f): Muncul tampilan bersih ("Bisa lebih simpel deh!").
 */
export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { duration, cues } = UIUX_SCENES.scene01Hook;

  // 1. Camera choreography:
  //    Zoomed-in tracking descending along bad UI taps (0–130) -> smooth zoom out to full canvas (130–162)
  const camera = smoothCameraPath(
    frame,
    (f) => {
      const trackTapY = interpolate(
        f,
        [0, cues.badStep1Tap, cues.badStep2Tap, cues.badStep3Error],
        [740, 740, 740, 740],
        { ...CLAMP, easing: EASE_IN_OUT },
      );
      const trackZoomIn = interpolate(
        f,
        [0, cues.badStep2Tap, cues.badStep3Error],
        [1.48, 1.56, 1.60],
        { ...CLAMP, easing: EASE_IN_OUT },
      );
      const zOut = interpolate(
        f,
        [cues.zoomOutStart, cues.zoomOutStart + 32],
        [0, 0.75],
        { ...CLAMP, easing: EASE_IN_OUT },
      );

      return {
        focusX: 540,
        focusY: interpolate(zOut, [0, 1], [trackTapY, 890], CLAMP),
        zoom: interpolate(zOut, [0, 1], [trackZoomIn, 1.0], CLAMP),
      };
    },
    duration - 1,
    6,
  );

  const tap3Active = frame >= cues.badStep3Error;

  // Subtle frustrated screen shake when step 3 throws an error
  const shakeT = Math.max(0, frame - cues.badStep3Error);
  const errorShakeX =
    tap3Active && shakeT < 16
      ? Math.sin(shakeT * 1.9) * 8 * Math.exp(-shakeT / 6)
      : 0;

  const ideaActive = frame >= cues.lightbulbIdea;
  const simpleOverlayP = progress(frame, cues.lightbulbIdea + 6, 18);

  // Topbar mockup (status bar background & theme) mengikuti warna header/isi mockup
  const topbarBgColor = ideaActive
    ? interpolateColors(simpleOverlayP, [0.85, 1], ['#1565C0', '#F8FAFF'])
    : '#1565C0';
  const topbarTheme = ideaActive && simpleOverlayP >= 0.92 ? 'dark' : 'light';

  // Saat zoom out, geser mockup HP ke kiri agar stiker kucing + bubble tampil di kanan
  const phoneShiftX = interpolate(
    frame,
    [cues.zoomOutStart, cues.zoomOutStart + 32],
    [0, -170],
    { ...CLAMP, easing: EASE_IN_OUT },
  );

  // Saat zoom out, turunkan konten bawah (mockup + kucing) agar gap dengan title lebih lega
  const contentShiftY = interpolate(
    frame,
    [cues.zoomOutStart, cues.zoomOutStart + 32],
    [0, 30],
    { ...CLAMP, easing: EASE_IN_OUT },
  );

  return (
    <AbsoluteFill style={{ fontFamily: 'system-ui, -apple-system, sans-serif', overflow: 'hidden' }}>
      <CreamCollageBackground globalFrame={frame} />

      <SceneTransition
        durationInFrames={duration}
        enterMode="none"
        exitMode="zoom"
        exitDuration={16}
      >
        <CameraController
          focusX={camera.focusX}
          focusY={camera.focusY}
          zoom={camera.zoom}
        >
          <div
            style={{
              position: 'absolute',
              top: 250,
              left: 72,
              right: 72,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <AnimatedHeadline
              lines={['Buka Aplikasi,', 'Tapi Bikin Pusing?']}
              startFrame={cues.badStep1Tap}
              stagger={7}
              fontSize={56}
              highlightWord="Pusing?"
              highlightColor={BrandColors.orange}
            />
          </div>

          {/* Smartphone Mockup — Fokus tengah saat close-up, geser ke kiri & turun saat zoom out */}
          <div
            style={{
              position: 'absolute',
              top: 410,
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'center',
              transform: `translate(${phoneShiftX + errorShakeX}px, ${contentShiftY}px)`,
            }}
          >
            <PhoneMockup
              width={450}
              height={820}
              startFrame={cues.phoneIn}
              accentColor={ideaActive ? BrandColors.primary : '#EF4444'}
              screenBackground={topbarBgColor}
              statusBarTheme={topbarTheme}
            >
              <HookPhoneScreen
                frame={frame}
                cues={cues}
                ideaActive={ideaActive}
                simpleOverlayP={simpleOverlayP}
              />
            </PhoneMockup>
          </div>

          {/* Stiker Kucing Bingung + Bubble Chat dalam satu container sejajar di kanan mockup */}
          <div
            style={{
              position: 'absolute',
              top: 690,
              right: 140,
              zIndex: 35,
              transform: `translateY(${contentShiftY}px)`,
            }}
          >
            <SpeechBubble
              text="Kok ribet ya?"
              startFrame={cues.bubbleIn}
              exitFrame={cues.lightbulbIdea - 5}
              exitDuration={12}
              tailSide="bottom-right"
              variant="pastel-yellow"
              fontSize={32}
              maxWidth={380}
              style={{ position: 'absolute', bottom: 315, right: 10, zIndex: 40 }}
            />

            <SpeechBubble
              text="Bisa lebih simpel deh!"
              startFrame={cues.lightbulbIdea}
              tailSide="bottom-right"
              variant="orange"
              fontSize={32}
              maxWidth={400}
              style={{ position: 'absolute', bottom: 315, right: 10, zIndex: 41 }}
            />

            <CatSticker
              pose="bingung"
              size={290}
              startFrame={cues.confusedCatIn}
              tiltDeg={3}
            />
          </div>
        </CameraController>
      </SceneTransition>
    </AbsoluteFill>
  );
};
