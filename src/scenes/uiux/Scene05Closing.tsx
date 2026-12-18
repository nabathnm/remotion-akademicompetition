import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { BrandColors } from '../../styles/colors';
import { SparkleStarSvg } from '../../svg';
import { CameraController } from '../../components/CameraController';
import { CreamCollageBackground } from '../../components/CreamCollageBackground';
import { AnimatedHeadline, TypewriterLine } from '../../components/AnimatedText';
import { CatSticker } from '../../components/CatSticker';
import { PhoneMockup } from '../../components/PhoneMockup';
import { FloatingSticker } from '../../components/FloatingSticker';
import { SceneTransition } from '../../components/SceneTransition';
import { CLAMP, EASE_IN_OUT, playfulSpring, smoothCameraPath } from '../../utils/animations';
import { BRAND_ASSETS } from '../../utils/assets';
import { UIUX_SCENES } from '../../utils/timing';
import { FontWeights } from '../../design-system';

/**
 * SCENE 5 — CONCLUSION & CTA (50–60 detik / frame 1500–1800)
 * VO: "Jadi, lomba UI/UX bukan sekadar adu desain paling estetik, tetapi adu kemampuan
 *      dalam menciptakan solusi yang benar-benar dibutuhkan pengguna!
 *      Mau belajar UI/UX lebih lanjut? Yuk, kunjungi web akademicompetition.com!"
 */
export const Scene05Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { start, duration, cues } = UIUX_SCENES.scene05Closing;

  // Gather upper showcase neatly to open space for the CTA card
  const gatherP = interpolate(frame, [cues.gatherToCta, cues.gatherToCta + 24], [0, 1], {
    ...CLAMP,
    easing: EASE_IN_OUT,
  });

  const showcaseScale = interpolate(gatherP, [0, 1], [1, 0.82], CLAMP);
  const showcaseY = interpolate(gatherP, [0, 1], [0, -18], CLAMP);

  const ctaSpring = playfulSpring(frame, fps, cues.ctaCardIn, {
    damping: 13,
    mass: 0.65,
    stiffness: 150,
  });
  const ctaVisible = frame >= cues.ctaCardIn;
  const ctaOpacity = ctaVisible ? interpolate(frame - cues.ctaCardIn, [0, 8], [0, 1], CLAMP) : 0;
  const ctaY = ctaVisible ? interpolate(ctaSpring, [0, 1], [60, 0], CLAMP) : 60;

  const solutionPillSpring = playfulSpring(frame, fps, cues.solutionPillIn, {
    damping: 12,
    mass: 0.6,
    stiffness: 160,
  });
  const solutionPillOpacity =
    frame >= cues.solutionPillIn
      ? interpolate(frame - cues.solutionPillIn, [0, 8], [0, 1], CLAMP) * (1 - gatherP)
      : 0;

  // Kamera menyapu halus antara showcase HP & kucing merayakan -> menyorot pill solusi ->
  // zoom out penuh untuk memperlihatkan end-card & CTA akademicompetition.com dengan jelas.
  const camera = smoothCameraPath(
    frame,
    (f) => {
      const fx = interpolate(
        f,
        [0, 50, 130, 195, 365, 420],
        [540, 445, 650, 540, 540, 540],
        { ...CLAMP, easing: EASE_IN_OUT },
      );
      const fy = interpolate(
        f,
        [0, 50, 130, 210, 365, 420, 485],
        [860, 770, 810, 1020, 1020, 960, 990],
        { ...CLAMP, easing: EASE_IN_OUT },
      );
      const zoom = interpolate(
        f,
        [0, 50, 130, 210, 365, 420, 485],
        [1.0, 1.2, 1.24, 1.12, 1.12, 1.0, 1.04],
        { ...CLAMP, easing: EASE_IN_OUT },
      );
      return { focusX: fx, focusY: fy, zoom };
    },
    duration - 1,
    10,
  );

  return (
    <AbsoluteFill style={{ fontFamily: 'system-ui, -apple-system, sans-serif', overflow: 'hidden' }}>
      <CreamCollageBackground globalFrame={start + frame} />

      <SceneTransition
        durationInFrames={duration}
        enterMode="zoom"
        exitMode="none"
        enterDuration={14}
        exitDuration={0}
      >
        <CameraController focusX={camera.focusX} focusY={camera.focusY} zoom={camera.zoom}>
        {/* Top Headline */}
        <div
          style={{
            position: 'absolute',
            top: 300 - gatherP * 10,
            left: 64,
            right: 64,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <AnimatedHeadline
            lines={['DESIGN IS MORE', 'THAN JUST LOOKS!']}
            startFrame={cues.headlineIn}
            stagger={9}
            fontSize={56}
            highlightWord="MORE"
            highlightColor={BrandColors.orange}
          />
        </div>

        {/* Hero Celebration Composition (Gathers smoothly upward on CTA) */}
        <div
          style={{
            position: 'absolute',
            top: 410,
            left: 0,
            right: 0,
            height: 760,
            transform: `translateY(${showcaseY}px) scale(${showcaseScale})`,
            transformOrigin: '50% 40%',
          }}
        >
          {/* Sparkles */}
          <FloatingSticker startFrame={cues.trophySparklesIn + 6} phase={1.2} style={{ position: 'absolute', top: 40, right: 120, zIndex: 35 }}>
            <SparkleStarSvg size={64} color="#FF9900" />
          </FloatingSticker>

          {/* Center Large Hero Smartphone Showcase */}
          <div
            style={{
              position: 'absolute',
              top: 300,
              left: 165,
              zIndex: 20,
            }}
          >
            <PhoneMockup
              width={400}
              height={700}
              startFrame={cues.heroPhoneIn}
              maskRevealStart={cues.heroPhoneIn + 8}
              tiltDeg={-3}
              accentColor={BrandColors.primary}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundColor: '#F8FAFF',
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: 220,
                    borderRadius: 18,
                    overflow: 'hidden',
                    border: `2px solid ${BrandColors.borderDefault}`,
                  }}
                >
                  <Img
                    src={staticFile(BRAND_ASSETS.websiteHero)}
                    alt="Akademi Competition App Showcase"
                    style={{ width: '100%', height: '100%', objectFit: 'contain', backgroundColor: '#FFFFFF' }}
                  />
                </div>
                <div
                  style={{
                    padding: 16,
                    borderRadius: 18,
                    backgroundColor: '#FFFFFF',
                    border: `2px solid ${BrandColors.borderSubtle}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <span style={{ fontSize: 15, fontWeight: 800, color: BrandColors.primary }}>
                    KURASI LOMBA UI/UX
                  </span>
                  <span style={{ fontSize: 20, fontWeight: 900, color: BrandColors.textPrimary }}>
                    Panduan + Mentoring Juara
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 'auto',
                    padding: '14px 16px',
                    borderRadius: 16,
                    backgroundColor: BrandColors.orange,
                    color: '#FFFFFF',
                    fontSize: 18,
                    fontWeight: 900,
                    textAlign: 'center',
                  }}
                >
                  ✨ Solusi Nyata & Estetik
                </div>
              </div>
            </PhoneMockup>
          </div>

          {/* Celebrating Digital Cat Sticker (kucing-sosmed.png) */}
          <CatSticker
            pose="sosmed"
            size={300}
            startFrame={cues.celebrationCatIn}
            tiltDeg={4}
            badge="Siap Juara! 🎉"
            style={{ position: 'absolute', top: 500, right: 64, zIndex: 30 }}
          />
        </div>

        {/* Mid-Scene Solution Emphasis Pill ("solusi yang benar-benar dibutuhkan pengguna") */}
        <div
          style={{
            position: 'absolute',
            bottom: 200,
            left: '50%',
            transform: `translateX(-50%) scale(${interpolate(solutionPillSpring, [0, 1], [0.7, 1], CLAMP)})`,
            opacity: solutionPillOpacity,
            padding: '18px 34px',
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            border: `3px solid ${BrandColors.orange}`,
            boxShadow: '0 16px 36px rgba(255, 153, 0, 0.24)',
            fontSize: 28,
            fontWeight: 900,
            color: BrandColors.textPrimary,
            whiteSpace: 'nowrap',
            zIndex: 38,
          }}
        >
          💡 Solusi Nyata &gt; Sekadar Estetika
        </div>

        {/* Bottom CTA Card (akademicompetition.com holds >= 1.8s at end) */}
        <div
          style={{
            position: 'absolute',
            bottom: 225,
            left: 68,
            right: 68,
            padding: '38px 36px',
            borderRadius: 34,
            background: `linear-gradient(135deg, ${BrandColors.primary} 0%, ${BrandColors.primaryDark} 100%)`,
            border: '4px solid #FFFFFF',
            boxShadow: '0 28px 60px -14px rgba(5, 83, 198, 0.42)',
            opacity: ctaOpacity,
            transform: `translateY(${ctaY}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 14,
            zIndex: 45,
          }}
        >

          <div
            style={{
              fontSize: 38,
              fontWeight: FontWeights.medium,
              lineHeight: 1.15,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
            }}
          >
            MAU BELAJAR UI/UX LEBIH LANJUT?
          </div>

          <div style={{ fontSize: 26, fontWeight: 600, color: '#DBEAFE' }}>
            Yuk, kunjungi web kami!
          </div>

          {/* Website Address Pill with Typewriter */}
          <div
            style={{
              marginTop: 8,
              width: '100%',
              height: '70px',
              padding: '18px 24px',
              borderRadius: 22,
              backgroundColor: '#FFFFFF',
              border: `3px solid ${BrandColors.orange}`,
              boxShadow: BrandColors.shadowButtonOrange,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
            }}
          >
            <span style={{ fontSize: 28 }}>🌐</span>
            <TypewriterLine
              text="akademicompetition.com"
              startFrame={cues.websiteTypeStart}
              durationInFrames={34}
              fontSize={36}
              color={BrandColors.primaryDark}
            />
          </div>
        </div>
        </CameraController>
      </SceneTransition>
    </AbsoluteFill>
  );
};
