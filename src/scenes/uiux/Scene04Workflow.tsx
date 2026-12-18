import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { BrandColors } from '../../styles/colors';
import { MagnifyingGlassSvg } from '../../svg';
import { CameraController } from '../../components/CameraController';
import { CreamCollageBackground } from '../../components/CreamCollageBackground';
import { AnimatedHeadline } from '../../components/AnimatedText';
import { CatSticker } from '../../components/CatSticker';
import { StickyNote } from '../../components/StickyNote';
import { DoodleArrow } from '../../components/DoodleArrow';
import { SceneTransition } from '../../components/SceneTransition';
import { CLAMP, EASE_IN_OUT, EASE_OUT, floatWave, progress, slideIn, smoothCameraPath } from '../../utils/animations';
import { UIUX_SCENES } from '../../utils/timing';

/**
 * SCENE 4 — COMPETITION WORKFLOW (35–50 detik / frame 1050–1500)
 * Design Board / Workspace menampilkan 4 tahapan bergerak secara berurutan:
 * 1. RESEARCH (kucing + kaca pembesar + sticky notes)
 * 2. WIREFRAME (kucing + drawing low-fi wireframe)
 * 3. UI DESIGN (kucing pelukis + warna/polish high-fi UI)
 * 4. PROTOTYPE (kucing HP + perpindahan antar screen Figma)
 */
export const Scene04Workflow: React.FC = () => {
  const frame = useCurrentFrame();
  const { start, duration, cues } = UIUX_SCENES.scene04Workflow;

  const activeStage =
    frame >= cues.stage4Prototype
      ? 4
      : frame >= cues.stage3UiDesign
      ? 3
      : frame >= cues.stage2Wireframe
      ? 2
      : 1;

  // Inner animated progressions for each stage
  const magnifierX = floatWave(Math.max(0, frame - cues.stage1Research), 22, 0.12);
  const magnifierY = Math.cos(Math.max(0, frame - cues.stage1Research) * 0.1) * 10;

  const wireframeDrawP = progress(frame, cues.stage2Wireframe + 10, 42);
  const uiColorP = progress(frame, cues.stage3UiDesign + 12, 36);
  const protoSlideP = interpolate(
    frame,
    [cues.stage4Prototype + 24, cues.stage4Prototype + 56],
    [0, 1],
    { ...CLAMP, easing: EASE_OUT },
  );

  const boardSlide = slideIn(frame, cues.boardIn, 16, 30, 'up');

  // Kamera ala Figma canvas: overview board -> pan & zoom ke Stage 1 (Research) ->
  // Stage 2 (Wireframe) -> Stage 3 (UI Design) -> Stage 4 (Prototype) -> Zoom-out board lengkap.
  const camera = smoothCameraPath(
    frame,
    (f) => {
      const fx = interpolate(
        f,
        [0, 30, 50, 130, 155, 205, 232, 275, 302, 338, 365],
        [540, 540, 325, 325, 755, 755, 325, 325, 755, 755, 540],
        { ...CLAMP, easing: EASE_IN_OUT },
      );
      const fy = interpolate(
        f,
        [0, 30, 50, 130, 155, 205, 232, 275, 302, 338, 365],
        [820, 820, 770, 770, 770, 770, 1330, 1330, 1330, 1330, 960],
        { ...CLAMP, easing: EASE_IN_OUT },
      );
      const zoom = interpolate(
        f,
        [0, 30, 50, 338, 365],
        [1.0, 1.0, 1.48, 1.48, 1.0],
        { ...CLAMP, easing: EASE_IN_OUT },
      );
      return { focusX: fx, focusY: fy, zoom };
    },
    duration - 1,
    8,
  );

  const cardStyle = (stageNum: number, cueFrame: number): React.CSSProperties => {
    const isStarted = frame >= cueFrame;
    const isActive = activeStage === stageNum;
    const enter = progress(frame, cueFrame, 16);

    return {
      width: 440,
      height: 515,
      borderRadius: 28,
      backgroundColor: '#FFFFFF',
      border: `3px solid ${isActive ? BrandColors.orange : BrandColors.borderDefault}`,
      boxShadow: isActive
        ? '0 22px 46px -10px rgba(255, 153, 0, 0.28)'
        : '0 12px 26px -10px rgba(15, 23, 42, 0.1)',
      padding: 22,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      opacity: isStarted ? enter : 0.12,
      transform: `scale(${isActive ? 1.03 : isStarted ? 0.98 : 0.94})`,
      position: 'relative',
    };
  };

  return (
    <AbsoluteFill style={{ fontFamily: 'system-ui, -apple-system, sans-serif', overflow: 'hidden' }}>
      <CreamCollageBackground globalFrame={start + frame} variant="workspace-dots" />

      <SceneTransition
        durationInFrames={duration}
        enterMode="slide-up"
        exitMode="zoom"
        enterDuration={14}
        exitDuration={16}
      >
        <CameraController focusX={camera.focusX} focusY={camera.focusY} zoom={camera.zoom}>
        {/* Top Workspace Header & Progress Indicator */}
        <div
          style={{
            position: 'absolute',
            top: 232,
            left: 64,
            right: 64,
            opacity: boardSlide.opacity,
            transform: `translateY(${boardSlide.y}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div
              style={{
                padding: '8px 18px',
                borderRadius: 12,
                backgroundColor: '#0F172A',
                color: '#FFFFFF',
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: '0.04em',
              }}
            >
              🎨 FIGMA DESIGN BOARD
            </div>

            <StickyNote
              body="Studi Kasus User"
              color="yellow"
              startFrame={10}
              tiltDeg={3}
              width={210}
              style={{ padding: '10px 14px' }}
            />
          </div>

          <AnimatedHeadline
            lines={['Alur Kerja Lomba UI/UX']}
            startFrame={6}
            fontSize={52}
            highlightWord="UI/UX"
            highlightColor={BrandColors.primary}
            align="left"
          />

          {/* 4-Step Live Progress Bar */}
          <div style={{ display: 'flex', gap: 10 }}>
            {[
              { id: 1, name: '1. Research' },
              { id: 2, name: '2. Wireframe' },
              { id: 3, name: '3. UI Design' },
              { id: 4, name: '4. Prototype' },
            ].map((st) => {
              const passedOrActive = activeStage >= st.id;
              const active = activeStage === st.id;
              return (
                <div
                  key={st.id}
                  style={{
                    flex: 1,
                    padding: '10px 6px',
                    borderRadius: 14,
                    textAlign: 'center',
                    fontSize: 18,
                    fontWeight: 800,
                    backgroundColor: active
                      ? BrandColors.orange
                      : passedOrActive
                      ? BrandColors.primary
                      : '#E2E8F0',
                    color: passedOrActive ? '#FFFFFF' : '#64748B',
                    boxShadow: active ? BrandColors.shadowButtonOrange : undefined,
                  }}
                >
                  {st.name}
                </div>
              );
            })}
          </div>
        </div>

        {/* ==================== 2x2 INTERACTIVE DESIGN BOARD ==================== */}
        <div
          style={{
            position: 'absolute',
            top: 515,
            left: 64,
            right: 64,
            height: 1120,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '54px 44px',
            alignItems: 'center',
            justifyItems: 'center',
          }}
        >
          {/* STAGE 1: RESEARCH */}
          <div style={cardStyle(1, cues.stage1Research)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: BrandColors.primary }}>
                01. RESEARCH
              </span>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#B45309', backgroundColor: '#FEF3C7', padding: '4px 10px', borderRadius: 99 }}>
                Riset User
              </span>
            </div>

            <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', height: 220 }}>
              <CatSticker
                pose="bingung"
                size={175}
                startFrame={cues.stage1Research}
                tiltDeg={-3}
              />
              {/* Animated Scanning Magnifying Glass */}
              <div
                style={{
                  position: 'absolute',
                  right: 28,
                  bottom: 18,
                  transform: `translate(${magnifierX}px, ${magnifierY}px)`,
                  zIndex: 20,
                }}
              >
                <MagnifyingGlassSvg size={74} />
              </div>
            </div>

            {/* Mini Research Sticky Notes */}
            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ flex: 1, padding: 10, borderRadius: 12, backgroundColor: '#FEF9C3', border: '1.5px solid #FDE047', fontSize: 15, fontWeight: 800, color: '#713F12', textAlign: 'center' }}>
                Pain Point
              </div>
              <div style={{ flex: 1, padding: 10, borderRadius: 12, backgroundColor: '#DBEAFE', border: '1.5px solid #93C5FD', fontSize: 15, fontWeight: 800, color: '#1E3A8A', textAlign: 'center' }}>
                Wawancara
              </div>
            </div>
          </div>

          {/* STAGE 2: WIREFRAME */}
          <div style={cardStyle(2, cues.stage2Wireframe)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: BrandColors.primary }}>
                02. WIREFRAME
              </span>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#334155', backgroundColor: '#E2E8F0', padding: '4px 10px', borderRadius: 99 }}>
                Sketsa Low-Fi
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <CatSticker
                pose="laptop"
                size={165}
                startFrame={cues.stage2Wireframe}
                tiltDeg={2}
              />

              {/* Live Drawing Wireframe Skeleton */}
              <div
                style={{
                  width: 195,
                  height: 280,
                  borderRadius: 22,
                  border: '3px solid #64748B',
                  backgroundColor: '#F8FAFC',
                  padding: 12,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div style={{ height: 68, borderRadius: 10, border: '2px dashed #94A3B8', width: `${wireframeDrawP * 100}%` }} />
                <div style={{ height: 14, borderRadius: 99, backgroundColor: '#CBD5E1', width: `${wireframeDrawP * 90}%` }} />
                <div style={{ height: 14, borderRadius: 99, backgroundColor: '#CBD5E1', width: `${wireframeDrawP * 70}%` }} />
                <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
                  <div style={{ flex: 1, height: 54, borderRadius: 8, border: '2px dashed #94A3B8' }} />
                  <div style={{ flex: 1, height: 54, borderRadius: 8, border: '2px dashed #94A3B8' }} />
                </div>
                <div style={{ marginTop: 'auto', height: 28, borderRadius: 8, backgroundColor: '#94A3B8', width: `${wireframeDrawP * 100}%` }} />
              </div>
            </div>

            <div style={{ fontSize: 17, fontWeight: 700, color: BrandColors.textSecondary, textAlign: 'center' }}>
              Menyusun kerangka & struktur layar
            </div>
          </div>

          {/* STAGE 3: UI DESIGN */}
          <div style={cardStyle(3, cues.stage3UiDesign)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: BrandColors.orangeDark }}>
                03. UI DESIGN
              </span>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#9A3412', backgroundColor: '#FFEDD5', padding: '4px 10px', borderRadius: 99 }}>
                High-Fidelity
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <CatSticker
                pose="pelukis"
                size={165}
                startFrame={cues.stage3UiDesign}
                tiltDeg={-3}
              />

              {/* High-Fi Colored Interface Preview */}
              <div
                style={{
                  width: 195,
                  height: 280,
                  borderRadius: 22,
                  border: `3px solid ${BrandColors.primary}`,
                  backgroundColor: '#FFFFFF',
                  padding: 12,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div
                  style={{
                    height: 74,
                    borderRadius: 12,
                    background: `linear-gradient(135deg, ${BrandColors.primary} 0%, #38BDF8 100%)`,
                    opacity: Math.max(0.2, uiColorP),
                  }}
                />
                <div style={{ display: 'flex', gap: 6 }}>
                  {['#0553C6', '#FF9900', '#34D399'].map((c) => (
                    <div
                      key={c}
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        backgroundColor: c,
                        transform: `scale(${uiColorP})`,
                      }}
                    />
                  ))}
                </div>
                <div style={{ height: 48, borderRadius: 10, backgroundColor: '#FFF7ED', border: '1.5px solid #FDBA74' }} />
                <div
                  style={{
                    marginTop: 'auto',
                    height: 32,
                    borderRadius: 10,
                    backgroundColor: BrandColors.orange,
                    opacity: uiColorP,
                  }}
                />
              </div>
            </div>

            <div style={{ fontSize: 17, fontWeight: 700, color: BrandColors.textSecondary, textAlign: 'center' }}>
              Pewarnaan, tipografi & aset visual
            </div>
          </div>

          {/* STAGE 4: PROTOTYPE */}
          <div style={cardStyle(4, cues.stage4Prototype)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: BrandColors.primary }}>
                04. PROTOTYPE
              </span>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#166534', backgroundColor: '#DCFCE7', padding: '4px 10px', borderRadius: 99 }}>
                Figma Flow
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <CatSticker
                pose="hp"
                size={165}
                startFrame={cues.stage4Prototype}
                tiltDeg={3}
              />

              {/* Interactive Prototype Screen Transition */}
              <div
                style={{
                  position: 'relative',
                  width: 195,
                  height: 280,
                  borderRadius: 22,
                  border: '3px solid #0F172A',
                  backgroundColor: '#F8FAFF',
                  overflow: 'hidden',
                }}
              >
                {/* Screen A sliding left */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 10,
                    borderRadius: 14,
                    backgroundColor: '#FFFFFF',
                    border: '2px solid #CBD5E1',
                    padding: 10,
                    transform: `translateX(${-protoSlideP * 190}px)`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ fontSize: 15, fontWeight: 900, color: BrandColors.primary }}>Home Screen</div>
                  <div style={{ height: 90, borderRadius: 10, backgroundColor: '#DBEAFE' }} />
                  <div style={{ padding: 8, borderRadius: 8, backgroundColor: BrandColors.orange, color: '#FFF', fontSize: 14, fontWeight: 900, textAlign: 'center' }}>
                    Tap →
                  </div>
                </div>

                {/* Screen B sliding in */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 10,
                    borderRadius: 14,
                    backgroundColor: '#EFF6FF',
                    border: `2px solid ${BrandColors.primary}`,
                    padding: 10,
                    transform: `translateX(${(1 - protoSlideP) * 190}px)`,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                  }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: '50%', backgroundColor: '#22C55E', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 900 }}>
                    ✓
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 900, color: BrandColors.primaryDark, textAlign: 'center' }}>
                    Prototype Siap!
                  </div>
                </div>
              </div>
            </div>

            <div style={{ fontSize: 17, fontWeight: 700, color: '#15803D', textAlign: 'center' }}>
              Simulasi interaktif siap diuji!
            </div>
          </div>

          {/* Dashed Connector Arrows between Stages */}
          <DoodleArrow
            width={70}
            height={36}
            startFrame={cues.stage2Wireframe - 10}
            direction="right"
            dashed
            color={BrandColors.primary}
            style={{ position: 'absolute', top: 245, left: '50%', transform: 'translateX(-50%)', zIndex: 30 }}
          />
          <DoodleArrow
            width={66}
            height={66}
            startFrame={cues.stage3UiDesign - 10}
            direction="curved-down"
            dashed
            color={BrandColors.orange}
            style={{ position: 'absolute', top: 515, left: '50%', transform: 'translateX(-50%)', zIndex: 30 }}
          />
          <DoodleArrow
            width={70}
            height={36}
            startFrame={cues.stage4Prototype - 10}
            direction="right"
            dashed
            color={BrandColors.primary}
            style={{ position: 'absolute', top: 820, left: '50%', transform: 'translateX(-50%)', zIndex: 30 }}
          />
        </div>
        </CameraController>
      </SceneTransition>
    </AbsoluteFill>
  );
};
