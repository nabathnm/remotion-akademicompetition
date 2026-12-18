import { getCameraState } from './cameraTimeline';

type CameraState = ReturnType<typeof getCameraState>;

export interface SmoothCameraOptions {
  /** Jumlah frame di kiri/kanan yang ikut dirata-ratakan. Makin besar = makin halus (tapi makin "malas"). */
  radius?: number;
  /** Lebar kurva Gaussian. Default = radius / 2. */
  sigma?: number;
  /** Frame terakhir scene, supaya sampling tidak melewati ujung timeline. */
  lastFrame?: number;
}

/**
 * Low-pass filter deterministik untuk kamera.
 * Cocok untuk Remotion: hasilnya hanya bergantung pada nomor frame, tanpa state.
 *
 * - focusX/focusY/screenTarget dirata-ratakan secara linear
 * - zoom dirata-ratakan di ruang log (zoom 1 -> 2 terasa sama cepat dengan 2 -> 4)
 */
export function getSmoothedCameraState(
  frame: number,
  options: SmoothCameraOptions = {},
): CameraState {
  const { radius = 10, lastFrame = Infinity } = options;
  const sigma = options.sigma ?? radius / 2;

  let wSum = 0;
  let fx = 0;
  let fy = 0;
  let logZoom = 0;
  let sx = 0;
  let sy = 0;
  let hasSx = true;
  let hasSy = true;

  for (let i = -radius; i <= radius; i++) {
    const f = Math.min(lastFrame, Math.max(0, frame + i));
    const s = getCameraState(f);
    const w = Math.exp(-(i * i) / (2 * sigma * sigma));

    wSum += w;
    fx += s.focusX * w;
    fy += s.focusY * w;
    logZoom += Math.log(s.zoom) * w;

    if (s.screenTargetX === undefined) hasSx = false;
    else sx += s.screenTargetX * w;
    if (s.screenTargetY === undefined) hasSy = false;
    else sy += s.screenTargetY * w;
  }

  const base = getCameraState(frame);

  return {
    ...base,
    focusX: fx / wSum,
    focusY: fy / wSum,
    zoom: Math.exp(logZoom / wSum),
    screenTargetX: hasSx ? sx / wSum : base.screenTargetX,
    screenTargetY: hasSy ? sy / wSum : base.screenTargetY,
  };
}