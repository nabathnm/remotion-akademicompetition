import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BrandColors } from '../styles/colors';
import { WavyUnderlineSvg } from '../svg';
import { CameraController } from '../components/CameraController';
import { CompetitionUniverseBackground } from '../components/CompetitionUniverseBackground';
import { ConfusedCharacterIllustration } from '../components/ConfusedCharacterIllustration';
import { FloatingDilemmaChip } from '../components/FloatingDilemmaChip';

const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

const FONT_STACK =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

const PAD = 84;

// Easing keluar yang tegas tapi tenang: tanpa overshoot/bounce.
const easeOut = Easing.bezier(0.22, 1, 0.36, 1);

const progress = (frame: number, start: number, duration = 18) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    ...clamp,
    easing: easeOut,
  });

/**
 * Scene 00: Problem Hook (0–240 frame / 8.0s)
 *
 * [0–114]   "Pengen ikut lomba, tapi masih bingung harus mulai dari mana?"
 * [114–225] "Mau mengembangkan skill, mencari pengalaman, atau bahkan meraih
 *            prestasi, tapi belum tahu langkah yang tepat?"
 * [225–240] Handoff ke Scene 01.
 *
 * Prinsip komposisi:
 * - Satu hierarki: teks besar rata kiri + ilustrasi sebagai satu-satunya "gambar".
 * - Satu aksen warna per beat (oranye = inti masalah). Tanpa emoji, pill, kartu, gradient box.
 * - Gerak: teks naik dari balik garis (mask reveal), tanpa bounce.
 */

/** Teks naik dari balik mask, dan memudar keluar secara mulus dengan animasi opacity saat selesai. */
const MaskLine: React.FC<{
  frame: number;
  start: number;
  exitStart?: number;
  exitDuration?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ frame, start, exitStart, exitDuration = 18, children, style }) => {
  const p = progress(frame, start, 20);
  const entranceOpacity = interpolate(p, [0, 0.25], [0, 1], clamp);

  // Animasi exit opacity yang mulus saat MaskLine selesai
  const exitProgress =
    exitStart !== undefined
      ? interpolate(frame, [exitStart, exitStart + exitDuration], [0, 1], {
          ...clamp,
          easing: easeOut,
        })
      : 0;

  const exitOpacity = 1 - exitProgress;
  const exitTranslateY = -8 * exitProgress;

  return (
    <div style={{ overflow: 'hidden', paddingBottom: 12, marginBottom: -12 }}>
      <div
        style={{
          transform: `translateY(${(1 - p) * 110 + exitTranslateY}%)`,
          opacity: entranceOpacity * exitOpacity,
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Garis bawah bergelombang yang "digambar" (bukan kotak highlight). */
const DrawnUnderline: React.FC<{
  frame: number;
  start: number;
  exitStart?: number;
  color: string;
}> = ({ frame, start, exitStart = 94, color }) => {
  const p = progress(frame, start, 22);
  const exitProgress =
    exitStart !== undefined
      ? interpolate(frame, [exitStart, exitStart + 18], [0, 1], {
          ...clamp,
          easing: easeOut,
        })
      : 0;

  return (
    <WavyUnderlineSvg
      progress={p}
      color={color}
      width="100%"
      height={14}
      strokeWidth={5}
      opacity={1 - exitProgress}
      style={{ marginTop: 2 }}
    />
  );
};

/** Keterangan bawah: garis vertikal tipis + teks polos. */
const Caption: React.FC<{
  frame: number;
  start: number;
  ruleColor: string;
  title?: string;
  children: React.ReactNode;
}> = ({ frame, start, ruleColor, title, children }) => {
  const p = progress(frame, start, 22);
  return (
    <div style={{ display: 'flex', gap: 20, alignItems: 'stretch' }}>
      <div
        style={{
          width: 5,
          borderRadius: 3,
          backgroundColor: ruleColor,
          transformOrigin: 'top',
          transform: `scaleY(${p})`,
        }}
      />
      <div
        style={{
          opacity: p,
          transform: `translateY(${(1 - p) * 16}px)`,
          maxWidth: 760,
        }}
      >
        {title && (
          <div
            style={{
              fontSize: 34,
              fontWeight: 800,
              lineHeight: 1.25,
              color: BrandColors.textPrimary,
              letterSpacing: '-0.01em',
              marginBottom: 4,
            }}
          >
            {title}
          </div>
        )}
        <div
          style={{
            fontSize: 28,
            fontWeight: 500,
            lineHeight: 1.4,
            color: BrandColors.textSecondary,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

/** Baris daftar: garis atas yang digambar, nomor kecil, teks besar. */
const ListRow: React.FC<{
  frame: number;
  start: number;
  exitStart?: number;
  index: string;
  lead: string;
  keyword: string;
}> = ({ frame, start, exitStart, index, lead, keyword }) => {
  const line = progress(frame, start, 24);
  const exitProgress =
    exitStart !== undefined
      ? interpolate(frame, [exitStart, exitStart + 18], [0, 1], {
          ...clamp,
          easing: easeOut,
        })
      : 0;

  return (
    <div
      style={{
        position: 'relative',
        paddingTop: 12,
        paddingBottom: 12,
        opacity: 1 - exitProgress,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: 2,
          width: `${line * 100}%`,
          backgroundColor: BrandColors.borderDefault,
        }}
      />
      <MaskLine
        frame={frame}
        start={start + 4}
        exitStart={exitStart}
        style={{ display: 'flex', alignItems: 'baseline', gap: 22 }}
      >
        <span
          style={{
            fontSize: 24,
            fontWeight: 700,
            fontVariantNumeric: 'tabular-nums',
            color: BrandColors.textMuted,
            width: 40,
          }}
        >
          {index}
        </span>
        <span
          style={{
            fontSize: 46,
            fontWeight: 500,
            color: BrandColors.textSecondary,
            letterSpacing: '-0.02em',
          }}
        >
          {lead}{' '}
          <span style={{ fontWeight: 800, color: BrandColors.textPrimary }}>{keyword}</span>
        </span>
      </MaskLine>
    </div>
  );
};

export const Scene00ProblemHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Pergerakan Kucing Bingung dari bawah layar menuju posisi tengah (0–38 frame)
  const catRiseProgress = interpolate(frame, [0, 38], [0, 1], {
    ...clamp,
    easing: easeOut,
  });
  const catOffsetY = 1350 * (1 - catRiseProgress);

  // 2. Camera Tracking Zoom: mengikuti kucing naik sambil zoom in (0–36),
  //    tahan close-up sejenak (36–48), lalu zoom out ke full layar (48–76).
  const getRawCamera = (f: number) => {
    const trackIn = interpolate(f, [0, 36], [0, 1], {
      ...clamp,
      easing: Easing.bezier(0.25, 0.92, 0.3, 1),
    });
    const zoomHoldPush = interpolate(f, [36, 48], [0, 0.06], {
      ...clamp,
      easing: Easing.inOut(Easing.sin),
    });
    const zoomOut = interpolate(f, [48, 76], [0, 1], {
      ...clamp,
      easing: Easing.bezier(0.45, 0, 0.2, 1),
    });

    const zoomInVal = 1.08 + 0.96 * trackIn + zoomHoldPush;
    const zoom = zoomInVal + (1.0 - zoomInVal) * zoomOut;

    const focusYIn = interpolate(trackIn, [0, 1], [1270, 970], clamp);
    const focusY = focusYIn + (960 - focusYIn) * zoomOut;

    return { focusX: 540, focusY, zoom };
  };

  // Low-pass Gaussian smoothing ringan agar transisi antar fase kamera terasa sinematik
  const getSmoothedScene00Camera = (currentFrame: number) => {
    const radius = 4;
    const sigma = 2;
    let wSum = 0;
    let fy = 0;
    let logZoom = 0;

    for (let i = -radius; i <= radius; i++) {
      const sampleF = Math.min(239, Math.max(0, currentFrame + i));
      const c = getRawCamera(sampleF);
      const w = Math.exp(-(i * i) / (2 * sigma * sigma));
      wSum += w;
      fy += c.focusY * w;
      logZoom += Math.log(c.zoom) * w;
    }

    return {
      focusX: 540,
      focusY: fy / wSum,
      zoom: Math.exp(logZoom / wSum),
    };
  };

  const camera =
    frame >= 82
      ? { focusX: 540, focusY: 960, zoom: 1 }
      : getSmoothedScene00Camera(frame);

  // Beat 1 keluar sebelum Beat 2 masuk (dua layer terpisah, tanpa pop).
  const beat1Exit = interpolate(frame, [128, 144], [0, 1], { ...clamp, easing: easeOut });
  const beat1Opacity = 1 - beat1Exit;
  const beat1Y = -28 * beat1Exit;

  // Handoff ke Scene 01.
  const exit = interpolate(frame, [225, 240], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });

  // Keraguan: "tepat?" bergoyang halus lalu diam.
  const wobbleT = Math.max(0, frame - 192);
  const wobble = Math.sin(wobbleT * 0.45) * 2.2 * Math.exp(-wobbleT / 22);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BrandColors.canvasBg,
        fontFamily: FONT_STACK,
        overflow: 'hidden',
      }}
    >
      {/* Background tetap menyala penuh agar transisi ke Scene 01 mulus tanpa kedip */}
      <CompetitionUniverseBackground frame={frame} />

      {/* Konten foreground keluar ke atas secara halus menuju Scene 01 */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 1 - exit,
          transform: `translateY(${-36 * exit}px)`,
        }}
      >
        <CameraController
          focusX={camera.focusX}
          focusY={camera.focusY}
          zoom={camera.zoom}
        >
      {/* ---------- BEAT 1 ---------- */}
      {beat1Opacity > 0 && (
        <div
          style={{
            position: 'absolute',
            top: 250,
            left: PAD,
            right: PAD,
            opacity: beat1Opacity,
            transform: `translateY(${beat1Y}px)`,
            zIndex: 15,
          }}
        >
          <div
            style={{
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.18,
              letterSpacing: '-0.035em',
              color: BrandColors.textPrimary,
            }}
          >
            <MaskLine frame={frame} start={70} exitStart={128}>Pengen ikut lomba,</MaskLine>
            <MaskLine frame={frame} start={77} exitStart={128}>tapi masih bingung</MaskLine>
            <MaskLine frame={frame} start={84} exitStart={128}>
              <span style={{ color: BrandColors.orange }}>harus mulai dari mana?</span>
            </MaskLine>
            <div style={{ width: 'fit-content', marginTop: 6 }}>
              <DrawnUnderline frame={frame} start={92} exitStart={128} color={BrandColors.orange} />
            </div>
          </div>
        </div>
      )}

      {/* ---------- BEAT 2 ---------- */}
      {frame >= 138 && (
        <div
          style={{
            position: 'absolute',
            top: 250,
            left: PAD,
            right: PAD,
            zIndex: 15,
          }}
        >
          <MaskLine
            frame={frame}
            start={140}
            exitStart={218}
            style={{
              fontSize: 40,
              fontWeight: 600,
              color: BrandColors.textMuted,
              letterSpacing: '-0.01em',
              paddingBottom: 6,
            }}
          >
            Mau…
          </MaskLine>

          <ListRow frame={frame} start={145} exitStart={218} index="01" lead="mengembangkan" keyword="skill" />
          <ListRow frame={frame} start={155} exitStart={218} index="02" lead="mencari" keyword="pengalaman" />
          <ListRow frame={frame} start={165} exitStart={218} index="03" lead="meraih" keyword="prestasi" />

          <div
            style={{
              marginTop: 30,
              fontSize: 48,
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: '-0.03em',
              color: BrandColors.textPrimary,
              whiteSpace: 'nowrap',
            }}
          >
            <MaskLine frame={frame} start={177} exitStart={218}>
              tapi belum tahu{' '}
              <span
                style={{
                  display: 'inline-block',
                  color: BrandColors.orange,
                  transformOrigin: '0% 100%',
                  transform: `rotate(${wobble}deg)`,
                }}
              >
                langkah yang tepat?
              </span>
            </MaskLine>
          </div>
        </div>
      )}

      {/* Floating Competition Dilemma Chips in surrounding negative space */}
      {/* Left Column Chips */}
      <FloatingDilemmaChip
        frame={frame}
        fps={fps}
        start={68}
        icon="🎯"
        label="Hackathon"
        left={52}
        top={900}
        accentColor="rgba(5, 83, 198, 0.28)"
        color={BrandColors.primaryDark}
        dimStartFrame={140}
      />
      <FloatingDilemmaChip
        frame={frame}
        fps={fps}
        start={74}
        icon="🗓️"
        label="Deadline H-3"
        left={36}
        top={1025}
        accentColor="rgba(255, 153, 0, 0.35)"
        color={BrandColors.orangeDark}
        dimStartFrame={140}
      />
      <FloatingDilemmaChip
        frame={frame}
        fps={fps}
        start={80}
        icon="🎨"
        label="UI/UX Design"
        left={50}
        top={1150}
        accentColor="rgba(5, 83, 198, 0.24)"
        color={BrandColors.textPrimary}
        dimStartFrame={140}
      />

      {/* Right Column Chips */}
      <FloatingDilemmaChip
        frame={frame}
        fps={fps}
        start={71}
        icon="📊"
        label="Business Plan"
        right={52}
        top={900}
        accentColor="rgba(255, 153, 0, 0.35)"
        color={BrandColors.orangeDark}
        dimStartFrame={140}
      />
      <FloatingDilemmaChip
        frame={frame}
        fps={fps}
        start={77}
        icon="👥"
        label="Cari Anggota Tim?"
        right={36}
        top={1025}
        accentColor="rgba(5, 83, 198, 0.28)"
        color={BrandColors.primaryDark}
        dimStartFrame={140}
      />
      <FloatingDilemmaChip
        frame={frame}
        fps={fps}
        start={83}
        icon="🤖"
        label="AI Innovation"
        right={50}
        top={1150}
        accentColor="rgba(14, 165, 233, 0.35)"
        color={BrandColors.textPrimary}
        dimStartFrame={140}
      />

      {/* Ilustrasi karakter: muncul dari bawah ke atas, diikuti tracking zoom kamera */}
      <div
        style={{
          position: 'absolute',
          top: 760,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          transform: `translateY(${catOffsetY}px)`,
          zIndex: 20,
        }}
      >
        <ConfusedCharacterIllustration
          frame={frame}
          fps={fps}
          startFrame={5}
          disableDefaultSlide={true}
          showDilemmaCards={frame >= 140}
        />
      </div>

      {/* Keterangan bawah */}
      <div
        style={{
          position: 'absolute',
          left: PAD,
          right: PAD,
          bottom: 300,
          zIndex: 15,
          pointerEvents: 'none',
        }}
      >
        {beat1Opacity > 0 && (
          <div style={{ opacity: beat1Opacity }}>
            <Caption frame={frame} start={98} ruleColor={BrandColors.orange}>
              Info lomba tersebar di mana-mana, syarat dan juknisnya bikin pusing.
            </Caption>
          </div>
        )}
        {frame >= 138 && (
          <Caption
            frame={frame}
            start={190}
            ruleColor={BrandColors.primary}
            title="Saatnya cari cara yang lebih pintar."
          >
            Semua jawabannya ada di satu platform.
          </Caption>
        )}
      </div>
        </CameraController>
      </div>
    </AbsoluteFill>
  );
};