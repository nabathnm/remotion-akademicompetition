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

const RUBRIK_ITEMS = [
  { label: 'Kesesuaian Tema & Juknis', score: 'Wajib Lolos' },
  { label: 'Bobot Nilai Terbesar', score: 'Prioritas' },
  { label: 'Format & Ketentuan Teknis', score: 'Anti Diskualifikasi' },
] as const;

/**
 * Scene 02 Edukasi: Poin 1 - Pahami Rubrik Penilaian Juri (105–210 frame)
 */
export const Scene02EdukasiPoin1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = EDUKASI_CONFIG.scene02Poin1Duration;
  const globalFrame = EDUKASI_CONFIG.scene01HookDuration + frame;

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
            step={1}
            tag="🎯 STRATEGI PERTAMA"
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
              Bedah dulu{' '}
              <span style={{ color: BrandColors.primary }}>rubrik</span>
            </EdukasiMaskLine>
            <EdukasiMaskLine frame={frame} start={16}>
              penilaian juri.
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
              label="Kesalahan Umum"
              text="Langsung bikin slide atau prototipe tanpa baca detail juknis."
            />
            <ComparisonCallout
              frame={frame}
              fps={fps}
              startFrame={34}
              type="right"
              label="Cara Juara"
              text="Petakan bobot skor tertinggi, lalu fokuskan karyamu di poin itu."
            />
          </div>

          {/* Checklist Juknis Visual Widget */}
          <div
            style={{
              marginTop: 34,
              padding: '30px 32px',
              borderRadius: 28,
              backgroundColor: BrandColors.surface,
              border: `2px solid ${BrandColors.borderDefault}`,
              boxShadow: BrandColors.shadowWindow,
              opacity: eduProgress(frame, 44, 14),
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            <span
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: BrandColors.textMuted,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Checklist Sebelum Mulai
            </span>

            {RUBRIK_ITEMS.map((item, idx) => {
              const checkStart = 50 + idx * 10;
              const checkSpring = spring({
                frame: Math.max(0, frame - checkStart),
                fps,
                config: { damping: 12, mass: 0.5, stiffness: 180 },
              });
              const isChecked = frame >= checkStart;

              return (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 18px',
                    borderRadius: 16,
                    backgroundColor: BrandColors.canvasBgSecondary,
                    border: `1.5px solid ${
                      isChecked
                        ? BrandColors.borderHighlight
                        : BrandColors.borderSubtle
                    }`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 10,
                        backgroundColor: isChecked
                          ? BrandColors.primary
                          : BrandColors.borderSubtle,
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 18,
                        fontWeight: 900,
                        transform: `scale(${interpolate(checkSpring, [0, 1], [0.7, 1], EDU_CLAMP)})`,
                      }}
                    >
                      ✓
                    </div>
                    <span
                      style={{
                        fontSize: 25,
                        fontWeight: 700,
                        color: BrandColors.textPrimary,
                      }}
                    >
                      {item.label}
                    </span>
                  </div>

                  <span
                    style={{
                      fontSize: 19,
                      fontWeight: 700,
                      color: BrandColors.primary,
                      backgroundColor: BrandColors.primaryMuted,
                      padding: '6px 12px',
                      borderRadius: 99,
                    }}
                  >
                    {item.score}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </EdukasiSceneTransition>
    </AbsoluteFill>
  );
};
