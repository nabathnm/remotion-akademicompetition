import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BrandColors } from '../../styles/colors';
import { WavyUnderlineSvg } from '../../svg';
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

const SCORE_FACTORS = [
  { label: 'Ide & Orisinalitas', pct: 25, color: BrandColors.textMuted },
  { label: 'Riset & Validasi Data', pct: 35, color: BrandColors.orange },
  { label: 'Eksekusi & Storytelling', pct: 40, color: BrandColors.primary },
] as const;

/**
 * Scene 01 Edukasi: Hook & Realita Penilaian Lomba (0–105 frame / 3.5s)
 */
export const Scene01EdukasiHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = EDUKASI_CONFIG.scene01HookDuration;

  const badgeSpring = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: { damping: 14, mass: 0.6, stiffness: 160 },
  });

  const underlineP = eduProgress(frame, 36, 20);
  const cardSpring = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 15, mass: 0.65, stiffness: 130 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BrandColors.canvasBg,
        fontFamily: EDU_FONT,
        overflow: 'hidden',
      }}
    >
      <CompetitionUniverseBackground frame={frame} />

      <EdukasiSceneTransition
        frame={frame}
        durationInFrames={duration}
        enterFrames={0}
        exitFrames={14}
      >
        <div
          style={{
            position: 'absolute',
            top: 250,
            left: EDU_PAD,
            right: EDU_PAD,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Category Badge */}
          <div
            style={{
              alignSelf: 'flex-start',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '12px 24px',
              borderRadius: 999,
              backgroundColor: BrandColors.primaryMuted,
              border: `2px solid ${BrandColors.borderHighlight}`,
              color: BrandColors.primary,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: '0.03em',
              opacity: interpolate(badgeSpring, [0, 0.3], [0, 1], EDU_CLAMP),
              transform: `scale(${interpolate(badgeSpring, [0, 1], [0.8, 1], EDU_CLAMP)})`,
            }}
          >
            <span>🎓</span>
            <span>EDUKASI KOMPETISI</span>
          </div>

          {/* Hook Headline */}
          <div
            style={{
              marginTop: 36,
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 1.15,
              letterSpacing: '-0.035em',
              color: BrandColors.textPrimary,
            }}
          >
            <EdukasiMaskLine frame={frame} start={8}>
              Kenapa ide bagus saja
            </EdukasiMaskLine>
            <EdukasiMaskLine frame={frame} start={16}>
              belum cukup untuk
            </EdukasiMaskLine>
            <EdukasiMaskLine frame={frame} start={24}>
              <span style={{ color: BrandColors.orange }}>menang lomba?</span>
            </EdukasiMaskLine>

            <WavyUnderlineSvg
              progress={underlineP}
              color={BrandColors.orange}
              width={460}
              height={14}
              strokeWidth={5}
              style={{ marginTop: 8 }}
            />
          </div>

          {/* Subtitle */}
          <EdukasiMaskLine
            frame={frame}
            start={34}
            style={{
              marginTop: 28,
              fontSize: 32,
              fontWeight: 500,
              lineHeight: 1.4,
              color: BrandColors.textSecondary,
            }}
          >
            Banyak tim gugur di penyisihan bukan karena idenya lemah, tapi salah strategi.
          </EdukasiMaskLine>

          {/* Visual Breakdown Card: Realita Bobot Penilaian Juri */}
          <div
            style={{
              marginTop: 56,
              padding: '36px 38px',
              borderRadius: 32,
              backgroundColor: BrandColors.surface,
              border: `2px solid ${BrandColors.borderDefault}`,
              boxShadow: BrandColors.shadowWindow,
              opacity: interpolate(frame, [42, 52], [0, 1], EDU_CLAMP),
              transform: `translateY(${interpolate(cardSpring, [0, 1], [40, 0], EDU_CLAMP)}px)`,
              display: 'flex',
              flexDirection: 'column',
              gap: 26,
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
                  fontSize: 26,
                  fontWeight: 800,
                  color: BrandColors.textPrimary,
                }}
              >
                Realita Bobot Penilaian Juri
              </span>
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: BrandColors.orangeDark,
                  backgroundColor: BrandColors.orangeMuted,
                  padding: '6px 14px',
                  borderRadius: 99,
                }}
              >
                3 Rahasia Kunci
              </span>
            </div>

            {SCORE_FACTORS.map((item, idx) => {
              const barP = eduProgress(frame, 52 + idx * 8, 22);
              const displayedPct = Math.round(item.pct * barP);

              return (
                <div
                  key={item.label}
                  style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                    }}
                  >
                    <span
                      style={{
                        fontSize: 26,
                        fontWeight: 700,
                        color: BrandColors.textSecondary,
                      }}
                    >
                      {item.label}
                    </span>
                    <span
                      style={{
                        fontSize: 28,
                        fontWeight: 900,
                        fontVariantNumeric: 'tabular-nums',
                        color: item.color,
                      }}
                    >
                      {displayedPct}%
                    </span>
                  </div>

                  <div
                    style={{
                      width: '100%',
                      height: 18,
                      borderRadius: 99,
                      backgroundColor: BrandColors.canvasBgSubtle,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${item.pct * barP}%`,
                        height: '100%',
                        borderRadius: 99,
                        backgroundColor: item.color,
                      }}
                    />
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
