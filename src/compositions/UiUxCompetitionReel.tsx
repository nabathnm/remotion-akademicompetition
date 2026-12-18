import React from 'react';
import { Composition, Sequence } from 'remotion';
import {
  Scene01Hook,
  Scene02Introduction,
  Scene03Ui,
  Scene04Ux,
  Scene04Workflow,
  Scene05Closing,
} from '../scenes/uiux';
import { GrandLogo } from '../components/GrandLogo';
import { UiUxAudioTracks } from '../components/UiUxAudioTracks';
import { UIUX_REEL_CONFIG, UIUX_SCENES } from '../utils/timing';

/**
 * Educational UI/UX Competition Reel — "What Is UI/UX Competition?"
 * 1080 × 1920 px (9:16 Portrait), 30 FPS, 60 Seconds (1800 Frames)
 */
export const UiUxCompetitionReelSequence: React.FC = () => {
  return (
    <>
      <Sequence
        from={UIUX_SCENES.scene01Hook.start}
        durationInFrames={UIUX_SCENES.scene01Hook.duration}
        name="UI/UX 01 - Hook (0-5s)"
      >
        <Scene01Hook />
      </Sequence>

      <Sequence
        from={UIUX_SCENES.scene02Intro.start}
        durationInFrames={UIUX_SCENES.scene02Intro.duration}
        name="UI/UX 02 - Introduction (5-15s)"
      >
        <Scene02Introduction />
      </Sequence>

      <Sequence
        from={UIUX_SCENES.scene03Ui.start}
        durationInFrames={UIUX_SCENES.scene03Ui.duration}
        name="UI/UX 03 - UI"
      >
        <Scene03Ui />
      </Sequence>

      <Sequence
        from={UIUX_SCENES.scene04Ux.start}
        durationInFrames={UIUX_SCENES.scene04Ux.duration}
        name="UI/UX 04 - UX"
      >
        <Scene04Ux />
      </Sequence>

      <Sequence
        from={UIUX_SCENES.scene04Workflow.start}
        durationInFrames={UIUX_SCENES.scene04Workflow.duration}
        name="UI/UX 04 - Workflow Board (35-50s)"
      >
        <Scene04Workflow />
      </Sequence>

      <Sequence
        from={UIUX_SCENES.scene05Closing.start}
        durationInFrames={UIUX_SCENES.scene05Closing.duration}
        name="UI/UX 05 - Conclusion & CTA (50-60s)"
      >
        <Scene05Closing />
      </Sequence>

      {/* Logo Akademi Competition konsisten di pojok kanan atas */}
      <GrandLogo width={270} top={48} right={48} />

      {/* SFX & Optional External Voice-Over Layer */}
      <UiUxAudioTracks />
    </>
  );
};

export const UiUxCompetitionReelComposition: React.FC = () => {
  return (
    <Composition
      id="UiUxCompetitionReel"
      component={UiUxCompetitionReelSequence}
      durationInFrames={UIUX_REEL_CONFIG.totalDurationInFrames}
      fps={UIUX_REEL_CONFIG.fps}
      width={UIUX_REEL_CONFIG.width}
      height={UIUX_REEL_CONFIG.height}
    />
  );
};
