export interface CameraKeyframeState {
  focusX: number;
  focusY: number;
  zoom: number;
}

export const floatLoop = (
  frame: number,
  amplitude = 8,
  speed = 0.08,
  phase = 0,
): number => Math.sin(frame * speed + phase) * amplitude;

export const continuousRotate = (
  frame: number,
  degPerFrame = 0.45,
): number => frame * degPerFrame;

export const parallaxOffset = (frame: number, factor = 0.25): number =>
  -frame * factor;

/**
 * Deterministic Gaussian low-pass filter for multi-keyframe camera paths.
 */
export const smoothCameraPath = (
  frame: number,
  sampleFn: (f: number) => CameraKeyframeState,
  lastFrame: number,
  radius = 6,
): CameraKeyframeState => {
  const sigma = radius / 2;
  let wSum = 0;
  let fx = 0;
  let fy = 0;
  let logZoom = 0;

  for (let i = -radius; i <= radius; i++) {
    const f = Math.min(lastFrame, Math.max(0, frame + i));
    const s = sampleFn(f);
    const w = Math.exp(-(i * i) / (2 * sigma * sigma));

    wSum += w;
    fx += s.focusX * w;
    fy += s.focusY * w;
    logZoom += Math.log(s.zoom) * w;
  }

  return {
    focusX: fx / wSum,
    focusY: fy / wSum,
    zoom: Math.exp(logZoom / wSum),
  };
};
