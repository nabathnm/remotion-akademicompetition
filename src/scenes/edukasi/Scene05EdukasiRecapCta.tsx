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
  EDU_CLAMP,
  EDU_FONT,
  EDU_PAD,
  EdukasiMaskLine,
  EdukasiSceneTransition,
  eduProgress,
} from './EdukasiPrimitives';

const RECAP_LIST = [
  { num: '01', text: 'Bedah bobot & rubrik penilaian juri' },
  { num: '02', text: 'Validasi masalah pakai data nyata' },
  { num: '03', text: 'Sajikan pitch runtut Masalah → Solusi → Dampak' },
] as const;

/**
 * Scene 05 Edukasi: Rangkuman & Save CTA (420–540 frame / 4.0s)
 */
export const Scene05EdukasiRecapCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = EDUKASI_CONFIG.scene05RecapDuration;
  const globalFrame =
    EDUKASI_CONFIG.scene01HookDuration +
    EDUKASI_CONFIG.scene02Poin1Duration +
    EDUKASI_CONFIG.scene03Poin2Duration +
    EDUKASI_CONFIG.scene04Poin3Duration +
    frame;

  const ctaSpring = spring({
    frame: Math.max(0, frame - 50),
    fps,
    config: { damping: 12, mass: 0.6, stiffness: 140 },
  });

  const ctaPulse =
    frame >= 65 ? 1 + Math.sin((frame - 65) * 0.16) * 0.025 : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BrandColors.canvasBg,
        fontFamily: EDU_FONT,
        overflow: 'hidden',
      }}
    >
      <CompetitionUniverseBackground frame={globalFrame} />

      <EdukasiSceneTransition
        frame={frame}
        durationInFrames={duration}
        enterFrames={12}
        exitFrames={0}
      >
        <div
          style={{
            position: 'absolute',
            top: 255,
            left: EDU_PAD,
            right: EDU_PAD,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              alignSelf: 'flex-start',
              padding: '10px 22px',
              borderRadius: 999,
              backgroundColor: BrandColors.orangeMuted,
              border: `2px solid ${BrandColors.borderOrange}`,
              color: BrandColors.orangeDark,
              fontSize: 22,
              fontWeight: 800,
              opacity: eduProgress(frame, 4, 12),
            }}
          >
            ✅ RANGKUMAN JUARA
          </div>

          <div
            style={{
              marginTop: 28,
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              color: BrandColors.textPrimary,
            }}
          >
            <EdukasiMaskLine frame={frame} start={8}>
              Siap tembus{' '}
              <span style={{ color: BrandColors.primary }}>podium</span>
            </EdukasiMaskLine>
            <EdukasiMaskLine frame={frame} start={16}>
              lomba berikutnya?
            </EdukasiMaskLine>
          </div>

          {/* 3-Point Recap Checklist */}
          <div
            style={{
              marginTop: 38,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            {RECAP_LIST.map((item, idx) => {
              const s = spring({
                frame: Math.max(0, frame - (22 + idx * 8)),
                fps,
                config: { damping: 14, mass: 0.55, stiffness: 160 },
              });

              return (
                <div
                  key={item.num}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 18,
                    padding: '22px 26px',
                    borderRadius: 24,
                    backgroundColor: BrandColors.surface,
                    border: `2px solid ${BrandColors.borderDefault}`,
                    boxShadow: '0 10px 26px -10px rgba(5, 83, 198, 0.12)',
                    opacity: interpolate(s, [0, 0.3], [0, 1], EDU_CLAMP),
                    transform: `translateY(${interpolate(s, [0, 1], [24, 0], EDU_CLAMP)}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 14,
                      backgroundColor: BrandColors.primary,
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 22,
                      fontWeight: 900,
                      flexShrink: 0,
                    }}
                  >
                    ✓
                  </div>
                  <span
                    style={{
                      fontSize: 28,
                      fontWeight: 700,
                      lineHeight: 1.3,
                      color: BrandColors.textPrimary,
                    }}
                  >
                    {item.text}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Save & Action CTA Banner */}
          <div
            style={{
              marginTop: 44,
              padding: '34px 36px',
              borderRadius: 32,
              background: `linear-gradient(135deg, ${BrandColors.primary} 0%, ${BrandColors.primaryDark} 100%)`,
              boxShadow: '0 24px 50px -12px rgba(5, 83, 198, 0.36)',
              color: '#FFFFFF',
              opacity: interpolate(frame, [50, 60], [0, 1], EDU_CLAMP),
              transform: `scale(${interpolate(ctaSpring, [0, 1], [0.9, 1], EDU_CLAMP) * ctaPulse})`,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 32 }}>🔖</span>
              <span style={{ fontSize: 34, fontWeight: 900, letterSpacing: '-0.02em' }}>
                Save Reels ini biar nggak lupa!
              </span>
            </div>

            <span
              style={{
                fontSize: 25,
                fontWeight: 500,
                lineHeight: 1.4,
                color: 'rgba(255, 255, 255, 0.88)',
              }}
            >
              Temukan kurasi lomba, panduan strategi, & mentor di:
            </span>

            <div
              style={{
                marginTop: 6,
                alignSelf: 'flex-start',
                padding: '12px 24px',
                borderRadius: 16,
                backgroundColor: BrandColors.orange,
                color: '#FFFFFF',
                fontSize: 28,
                fontWeight: 900,
                boxShadow: BrandColors.shadowButtonOrange,
              }}
            >
              akademicompetition.com →
            </div>
          </div>
        </div>
      </EdukasiSceneTransition>
    </AbsoluteFill>
  );
};
