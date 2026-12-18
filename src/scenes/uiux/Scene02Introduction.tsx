import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { BrandColors } from '../../styles/colors';
import { SparkleStarSvg } from '../../svg';
import { CameraController } from '../../components/CameraController';
import { CreamCollageBackground } from '../../components/CreamCollageBackground';
import { AnimatedHeadline, TypewriterLine } from '../../components/AnimatedText';
import { CatSticker } from '../../components/CatSticker';
import { SpeechBubble } from '../../components/SpeechBubble';
import { PhoneMockup } from '../../components/PhoneMockup';
import { DoodleArrow } from '../../components/DoodleArrow';
import { FloatingSticker } from '../../components/FloatingSticker';
import { SceneTransition } from '../../components/SceneTransition';
import { CLAMP, EASE_IN_OUT, smoothCameraPath } from '../../utils/animations';
import { UIUX_SCENES } from '../../utils/timing';
import { AnimatedBadge } from '../../components/AnimatedBadge';

/**
 * SCENE 2 — INTRODUCTION
 * Kamera mengikuti transisi: Headline -> Kucing Desainer -> Phone Kiri (Beautiful Design)
 * -> Phone Kanan (Great Experience) -> Zoom-Out ke komposisi utuh.
 */
export const Scene02Introduction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { start, duration, cues } = UIUX_SCENES.scene02Intro;

  const bridgeOpacity = interpolate(frame, [cues.summaryBridge, cues.summaryBridge + 12], [0, 1], CLAMP);

  const camera = smoothCameraPath(
    frame,
    (f) => {
      const fx = interpolate(
        f,
        [0, 52, 125, 145, 200, 225, 270, 310],
        [540, 540, 560, 355, 355, 725, 725, 540],
        { ...CLAMP, easing: EASE_IN_OUT },
      );
      const fy = interpolate(
        f,
        [0, 52, 125, 145, 255, 310],
        [480, 560, 590, 1140, 1140, 960],
        { ...CLAMP, easing: EASE_IN_OUT },
      );
      const zoom = interpolate(
        f,
        [0, 52, 125, 145, 255, 310],
        [1.04, 1.24, 1.28, 1.38, 1.38, 1.0],
        { ...CLAMP, easing: EASE_IN_OUT },
      );
      return { focusX: fx, focusY: fy, zoom };
    },
    duration - 1,
    8,
  );

  return (
    <AbsoluteFill style={{ fontFamily: 'system-ui, -apple-system, sans-serif', overflow: 'hidden' }}>
      <CreamCollageBackground globalFrame={start + frame} />

      <SceneTransition
        durationInFrames={duration}
        enterMode="zoom"
        exitMode="slide-left"
        enterDuration={14}
        exitDuration={16}
      >
        <CameraController focusX={camera.focusX} focusY={camera.focusY} zoom={camera.zoom}>
        {/* Top Tag & Main Headline */}
        <div
          style={{
            position: 'absolute',
            top: 215,
            left: 64,
            right: 64,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div
            style={{
              padding: '10px 24px',
              borderRadius: 999,
              backgroundColor: BrandColors.primaryMuted,
              border: `2px solid ${BrandColors.borderHighlight}`,
            }}
          >
            <TypewriterLine
              text="DUNIA DESAIN DIGITAL"
              startFrame={4}
              durationInFrames={28}
              fontSize={22}
              color={BrandColors.primary}
            />
          </div>

          <AnimatedHeadline
            lines={['WHAT IS', 'UI/UX COMPETITION?']}
            startFrame={cues.headlineStart}
            stagger={9}
            fontSize={64}
            highlightWord="UI/UX"
            highlightColor={BrandColors.orange}
          />
        </div>

        {/* Decorative Floating Stars */}
        <FloatingSticker startFrame={24} tiltDeg={10} style={{ position: 'absolute', top: 445, left: 90, zIndex: 15 }}>
          <SparkleStarSvg size={48} color="#FF9900" />
        </FloatingSticker>
        <FloatingSticker startFrame={32} phase={1.2} tiltDeg={-12} style={{ position: 'absolute', top: 455, right: 95, zIndex: 15 }}>
          <SparkleStarSvg size={42} color="#0553C6" />
        </FloatingSticker>

        {/* Teacher Cat at Computer */}
        <div
          style={{
            position: 'absolute',
            top: 470,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            zIndex: 25,
          }}
        >
          <CatSticker
            pose="laptop"
            size={305}
            startFrame={cues.teacherCatIn}
            tiltDeg={-2}
            badge="Desainer Digital"
          />
        </div>

        <SpeechBubble
          text="Merancang solusi digital!"
          startFrame={cues.teacherCatIn + 16}
          tailSide="bottom-left"
          variant="pastel-blue"
          fontSize={26}
          maxWidth={350}
          style={{ position: 'absolute', top: 440, right: 56, zIndex: 30 }}
        />

        {/* Dual Smartphone Mockups Emerging Left & Right */}
        {/* Left Phone: Beautiful Design */}
        <div style={{ position: 'absolute', top: 860, left: 68, zIndex: 20 }}>
          <PhoneMockup
            width={340}
            height={570}
            startFrame={cues.phoneLeftIn}
            maskRevealStart={cues.phoneLeftIn + 8}
            tiltDeg={-4}
            accentColor={BrandColors.orange}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                padding: 16,
                background: 'linear-gradient(180deg, #FFF7ED 0%, #FFFFFF 100%)',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div
                style={{
                  height: 150,
                  borderRadius: 18,
                  background: `linear-gradient(135deg, ${BrandColors.orange} 0%, #FB7185 100%)`,
                  padding: 16,
                  color: '#FFFFFF',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 700, opacity: 0.9 }}>KARYA VISUAL</span>
                <span style={{ fontSize: 22, fontWeight: 900 }}>Tampilan Estetik</span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {['#FF9900', '#0553C6', '#38BDF8', '#34D399'].map((c) => (
                  <div key={c} style={{ flex: 1, height: 40, borderRadius: 10, backgroundColor: c }} />
                ))}
              </div>
              <div style={{ padding: 12, borderRadius: 14, backgroundColor: '#FFF', border: '1.5px solid #FED7AA' }}>
                <div style={{ fontSize: 15, fontWeight: 800, color: '#9A3412' }}>Tipografi & Warna Rapi</div>
                <div style={{ height: 10, width: '75%', borderRadius: 99, backgroundColor: '#FFEDD5', marginTop: 8 }} />
              </div>
            </div>
          </PhoneMockup>

          {/* Keyword 1: Beautiful Design */}
          
          <AnimatedBadge
            frame={frame}
            fps={fps}
            startFrame={cues.keywordUx}
            fadeOut={[duration - 16, duration]}
            top={630}
            emoji="🎯"
            label="Beautiful Design"
            variant="colored"
            color='orange'
          />
        </div>

        {/* Right Phone: Great Experience */}
        <div style={{ position: 'absolute', top: 860, right: 68, zIndex: 20 }}>
          <PhoneMockup
            width={340}
            height={570}
            startFrame={cues.phoneRightIn}
            maskRevealStart={cues.phoneRightIn + 8}
            tiltDeg={4}
            accentColor={BrandColors.primary}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                padding: 16,
                background: 'linear-gradient(180deg, #EFF6FF 0%, #FFFFFF 100%)',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 900, color: BrandColors.primaryDark }}>
                Alur Cepat & Mudah
              </div>
              {[
                { step: '1', label: 'Cari Lomba', done: true },
                { step: '2', label: 'Daftar 1 Klik', done: true },
                { step: '3', label: 'Siap Juara!', done: true },
              ].map((row) => (
                <div
                  key={row.step}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '12px 14px',
                    borderRadius: 14,
                    backgroundColor: '#FFFFFF',
                    border: `1.5px solid ${BrandColors.borderDefault}`,
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 9,
                      backgroundColor: BrandColors.primary,
                      color: '#FFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 900,
                      fontSize: 14,
                    }}
                  >
                    {row.step}
                  </div>
                  <span style={{ fontSize: 16, fontWeight: 800, color: BrandColors.textPrimary }}>
                    {row.label}
                  </span>
                </div>
              ))}
              <div
                style={{
                  marginTop: 'auto',
                  padding: 14,
                  borderRadius: 14,
                  backgroundColor: '#DCFCE7',
                  color: '#166534',
                  fontWeight: 900,
                  fontSize: 16,
                  textAlign: 'center',
                }}
              >
                ✓ Nyaman Digunakan
              </div>
            </div>
          </PhoneMockup>

          {/* Keyword 2: Great Experience */}
          <AnimatedBadge
            frame={frame}
            fps={fps}
            startFrame={cues.keywordUx}
            fadeOut={[duration - 20, duration]}
            top={630}
            emoji="🎯"
            label="Great Experience"
            variant="colored"
            color='orange'
          />
        </div>

        {/* Center Connector Arrow & Synthesis Pill */}
        <DoodleArrow
          width={150}
          height={60}
          startFrame={cues.phoneRightIn + 20}
          direction="curved-right"
          color={BrandColors.primary}
          style={{ position: 'absolute', top: 1080, left: 465, zIndex: 30 }}
        />

        <div
          style={{
            position: 'absolute',
            bottom: 185,
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '14px 32px',
            borderRadius: 999,
            backgroundColor: '#FFFFFF',
            border: `2.5px solid ${BrandColors.borderDefault}`,
            boxShadow: '0 12px 26px rgba(15, 23, 42, 0.08)',
            opacity: bridgeOpacity,
            fontSize: 25,
            fontWeight: 800,
            color: BrandColors.textPrimary,
            whiteSpace: 'nowrap',
            zIndex: 30,
          }}
        >
          Menarik secara visual + Nyaman digunakan!
        </div>
        </CameraController>
      </SceneTransition>
    </AbsoluteFill>
  );
};
