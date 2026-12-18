/**
 * Timing & Voice-Over Synchronization Configuration
 * Target: 1080 × 1920 px (9:16 Vertical), 30 FPS
 * Synchronized directly to `public/audio/vo/uiux.wav` (74.04s)
 * dengan pre-roll 45 frame (1.5s) di Scene 1 untuk menyorot proses UI/UX yang buruk.
 */

export const UIUX_REEL_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 30,
  totalDurationInFrames: 2280, // 76.0s (45f intro zoom + 74.04s VO + hold)
} as const;

export const UIUX_SCENES = {
  scene01Hook: {
    start: 0,
    duration: 280, // 0.0s – 9.0s (diperpanjang untuk fokus proses UI/UX jelek -> zoom out -> stiker kucing)
    cues: {
      phoneIn: 2,
      badStep1Tap: 16, // Tap "Menu 04A?" -> muncul peringatan ribet
      badStep2Tap: 56, // Tap "Form B?" -> muncul modal bertumpuk "Langkah #8"
      badStep3Error: 96, // Tap "Lanjut??" -> UI bergetar & error
      zoomOutStart: 130, // Kamera zoom out ke full layar
      confusedCatIn: 140, // Stiker kucing muncul setelah/saat zoom out
      bubbleIn: 152, // Bubble chat "Kok jelek ya?"
      lightbulbIdea: 200, // ~5.8s (VO: "Kayaknya fitur ini bisa dibuat lebih simpel deh!")
      transitionStart: 254,
    },
  },
  scene02Intro: {
    start: 280,
    duration: 339, // 9.0s – 20.3s
    cues: {
      headlineStart: 8,
      teacherCatIn: 52,
      phoneLeftIn: 134,
      keywordVisual: 154,
      phoneRightIn: 216,
      keywordUx: 236,
      summaryBridge: 274,
      transitionStart: 323,
    },
  },
  scene03Ui: {
    start: 619,
    duration: 336, // 20.63s – 31.83s (tepat sampai jeda VO "sampai layout.")
    cues: {
      catIn: 8,
      phoneIn: 20,
      hlColors: 52,   // 64f (2.13s)
      hlIcons: 116,   // 62f (2.07s)
      hlButtons: 178, // 58f (1.93s)
      hlLayout: 236,  // 54f (1.80s)
      closing: 290,   // 46f (1.53s) — pose bangga & final UI sebelum transisi
    },
  },
  scene04Ux: {
    start: 955,
    duration: 352, // 31.83s – 43.57s (sampai scene04Workflow 1307)
    cues: {
      catIn: 10,
      flowStart: 60,
      step2: 130,
      step3: 190,
      hlEasyToUse: 50,
      hlUserJourney: 120,
      hlUserExperience: 220,
    },
  },
  scene04Workflow: {
    start: 1307,
    duration: 375, // 43.57s – 56.07s
    cues: {
      boardIn: 4,
      stage1Research: 35,
      stage2Wireframe: 145,
      stage3UiDesign: 220,
      stage4Prototype: 290,
      transitionStart: 359,
    },
  },
  scene05Closing: {
    start: 1682,
    duration: 598, // 56.07s – 76.0s
    cues: {
      headlineIn: 10,
      heroPhoneIn: 26,
      celebrationCatIn: 42,
      trophySparklesIn: 58,
      solutionPillIn: 195,
      gatherToCta: 370,
      ctaCardIn: 382,
      websiteTypeStart: 435,
      endCardHoldStart: 475,
    },
  },
} as const;

/** Active Voice-Over track stored in `public/audio/vo/uiux.wav` */
export const UIUX_AUDIO_CONFIG = {
  voiceOverFile: 'audio/vo/uiux.wav' as string | null,
  voiceOverDelayFrames: 45, // 1.5s fokus proses UI/UX jelek sebelum VO masuk
  voiceOverVolume: 1.0,
} as const;
