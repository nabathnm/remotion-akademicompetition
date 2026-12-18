import React, { useId } from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { BrandColors } from '../styles/colors';
import { CLAMP, EASE_OUT } from '../utils/animations';

/* -------------------------------------------------------------------------- */
/*  Types & presets                                                           */
/* -------------------------------------------------------------------------- */

export interface DoodleArrowSpec {
  viewBox: string;
  /** Path batang panah */
  shaft: string;
  /** Path kepala panah (opsional; kosongkan untuk garis saja) */
  head?: string;
}

export type DoodleArrowDirection =
  | 'right'
  | 'left'
  | 'down'
  | 'up'
  | 'curved-down'
  | 'curved-right'
  | 'curved-left'
  | 'curved-up';

export const ARROW_PATHS: Record<DoodleArrowDirection, DoodleArrowSpec> = {
  right: {
    viewBox: '0 0 120 40',
    shaft: 'M6 22 Q58 10 106 20',
    head: 'M94 10 L110 20 L95 30',
  },
  left: {
    viewBox: '0 0 120 40',
    shaft: 'M114 22 Q62 10 14 20',
    head: 'M26 10 L10 20 L25 30',
  },
  down: {
    viewBox: '0 0 50 100',
    shaft: 'M25 6 Q32 48 25 88',
    head: 'M14 76 L25 92 L36 76',
  },
  up: {
    viewBox: '0 0 50 100',
    shaft: 'M25 94 Q18 52 25 12',
    head: 'M14 24 L25 8 L36 24',
  },
  'curved-down': {
    viewBox: '0 0 100 100',
    shaft: 'M14 12 C68 16 74 52 56 86',
    head: 'M43 74 L55 89 L68 78',
  },
  'curved-right': {
    viewBox: '0 0 140 70',
    shaft: 'M10 52 C45 12 95 12 126 42',
    head: 'M112 44 L128 44 L124 28',
  },
  'curved-left': {
    viewBox: '0 0 140 70',
    shaft: 'M130 52 C95 12 45 12 14 42',
    head: 'M28 44 L12 44 L16 28',
  },
  'curved-up': {
    viewBox: '0 0 100 100',
    shaft: 'M14 88 C68 84 74 48 56 14',
    head: 'M43 26 L55 11 L68 22',
  },
};

export interface DoodleArrowProps {
  width?: number;
  height?: number;

  /* ---- Animasi ---- */
  /** Aktifkan animasi menggambar. Default true */
  animate?: boolean;
  startFrame?: number;
  duration?: number;
  /** Frame mulai menghilang (fade out). Opsional */
  exitFrame?: number;
  exitDuration?: number;

  /* ---- Bentuk ---- */
  /** Preset arah panah. Default 'right' */
  direction?: DoodleArrowDirection;
  /** Path kustom (menggantikan `direction`) */
  customPath?: DoodleArrowSpec;
  /** Cermin horizontal / vertikal */
  flipX?: boolean;
  flipY?: boolean;
  /** Rotasi tambahan (derajat) */
  rotateDeg?: number;
  /** Tampilkan kepala panah. Default true */
  showHead?: boolean;
  /** Tambahkan kepala di pangkal juga (panah dua arah). Default false */
  doubleHeaded?: boolean;

  /* ---- Gaya garis ---- */
  color?: string;
  strokeWidth?: number;
  dashed?: boolean;
  dashLength?: number;
  dashGap?: number;
  strokeLinecap?: 'round' | 'butt' | 'square';
  opacity?: number;

  style?: React.CSSProperties;
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

/**
 * Reusable doodle arrow yang "digambar" bertahap (batang dulu, lalu kepala).
 * Mendukung 8 preset arah, path kustom, flip/rotasi, garis putus-putus
 * yang ikut tergambar bertahap, panah dua arah, dan fade out opsional.
 */
export const DoodleArrow: React.FC<DoodleArrowProps> = ({
  width = 120,
  height = 48,
  animate = true,
  startFrame = 0,
  duration = 18,
  exitFrame,
  exitDuration = 10,
  direction = 'right',
  customPath,
  flipX = false,
  flipY = false,
  rotateDeg = 0,
  showHead = true,
  doubleHeaded = false,
  color = BrandColors.orange,
  strokeWidth = 4.5,
  dashed = false,
  dashLength = 10,
  dashGap = 9,
  strokeLinecap = 'round',
  opacity = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const maskId = `doodle-mask-${uid}`;

  const p = !animate
    ? 1
    : interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
        ...CLAMP,
        easing: EASE_OUT,
      });

  const headP = !animate ? 1 : interpolate(p, [0.65, 1], [0, 1], CLAMP);
  const tailP = !animate ? 1 : interpolate(p, [0, 0.25], [0, 1], CLAMP);

  const exitOpacity =
    exitFrame !== undefined
      ? interpolate(frame, [exitFrame, exitFrame + exitDuration], [1, 0], CLAMP)
      : 1;

  const spec = customPath ?? ARROW_PATHS[direction];
  const visible = !animate || frame >= startFrame;

  const transforms: string[] = [];
  if (flipX) transforms.push('scaleX(-1)');
  if (flipY) transforms.push('scaleY(-1)');
  if (rotateDeg) transforms.push(`rotate(${rotateDeg}deg)`);

  // Area mask harus cukup besar agar tidak memotong batang yang tipis
  const maskPad = 400;

  return (
    <svg
      width={width}
      height={height}
      viewBox={spec.viewBox}
      fill="none"
      style={{
        overflow: 'visible',
        opacity: visible ? opacity * exitOpacity : 0,
        pointerEvents: 'none',
        transform: transforms.length ? transforms.join(' ') : undefined,
        ...style,
      }}
    >
      {/* Batang */}
      {dashed ? (
        <>
          <defs>
            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              x={-maskPad}
              y={-maskPad}
              width={maskPad * 2 + 1000}
              height={maskPad * 2 + 1000}
            >
              <path
                d={spec.shaft}
                stroke="#fff"
                strokeWidth={strokeWidth * 3}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - p}
              />
            </mask>
          </defs>
          <path
            d={spec.shaft}
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap={strokeLinecap}
            strokeDasharray={`${dashLength} ${dashGap}`}
            mask={`url(#${maskId})`}
          />
        </>
      ) : (
        <path
          d={spec.shaft}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap={strokeLinecap}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - p}
        />
      )}

      {/* Kepala di ujung */}
      {showHead && spec.head && (
        <path
          d={spec.head}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap={strokeLinecap}
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - headP}
        />
      )}

      {/* Kepala di pangkal (panah dua arah): kepala diputar 180° di titik awal batang */}
      {showHead && doubleHeaded && spec.head && (
        <g style={{ opacity: tailP }}>
          <TailHead shaft={spec.shaft} head={spec.head} color={color} strokeWidth={strokeWidth} cap={strokeLinecap} />
        </g>
      )}
    </svg>
  );
};

/**
 * Menggambar kepala panah kedua di pangkal batang. Dibuat dengan
 * memantulkan kepala ujung terhadap titik tengah batang (point reflection),
 * yang cocok untuk batang yang kurang lebih simetris.
 */
const TailHead: React.FC<{
  shaft: string;
  head: string;
  color: string;
  strokeWidth: number;
  cap: 'round' | 'butt' | 'square';
}> = ({ shaft, head, color, strokeWidth, cap }) => {
  const nums = (shaft.match(/-?\d+(\.\d+)?/g) ?? []).map(Number);
  if (nums.length < 4) return null;

  // Titik awal & akhir batang
  const sx = nums[0];
  const sy = nums[1];
  const ex = nums[nums.length - 2];
  const ey = nums[nums.length - 1];

  // Refleksi titik: P' = S + E - P  (menukar ujung dengan pangkal)
  const reflected = head.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g, (_, x, y) => {
    return `${(sx + ex - Number(x)).toFixed(2)} ${(sy + ey - Number(y)).toFixed(2)}`;
  });

  return (
    <path
      d={reflected}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap={cap}
      strokeLinejoin="round"
    />
  );
};