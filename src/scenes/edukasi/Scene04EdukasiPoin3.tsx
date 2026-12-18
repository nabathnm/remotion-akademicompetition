import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BrandColors } from '../../styles/colors';
import { CompetitionUniverseBackground } from '../../components/CompetitionUniverseBackground';
import { EDUKASI_CONFIG } from '../../constants';
import {
  ComparisonCallout,
  EDU_CLAMP,
  EDU_FONT,
  EDU_PAD,
  EdukasiMaskLine,
  EdukasiSceneTransition,
  EdukasiStepHeader,
  eduProgress,
} from './EdukasiPrimitives';

const PITCH_NODES = [
  {
    step: '01',
    title: 'Masalah Nyata',
    desc: 'Siapa yang terdampak & seberapa urgen?',
    color: BrandColors.orange,
  },
  {
    step: '02',
    title: 'Solusi Terarah',
    desc: 'Bagaimana karyamu menjawab akar masalah?',
    color: BrandColors.primary,
  },
  {
    step: '03',
    title: 'Dampak Terukur',
    desc: 'Apa bukti perubahan & skalabilitasnya?',
    color: BrandColors.primaryDark,
  },
] as const;

/**
 * Scene 04 Edukasi: Poin 3 - Storytelling Pitch yang Tajam (315–420 frame)
 */
export const Scene04EdukasiPoin3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = EDUKASI_CONFIG.scene04Poin3Duration;
  const globalFrame =
    EDUKASI_CONFIG.scene01HookDuration +
    EDUKASI_CONFIG.scene02Poin1Duration +
    EDUKASI_CONFIG.scene03Poin2Duration +
    frame;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BrandColors.canvasBg,
        fontFamily: EDU_FONT,
        overflow: 'hidden',
      }}
    >
      <CompetitionUniverseBackground frame={globalFrame} />

      <EdukasiSceneTransition frame={frame} durationInFrames={duration}>
        <div
          style={{
            position: 'absolute',
            top: 265,
            left: EDU_PAD,
            right: EDU_PAD,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <EdukasiStepHeader
            frame={frame}
            fps={fps}
            step={3}
            tag="🎤 STRATEGI KETIGA"
            accent="blue"
          />

          <div
            style={{
              marginTop: 34,
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              color: BrandColors.textPrimary,
            }}
          >
            <EdukasiMaskLine frame={frame} start={8}>
              Bangun{' '}
              <span style={{ color: BrandColors.primary }}>storytelling</span>
            </EdukasiMaskLine>
            <EdukasiMaskLine frame={frame} start={16}>
              pitch yang tajam.
            </EdukasiMaskLine>
          </div>

          <div
            style={{
              marginTop: 34,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            <ComparisonCallout
              frame={frame}
              fps={fps}
              startFrame={22}
              type="wrong"
              label="Hindari Slide Padat"
              text="Memasukkan paragraf panjang yang membuat juri lelah membaca."
            />
            <ComparisonCallout
              frame={frame}
              fps={fps}
              startFrame={34}
              type="right"
              label="Formula Juara"
              text="Kunci perhatian juri lewat alur runtut dalam 3 menit pertama."
            />
          </div>

          {/* 3-Node Connected Flow Diagram */}
          <div
            style={{
              marginTop: 34,
              padding: '28px 32px',
              borderRadius: 28,
              backgroundColor: BrandColors.surface,
              border: `2px solid ${BrandColors.borderDefault}`,
              boxShadow: BrandColors.shadowWindow,
              opacity: eduProgress(frame, 44, 14),
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            {PITCH_NODES.map((node, idx) => {
              const s = spring({
                frame: Math.max(0, frame - (48 + idx * 10)),
                fps,
                config: { damping: 14, mass: 0.55, stiffness: 150 },
              });

              return (
                <div
                  key={node.step}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                    padding: '16px 20px',
                    borderRadius: 20,
                    backgroundColor: BrandColors.canvasBgSecondary,
                    borderLeft: `6px solid ${node.color}`,
                    opacity: interpolate(s, [0, 0.3], [0, 1], EDU_CLAMP),
                    transform: `translateX(${interpolate(s, [0, 1], [32, 0], EDU_CLAMP)}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 14,
                      backgroundColor: node.color,
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 22,
                      fontWeight: 900,
                      flexShrink: 0,
                    }}
                  >
                    {node.step}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span
                      style={{
                        fontSize: 26,
                        fontWeight: 800,
                        color: BrandColors.textPrimary,
                      }}
                    >
                      {node.title}
                    </span>
                    <span
                      style={{
                        fontSize: 21,
                        fontWeight: 500,
                        color: BrandColors.textSecondary,
                      }}
                    >
                      {node.desc}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </EdukasiSceneTransition>
    </AbsoluteFill>
  );
};
