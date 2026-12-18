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

const CHART_BARS = [
  { label: 'Opini Pribadi', height: 55, color: BrandColors.textMuted },
  { label: 'Riset Literatur', height: 115, color: BrandColors.primaryLight },
  { label: 'Survei Nyata', height: 165, color: BrandColors.primary },
  { label: 'Uji Prototipe', height: 210, color: BrandColors.orange },
] as const;

/**
 * Scene 03 Edukasi: Poin 2 - Validasi Masalah dengan Data Nyata (210–315 frame)
 */
export const Scene03EdukasiPoin2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = EDUKASI_CONFIG.scene03Poin2Duration;
  const globalFrame =
    EDUKASI_CONFIG.scene01HookDuration +
    EDUKASI_CONFIG.scene02Poin1Duration +
    frame;

  const badgePop = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 170 },
  });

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
            step={2}
            tag="📊 STRATEGI KEDUA"
            accent="orange"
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
              Validasi masalah
            </EdukasiMaskLine>
            <EdukasiMaskLine frame={frame} start={16}>
              pakai{' '}
              <span style={{ color: BrandColors.orange }}>data nyata.</span>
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
              label="Hindari Asumsi"
              text='"Menurut kami, fitur ini pasti dibutuhkan banyak orang."'
            />
            <ComparisonCallout
              frame={frame}
              fps={fps}
              startFrame={34}
              type="right"
              label="Buktikan Dengan Fakta"
              text="Sertakan hasil survei mini, wawancara user, atau uji coba awal."
            />
          </div>

          {/* Animated Trust / Persuasion Chart Card */}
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
              gap: 20,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span
                style={{
                  fontSize: 24,
                  fontWeight: 800,
                  color: BrandColors.textPrimary,
                }}
              >
                Tingkat Kepercayaan Juri
              </span>
              <span
                style={{
                  fontSize: 21,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  backgroundColor: BrandColors.orange,
                  padding: '6px 14px',
                  borderRadius: 99,
                  transform: `scale(${interpolate(badgePop, [0, 1], [0.6, 1], EDU_CLAMP)})`,
                  opacity: interpolate(badgePop, [0, 0.3], [0, 1], EDU_CLAMP),
                }}
              >
                +3× Lebih Kuat
              </span>
            </div>

            <div
              style={{
                height: 250,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: 20,
                paddingTop: 12,
                borderBottom: `2px solid ${BrandColors.borderSubtle}`,
              }}
            >
              {CHART_BARS.map((bar, idx) => {
                const p = eduProgress(frame, 48 + idx * 7, 20);
                return (
                  <div
                    key={bar.label}
                    style={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        width: '74%',
                        height: bar.height * p,
                        borderRadius: '14px 14px 4px 4px',
                        backgroundColor: bar.color,
                      }}
                    />
                  </div>
                );
              })}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              {CHART_BARS.map((bar) => (
                <span
                  key={bar.label}
                  style={{
                    flex: 1,
                    textAlign: 'center',
                    fontSize: 19,
                    fontWeight: 700,
                    color: BrandColors.textSecondary,
                  }}
                >
                  {bar.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </EdukasiSceneTransition>
    </AbsoluteFill>
  );
};
