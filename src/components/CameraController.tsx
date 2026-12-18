import React from 'react';
import { useVideoConfig } from 'remotion';

export interface CameraControllerProps {
  focusX: number;
  focusY: number;
  zoom: number;
  screenTargetX?: number;
  screenTargetY?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

// Buang noise floating point (bukan pembulatan ke piksel, jadi gerakan tetap sub-pixel halus)
const r = (n: number, p = 1000) => Math.round(n * p) / p;

export const CameraController: React.FC<CameraControllerProps> = ({
  focusX,
  focusY,
  zoom,
  screenTargetX,
  screenTargetY,
  children,
  style,
}) => {
  const { width, height } = useVideoConfig();

  const targetScreenX = screenTargetX ?? width / 2;
  const targetScreenY = screenTargetY ?? height / 2;

  // Titik fokus dikunci ke target layar.
  const translateX = targetScreenX - focusX * zoom;
  const translateY = targetScreenY - focusY * zoom;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width,
        height,
        transformOrigin: '0 0',
        transform: `translate3d(${r(translateX)}px, ${r(translateY)}px, 0) scale(${r(zoom, 10000)})`,
        willChange: 'transform',
        backfaceVisibility: 'hidden',
        ...style,
      }}
    >
      {children}
    </div>
  );
};