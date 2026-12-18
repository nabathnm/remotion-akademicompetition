/**
 * Global Video & Scene Configuration Constants
 * Format: Instagram Reels (1080 × 1920, 9:16 Portrait, 30 FPS)
 */

export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 30,
  // Scene 00: Problem Hook & User Dilemma (0–240 frames / 8.0 seconds)
  scene00DurationInFrames: 240, // 8.0 seconds
  // Combined Scene 01: Vertical Sequential Reveal, Camera Crane Tracking, URL Typing & Enter Interaction (240–480 frames)
  scene01DurationInFrames: 240, // 8.0 seconds
  // Scene 02: Website Loading Screen (480–540 frames)
  scene02DurationInFrames: 60, // 2.0 seconds
  // Scene 03: Homepage Reveal & Showcase (540–630 frames)
  scene03DurationInFrames: 90, // 3.0 seconds
  // Total Promo Duration:
  totalOpeningDurationInFrames: 630, // 21.0 seconds
  aspectRatio: '9:16',
} as const;

export const BROWSER_DEFAULTS = {
  width: 940,
  height: 640,
  borderRadius: 20,
  toolbarHeight: 56,
  url: 'akademicompetition.com',
} as const;

/**
 * Sound Design Timing Markers for Scene 01 (Opening, Typing & Enter)
 * Global frame timestamps for audio SFX synchronization.
 */
export const OPENING_SOUND_MARKERS = {
  /** Mouse click on address bar to focus and activate cursor (Phase D: frame 77) */
  mouseClickFrame: 77,
  /** First keystroke frame (Phase E: frame 85) */
  typingStartFrame: 85,
  /** Last keystroke frame (Phase E: frame 140) */
  typingEndFrame: 140,
  /** Enter key press action to submit the URL (Phase F: frame 152) */
  enterKeyPressFrame: 152,
} as const;

/**
 * Educational Content Configuration (9:16 Instagram Reels, 30 FPS)
 * Topic: "3 Rahasia Menang Lomba dari Nol"
 */
export const EDUKASI_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 30,
  scene01HookDuration: 105, // 3.5s
  scene02Poin1Duration: 105, // 3.5s
  scene03Poin2Duration: 105, // 3.5s
  scene04Poin3Duration: 105, // 3.5s
  scene05RecapDuration: 120, // 4.0s
  totalDurationInFrames: 540, // 18.0s
} as const;
