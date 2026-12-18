import { interpolate, Easing } from 'remotion';

export const WORLD_COORDINATES = {
  canvasWidth: 1080,
  canvasHeight: 1920,

  browserWidth: 940,
  browserHeight: 640,
  browserLeft: 70,
  browserTop: 640,

  toolbarHeight: 56,

  // Vertical Progression Centers in World Space
  headlineCenterY: 280,
  badge1CenterY: 425,
  badge2CenterY: 515,

  // Address bar center
  addressBarCenterX: 540,
  addressBarCenterY: 668,

  // Address bar typing click coordinate
  addressBarCursorX: 470,
  addressBarCursorY: 668,

  // Enter button coordinate
  enterButtonCursorX: 750,
  enterButtonCursorY: 668,

  // Initial cursor spawn coordinate (emerging from bottom with browser)
  cursorStartX: 540,
  cursorStartY: 1050,
} as const;

export const CAMERA_ZOOM_LEVELS = {
  verticalInspect: 1.35,
  browserApproach: 1.85,
  addressClick: 2.10,
  extremeTyping: 2.45,
  enterPullBack: 1.85,
} as const;

const clamp = {
  extrapolateLeft: 'clamp' as const,
  extrapolateRight: 'clamp' as const,
};

const smoothInOut = Easing.bezier(0.65, 0, 0.35, 1);

// Cubic Bezier trajectory for natural cursor glide
const cubicBezier = (
  t: number,
  p0: number,
  p1: number,
  p2: number,
  p3: number
): number => {
  const u = 1 - t;
  return (
    u * u * u * p0 +
    3 * u * u * t * p1 +
    3 * u * t * t * p2 +
    t * t * t * p3
  );
};

const progress = (
  frame: number,
  start: number,
  end: number,
  easing = smoothInOut
): number =>
  interpolate(frame, [start, end], [0, 1], {
    ...clamp,
    easing,
  });

export interface CameraState {
  focusX: number;
  focusY: number;
  zoom: number;
  screenTargetX: number;
  screenTargetY: number;
}

export interface CursorState {
  x: number;
  y: number;
  opacity: number;
  scale: number;
  isClicking: boolean;
  visible: boolean;
}

// --------------------------------------------------
// CURSOR TIMELINE (Extended 240-Frame Vertical Sequence)
// --------------------------------------------------

export const getCursorState = (frame: number): CursorState => {
  const startX: number = WORLD_COORDINATES.cursorStartX;
  const startY: number = WORLD_COORDINATES.cursorStartY;

  const targetX: number = WORLD_COORDINATES.addressBarCursorX;
  const targetY: number = WORLD_COORDINATES.addressBarCursorY;

  let x: number = startX;
  let y: number = startY;
  let scale = 1.1;
  let opacity = 0;
  let visible = false;

  // Phase 1 (frames 0–125): Hidden while headline and badges are introduced
  if (frame < 125) {
    visible = false;
    opacity = 0;
  }
  // Phase 2 (frames 125–134): Emerges from below and glides to address bar
  else if (frame <= 134) {
    visible = true;
    opacity = interpolate(frame, [125, 129], [0, 1], clamp);
    const t = progress(frame, 125, 134, smoothInOut);
    x = cubicBezier(t, startX, 540, 490, targetX);
    y = cubicBezier(t, startY, 920, 740, targetY);
  }
  // Phase 3 (frames 134–139): Reached address bar, clicking down
  else if (frame <= 139) {
    visible = true;
    opacity = 1;
    x = targetX;
    y = targetY;
  }
  // Phase 4 (frames 139–143): Click releases, mouse smoothly dissolves out
  else if (frame <= 143) {
    visible = true;
    opacity = interpolate(frame, [139, 143], [1, 0], clamp);
    scale = interpolate(frame, [139, 143], [1.1, 0.75], clamp);
    x = targetX;
    y = targetY;
  }
  // Phase 5 (frames 143–206): COMPLETELY HIDDEN DURING URL TYPING
  // (Only the text insertion caret is visible)
  else if (frame < 206) {
    visible = false;
    opacity = 0;
    x = targetX;
    y = targetY;
  }
  // Phase 6 (frames 206–214): URL complete, Enter badge pops, mouse reappears near URL end
  else if (frame <= 214) {
    visible = true;
    opacity = interpolate(frame, [206, 214], [0, 1], clamp);
    scale = interpolate(frame, [206, 214], [0.75, 1.1], clamp);
    x = interpolate(frame, [206, 214], [580, 600], clamp);
    y = targetY;
  }
  // Phase 7 (frames 214–222): Mouse glides to Enter badge
  else if (frame <= 222) {
    visible = true;
    opacity = 1;
    scale = 1.1;
    const t = progress(frame, 214, 222, smoothInOut);
    x = cubicBezier(t, 600, 640, 710, WORLD_COORDINATES.enterButtonCursorX);
    y = WORLD_COORDINATES.enterButtonCursorY;
  }
  // Phase 8 (frames 222+): Holding at Enter badge
  else {
    visible = true;
    opacity = 1;
    x = WORLD_COORDINATES.enterButtonCursorX;
    y = WORLD_COORDINATES.enterButtonCursorY;
  }

  // Click tactile scale feedback (address bar focus click only)
  const addressClick = frame >= 136 && frame <= 139;

  if (addressClick) {
    scale = interpolate(frame, [136, 137.5, 139], [1.1, 0.90, 1.1], clamp);
  }

  const isClicking = addressClick;

  return {
    x,
    y,
    opacity,
    scale,
    isClicking,
    visible: visible && opacity > 0,
  };
};

// --------------------------------------------------
// CAMERA TIMELINE (Extended 240-Frame Vertical Sequence)
// --------------------------------------------------

export const getCameraState = (frame: number): CameraState => {
  const centerX: number = WORLD_COORDINATES.canvasWidth / 2; // 540

  const addressY: number = WORLD_COORDINATES.addressBarCenterY; // 668

  const headlineY: number = WORLD_COORDINATES.headlineCenterY; // 280
  const badge1Y: number = WORLD_COORDINATES.badge1CenterY; // 425
  const badge2Y: number = WORLD_COORDINATES.badge2CenterY; // 515

  const readingScreenY = 820;
  const closeUpScreenY = 860;

  let zoom: number = CAMERA_ZOOM_LEVELS.verticalInspect;
  let focusX: number = centerX;
  let focusY: number = headlineY;
  let screenTargetY: number = readingScreenY;

  // Phase 1 (frames 0–45): Focused on Main Headline with comfortable reading time
  if (frame <= 45) {
    zoom = CAMERA_ZOOM_LEVELS.verticalInspect;
    focusX = centerX;
    focusY = headlineY;
    screenTargetY = readingScreenY;
  }
  // Phase 2 (frames 45–75): Vertical crane down as First Badge appears below headline
  else if (frame <= 75) {
    const t = progress(frame, 45, 75, smoothInOut);
    zoom = CAMERA_ZOOM_LEVELS.verticalInspect;
    focusX = centerX;
    focusY = interpolate(t, [0, 1], [headlineY, badge1Y]);
    screenTargetY = readingScreenY;
  }
  // Phase 3 (frames 75–105): Vertical crane down as Secondary Badge appears
  else if (frame <= 105) {
    const t = progress(frame, 75, 105, smoothInOut);
    zoom = CAMERA_ZOOM_LEVELS.verticalInspect;
    focusX = centerX;
    focusY = interpolate(t, [0, 1], [badge1Y, badge2Y]);
    screenTargetY = readingScreenY;
  }
  // Phase 4 (frames 105–136): Crane down to meet incoming browser from bottom!
  // Camera moves smoothly from badge area to address bar and deepens zoom to 1.85
  else if (frame <= 136) {
    const t = progress(frame, 105, 136, smoothInOut);
    focusX = centerX;
    focusY = interpolate(t, [0, 1], [badge2Y, addressY]);
    zoom = interpolate(
      t,
      [0, 1],
      [CAMERA_ZOOM_LEVELS.verticalInspect, CAMERA_ZOOM_LEVELS.browserApproach]
    );
    screenTargetY = interpolate(t, [0, 1], [readingScreenY, closeUpScreenY]);
  }
  // Phase 5 (frames 136–142): Address bar click & caret transition (zoom 1.85 -> 2.10)
  else if (frame <= 142) {
    const t = progress(frame, 136, 142, smoothInOut);
    focusX = interpolate(t, [0, 1], [centerX, 460]);
    focusY = addressY;
    zoom = interpolate(
      t,
      [0, 1],
      [CAMERA_ZOOM_LEVELS.browserApproach, CAMERA_ZOOM_LEVELS.addressClick]
    );
    screenTargetY = closeUpScreenY;
  }
  // Phase 6 (frames 142–204): EXTREME CINEMATIC CLOSE-UP TYPING (zoom 2.10 -> 2.45)
  // Camera gently glides horizontally following the typing flow
  else if (frame <= 204) {
    const t = progress(frame, 142, 204, smoothInOut);
    focusX = interpolate(t, [0, 1], [460, 540]);
    focusY = addressY;
    zoom = interpolate(
      t,
      [0, 1],
      [CAMERA_ZOOM_LEVELS.addressClick, CAMERA_ZOOM_LEVELS.extremeTyping]
    );
    screenTargetY = closeUpScreenY;
  }
  // Phase 7 (frames 204–216): Enter badge appears, camera pulls back to frame badge (2.45 -> 1.85)
  else if (frame <= 216) {
    const t = progress(frame, 204, 216, smoothInOut);
    focusX = interpolate(t, [0, 1], [540, 580]);
    focusY = addressY;
    zoom = interpolate(
      t,
      [0, 1],
      [CAMERA_ZOOM_LEVELS.extremeTyping, CAMERA_ZOOM_LEVELS.enterPullBack]
    );
    screenTargetY = closeUpScreenY;
  }
  // Phase 8 (frames 216–226): Enter interaction (focus on Enter badge)
  else if (frame <= 226) {
    const t = progress(frame, 216, 226, smoothInOut);
    focusX = interpolate(t, [0, 1], [580, 620]);
    focusY = addressY;
    zoom = CAMERA_ZOOM_LEVELS.enterPullBack;
    screenTargetY = closeUpScreenY;
  }
  // Phase 9 (frames 226–240): Stabilized before Scene 02 handoff
  else {
    zoom = CAMERA_ZOOM_LEVELS.enterPullBack;
    focusX = 620;
    focusY = addressY;
    screenTargetY = closeUpScreenY;
  }

  return {
    focusX,
    focusY,
    zoom,
    screenTargetX: centerX,
    screenTargetY,
  };
};
