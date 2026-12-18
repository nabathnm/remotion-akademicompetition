import React from 'react';

export interface BlockStarProps {
  /** Size (width & height) in pixels (default: 64) */
  size?: number;
  /** Custom width override in pixels */
  width?: number;
  /** Custom height override in pixels */
  height?: number;
  /** Unique ID prefix for SVG linear gradient (default: 'block_star') */
  idPrefix?: string;
  /** Optional custom inline styles */
  style?: React.CSSProperties;
  /** Optional CSS class name */
  className?: string;
}

/**
 * 8-Point Block Star SVG Component
 * Sourced from src/svg/block-star.tsx with authentic brand orange gradient.
 */
export const BlockStar: React.FC<BlockStarProps> = ({
  size = 200,
  width,
  height,
  idPrefix = 'block_star',
  style,
  className,
}) => {
  const w = width ?? size;
  const h = height ?? size;
  const gradId = `${idPrefix}_grad`;

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 2326 2326"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      className={className}
    >
      <path
        d="M1394.5 604.107L1821.67 176.939L2149.06 504.33L1721.89 931.5H2326V1394.5H1721.89L2149.06 1821.67L1821.67 2149.06L1394.5 1721.89V2326H931.5V1721.89L504.328 2149.06L176.938 1821.67L604.107 1394.5H0V931.5H604.107L176.938 504.33L504.328 176.939L931.5 604.111V0H1394.5V604.107Z"
        fill={`url(#${gradId})`}
      />
      <defs>
        <linearGradient
          id={gradId}
          x1="270.89"
          y1="34.4137"
          x2="-326.597"
          y2="1089.75"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FF9900" />
          <stop offset="1" stopColor="#995C00" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default BlockStar;
