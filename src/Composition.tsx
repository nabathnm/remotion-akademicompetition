import React from 'react';
import { Composition, Sequence } from 'remotion';
import { Scene00ProblemHook } from './scenes/Scene00ProblemHook';
import { Scene01Browser } from './scenes/Scene01Browser';
import { Scene03Loading } from './scenes/Scene03Loading';
import { Scene04HomepageReveal } from './scenes/Scene04HomepageReveal';
import { GrandLogo } from './components/GrandLogo';
import { AudioTracks } from './components/AudioTracks';
import { VIDEO_CONFIG } from './constants';

/**
 * Main Combined Motion Graphic:
 * - Scene 00: Problem Hook & User Dilemma (0–240 frames / 8.0s)
 * - Scene 01: Browser Entrance, Camera Tracking, URL Typing & Enter (240–480 frames / 8.0s)
 * - Scene 02: Website Loading Screen (480–540 frames / 2.0s)
 * - Scene 03: Homepage Reveal & Showcase (540–630 frames / 3.0s)
 * Total duration: 630 frames (21.0 seconds at 30 FPS)
 */
export const MainPromoSequence: React.FC = () => {
  const scene00Duration = VIDEO_CONFIG.scene00DurationInFrames; // 240
  const scene01Duration = VIDEO_CONFIG.scene01DurationInFrames; // 240
  const scene02Duration = VIDEO_CONFIG.scene02DurationInFrames; // 60
  const scene03Duration = VIDEO_CONFIG.scene03DurationInFrames; // 90

  const scene01Start = scene00Duration; // 240
  const scene02Start = scene01Start + scene01Duration; // 480
  const scene03Start = scene02Start + scene02Duration; // 540

  return (
    <>
      {/* Scene 00: Problem Hook & User Dilemma */}
      <Sequence
        durationInFrames={scene00Duration}
        name="Scene 00 - Problem Hook"
      >
        <Scene00ProblemHook />
      </Sequence>

      {/* Scene 01: Browser Entrance, Cinematic Camera Zoom, Cursor Tracking & URL Typing */}
      <Sequence
        from={scene01Start}
        durationInFrames={scene01Duration}
        name="Scene 01 - Browser, Camera & Typing"
      >
        <Scene01Browser showGrandLogo={false} showCornerStars={false} />
      </Sequence>

      {/* Scene 02: Website Loading Screen */}
      <Sequence
        from={scene02Start}
        durationInFrames={scene02Duration}
        name="Scene 02 - Website Loading"
      >
        <Scene03Loading />
      </Sequence>

      {/* Scene 03: Homepage Reveal */}
      <Sequence
        from={scene03Start}
        durationInFrames={scene03Duration}
        name="Scene 03 - Homepage Reveal"
      >
        <Scene04HomepageReveal />
      </Sequence>

      {/* Top Right Corner Brand Logo (persistent across all scenes) */}
      <GrandLogo />

      {/* Synchronized Sound Effects Layer (SFX from my-video) */}
      <AudioTracks />
    </>
  );
};

export const MainPromoComposition: React.FC = () => {
  return (
    <Composition
      id="AkademiPromo"
      component={MainPromoSequence}
      durationInFrames={VIDEO_CONFIG.totalOpeningDurationInFrames}
      fps={VIDEO_CONFIG.fps}
      width={VIDEO_CONFIG.width}
      height={VIDEO_CONFIG.height}
    />
  );
};
