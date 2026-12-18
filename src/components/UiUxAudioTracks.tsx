import React from 'react';
import { Audio, Sequence, interpolate, staticFile } from 'remotion';
import { UIUX_AUDIO_CONFIG, UIUX_REEL_CONFIG, UIUX_SCENES } from '../utils/timing';
import { UIUX_SFX_ASSETS } from '../utils/assets';

/**
 * UiUxAudioTracks
 * Lapisan SFX tersinkronisasi untuk "What Is UI/UX Competition?" (1800 frame / 60s),
 * dilengkapi slot Voice-Over eksternal yang dapat diaktifkan lewat `UIUX_AUDIO_CONFIG.voiceOverFile`.
 */
export const UiUxAudioTracks: React.FC = () => {
  const s1 = UIUX_SCENES.scene01Hook;
  const s2 = UIUX_SCENES.scene02Intro;
  const s3Ui = UIUX_SCENES.scene03Ui;
  const s4Ux = UIUX_SCENES.scene04Ux;
  const s4 = UIUX_SCENES.scene04Workflow;
  const s5 = UIUX_SCENES.scene05Closing;

  return (
    <>
      {/* Optional External Voice-Over Track (offset 45f agar proses UI/UX jelek tampil dulu) */}
      {UIUX_AUDIO_CONFIG.voiceOverFile && (
        <Sequence
          from={UIUX_AUDIO_CONFIG.voiceOverDelayFrames}
          durationInFrames={
            UIUX_REEL_CONFIG.totalDurationInFrames -
            UIUX_AUDIO_CONFIG.voiceOverDelayFrames
          }
          name="VO - Main Narration"
        >
          <Audio
            src={staticFile(UIUX_AUDIO_CONFIG.voiceOverFile)}
            volume={UIUX_AUDIO_CONFIG.voiceOverVolume}
          />
        </Sequence>
      )}

      {/* ==================== SCENE 1: HOOK (0–270) ==================== */}
      <Sequence from={s1.start + s1.cues.phoneIn} durationInFrames={20} name="SFX - S1 Phone In">
        <Audio src={staticFile(UIUX_SFX_ASSETS.whoosh)} volume={0.32} />
      </Sequence>
      <Sequence from={s1.start + s1.cues.badStep1Tap} durationInFrames={14} name="SFX - S1 Bad Tap 1">
        <Audio src={staticFile(UIUX_SFX_ASSETS.pop)} volume={0.28} />
      </Sequence>
      <Sequence from={s1.start + s1.cues.badStep2Tap} durationInFrames={14} name="SFX - S1 Bad Tap 2">
        <Audio src={staticFile(UIUX_SFX_ASSETS.pop)} volume={0.3} />
      </Sequence>
      <Sequence from={s1.start + s1.cues.badStep3Error} durationInFrames={16} name="SFX - S1 Bad Tap Error">
        <Audio src={staticFile(UIUX_SFX_ASSETS.pop)} volume={0.34} />
      </Sequence>
      <Sequence from={s1.start + s1.cues.zoomOutStart} durationInFrames={22} name="SFX - S1 Zoom Out">
        <Audio src={staticFile(UIUX_SFX_ASSETS.whoosh)} volume={0.3} />
      </Sequence>
      <Sequence from={s1.start + s1.cues.confusedCatIn} durationInFrames={16} name="SFX - S1 Cat Pop">
        <Audio src={staticFile(UIUX_SFX_ASSETS.pop)} volume={0.35} />
      </Sequence>
      <Sequence from={s1.start + s1.cues.bubbleIn} durationInFrames={16} name="SFX - S1 Bubble Pop">
        <Audio src={staticFile(UIUX_SFX_ASSETS.pop)} volume={0.28} />
      </Sequence>
      <Sequence from={s1.start + s1.cues.lightbulbIdea} durationInFrames={22} name="SFX - S1 Lightbulb Ding">
        <Audio src={staticFile(UIUX_SFX_ASSETS.ding)} volume={0.42} />
      </Sequence>
      <Sequence from={s1.start + s1.cues.transitionStart} durationInFrames={20} name="SFX - S1 to S2 Whoosh">
        <Audio src={staticFile(UIUX_SFX_ASSETS.whoosh)} volume={0.35} />
      </Sequence>

      {/* ==================== SCENE 2: INTRODUCTION (150–450) ==================== */}
      <Sequence from={s2.start + s2.cues.teacherCatIn} durationInFrames={18} name="SFX - S2 Teacher Cat">
        <Audio src={staticFile(UIUX_SFX_ASSETS.pop)} volume={0.34} />
      </Sequence>
      <Sequence from={s2.start + s2.cues.phoneLeftIn} durationInFrames={20} name="SFX - S2 Left Phone">
        <Audio src={staticFile(UIUX_SFX_ASSETS.whoosh)} volume={0.28} />
      </Sequence>
      <Sequence from={s2.start + s2.cues.keywordVisual} durationInFrames={18} name="SFX - S2 Beautiful Design">
        <Audio src={staticFile(UIUX_SFX_ASSETS.ding)} volume={0.32} />
      </Sequence>
      <Sequence from={s2.start + s2.cues.phoneRightIn} durationInFrames={20} name="SFX - S2 Right Phone">
        <Audio src={staticFile(UIUX_SFX_ASSETS.whoosh)} volume={0.28} />
      </Sequence>
      <Sequence from={s2.start + s2.cues.keywordUx} durationInFrames={18} name="SFX - S2 Great Experience">
        <Audio src={staticFile(UIUX_SFX_ASSETS.ding)} volume={0.34} />
      </Sequence>
      <Sequence from={s2.start + s2.cues.transitionStart} durationInFrames={20} name="SFX - S2 to S3 Whoosh">
        <Audio src={staticFile(UIUX_SFX_ASSETS.whoosh)} volume={0.35} />
      </Sequence>

      {/* ==================== SCENE 3: UI & UX ==================== */}
      <Sequence from={s3Ui.start + s3Ui.cues.catIn} durationInFrames={16} name="SFX - S3 UI Cat Pop">
        <Audio src={staticFile(UIUX_SFX_ASSETS.pop)} volume={0.3} />
      </Sequence>
      <Sequence from={s3Ui.start + s3Ui.cues.hlColors} durationInFrames={16} name="SFX - S3 Colors">
        <Audio src={staticFile(UIUX_SFX_ASSETS.pop)} volume={0.25} />
      </Sequence>
      <Sequence from={s3Ui.start + s3Ui.cues.hlIcons} durationInFrames={16} name="SFX - S3 Icons">
        <Audio src={staticFile(UIUX_SFX_ASSETS.pop)} volume={0.25} />
      </Sequence>
      <Sequence from={s3Ui.start + s3Ui.cues.hlButtons} durationInFrames={16} name="SFX - S3 Buttons">
        <Audio src={staticFile(UIUX_SFX_ASSETS.pop)} volume={0.25} />
      </Sequence>
      <Sequence from={s3Ui.start + s3Ui.cues.hlLayout} durationInFrames={18} name="SFX - S3 Layout">
        <Audio src={staticFile(UIUX_SFX_ASSETS.ding)} volume={0.3} />
      </Sequence>

      <Sequence from={s4Ux.start} durationInFrames={20} name="SFX - S3 Switch to UX">
        <Audio src={staticFile(UIUX_SFX_ASSETS.whoosh)} volume={0.3} />
      </Sequence>
      <Sequence from={s4Ux.start + s4Ux.cues.catIn} durationInFrames={16} name="SFX - S3 UX Cat Pop">
        <Audio src={staticFile(UIUX_SFX_ASSETS.pop)} volume={0.3} />
      </Sequence>
      <Sequence from={s4Ux.start + s4Ux.cues.step2} durationInFrames={18} name="SFX - S3 UX Step 2">
        <Audio src={staticFile(UIUX_SFX_ASSETS.pop)} volume={0.28} />
      </Sequence>
      <Sequence from={s4Ux.start + s4Ux.cues.step3} durationInFrames={20} name="SFX - S3 UX Step 3">
        <Audio src={staticFile(UIUX_SFX_ASSETS.ding)} volume={0.35} />
      </Sequence>
      <Sequence from={s4Ux.start + s4Ux.duration - 16} durationInFrames={20} name="SFX - S3 to S4 Whoosh">
        <Audio src={staticFile(UIUX_SFX_ASSETS.whoosh)} volume={0.35} />
      </Sequence>

      {/* ==================== SCENE 4: WORKFLOW (1050–1500) ==================== */}
      <Sequence from={s4.start + s4.cues.stage1Research} durationInFrames={16} name="SFX - S4 Stage 1">
        <Audio src={staticFile(UIUX_SFX_ASSETS.pop)} volume={0.3} />
      </Sequence>
      <Sequence from={s4.start + s4.cues.stage2Wireframe} durationInFrames={18} name="SFX - S4 Stage 2">
        <Audio src={staticFile(UIUX_SFX_ASSETS.pop)} volume={0.3} />
      </Sequence>
      <Sequence from={s4.start + s4.cues.stage3UiDesign} durationInFrames={18} name="SFX - S4 Stage 3">
        <Audio src={staticFile(UIUX_SFX_ASSETS.pop)} volume={0.32} />
      </Sequence>
      <Sequence from={s4.start + s4.cues.stage4Prototype} durationInFrames={22} name="SFX - S4 Stage 4">
        <Audio src={staticFile(UIUX_SFX_ASSETS.ding)} volume={0.36} />
      </Sequence>
      <Sequence from={s4.start + s4.cues.transitionStart} durationInFrames={20} name="SFX - S4 to S5 Whoosh">
        <Audio src={staticFile(UIUX_SFX_ASSETS.whoosh)} volume={0.35} />
      </Sequence>

      {/* ==================== SCENE 5: CLOSING & CTA (1637–2250) ==================== */}
      <Sequence from={s5.start + s5.cues.celebrationCatIn} durationInFrames={42} name="SFX - S5 Celebration Chime">
        <Audio src={staticFile(UIUX_SFX_ASSETS.chime)} volume={0.34} />
      </Sequence>
      <Sequence from={s5.start + s5.cues.solutionPillIn} durationInFrames={18} name="SFX - S5 Solution Pill Ding">
        <Audio src={staticFile(UIUX_SFX_ASSETS.ding)} volume={0.28} />
      </Sequence>
      <Sequence from={s5.start + s5.cues.ctaCardIn} durationInFrames={20} name="SFX - S5 CTA Card Whoosh">
        <Audio src={staticFile(UIUX_SFX_ASSETS.whoosh)} volume={0.26} />
      </Sequence>
      <Sequence from={s5.start + s5.cues.websiteTypeStart} durationInFrames={36} name="SFX - S5 Website Typing">
        <Audio
          src={staticFile(UIUX_SFX_ASSETS.typing)}
          volume={(f) =>
            interpolate(f, [0, 4, 30, 35], [0, 0.36, 0.36, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>
      <Sequence from={s5.start + s5.cues.endCardHoldStart} durationInFrames={24} name="SFX - S5 End Card Ding">
        <Audio src={staticFile(UIUX_SFX_ASSETS.ding)} volume={0.38} />
      </Sequence>
    </>
  );
};
