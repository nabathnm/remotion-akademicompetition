import React from 'react';
import { Audio, Sequence, interpolate, staticFile } from 'remotion';
import { VIDEO_CONFIG } from '../constants';

/**
 * AudioTracks Component
 * Synchronized sound effects layer utilizing official sound effects from my-video:
 * - whoosh.wav: Scene transitions, card reveals, and camera crane sweeps
 * - pop.wav: Dilemma chips, question marks, badges, and button popups
 * - ding.wav: ListRow bullet reveals, address bar click, and Enter key press
 * - chime.wav: Grand victory celebration chime on Homepage Reveal
 */
export const AudioTracks: React.FC = () => {
  const scene00Start = 0;
  const scene01Start = VIDEO_CONFIG.scene00DurationInFrames; // 240
  const scene02Start = scene01Start + VIDEO_CONFIG.scene01DurationInFrames; // 480
  const scene03Start = scene02Start + VIDEO_CONFIG.scene02DurationInFrames; // 540

  return (
    <>
      {/* ========================================================
          SCENE 00: PROBLEM HOOK & DILEMMA (0 – 240 frames / 0–8s)
      ======================================================== */}
      {/* Intro whoosh as confused cat rises from bottom & camera tracks in */}
      <Sequence from={scene00Start + 4} durationInFrames={22} name="SFX - Intro Cat Rise & Track">
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.35} />
      </Sequence>

      {/* Cat card settle & first question mark pop */}
      <Sequence from={scene00Start + 17} durationInFrames={15} name="SFX - Question Pop 1">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.35} />
      </Sequence>

      {/* Secondary question mark pop */}
      <Sequence from={scene00Start + 23} durationInFrames={15} name="SFX - Question Pop 2">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.3} />
      </Sequence>

      {/* Camera zoom out to full screen */}
      <Sequence from={scene00Start + 48} durationInFrames={22} name="SFX - Zoom Out Whoosh">
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.32} />
      </Sequence>

      {/* Floating dilemma chips popping in during zoom-out */}
      <Sequence from={scene00Start + 68} durationInFrames={15} name="SFX - Dilemma Chip Pop 1">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.24} />
      </Sequence>
      <Sequence from={scene00Start + 74} durationInFrames={15} name="SFX - Dilemma Chip Pop 2">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.24} />
      </Sequence>
      <Sequence from={scene00Start + 80} durationInFrames={15} name="SFX - Dilemma Chip Pop 3">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.24} />
      </Sequence>

      {/* Beat 1 Underline whoosh */}
      <Sequence from={scene00Start + 92} durationInFrames={18} name="SFX - Underline Whoosh">
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.22} />
      </Sequence>

      {/* Beat 2 ListRows (Skill, Pengalaman, Prestasi) - Crisp Dings */}
      <Sequence from={scene00Start + 145} durationInFrames={20} name="SFX - ListRow 01 Skill">
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={scene00Start + 155} durationInFrames={20} name="SFX - ListRow 02 Pengalaman">
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={scene00Start + 165} durationInFrames={20} name="SFX - ListRow 03 Prestasi">
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.4} />
      </Sequence>

      {/* Beat 2 Punchline pop ("tapi belum tahu langkah yang tepat?") */}
      <Sequence from={scene00Start + 177} durationInFrames={15} name="SFX - Punchline Pop">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.3} />
      </Sequence>

      {/* Transition Scene 00 -> Scene 01 (Lifting up whoosh) */}
      <Sequence from={scene00Start + 228} durationInFrames={22} name="SFX - Transition 00 to 01">
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.4} />
      </Sequence>

      {/* ========================================================
          SCENE 01: BROWSER DISCOVERY & TYPING (240 – 480 frames / 8–16s)
      ======================================================== */}
      {/* Badge 1 ("Roadmap & Strategi Persiapan") entrance pop */}
      <Sequence from={scene01Start + 45} durationInFrames={15} name="SFX - Badge 1 Pop">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.38} />
      </Sequence>

      {/* Badge 2 ("100+ Kurasi Lomba Terpercaya") entrance pop */}
      <Sequence from={scene01Start + 75} durationInFrames={15} name="SFX - Badge 2 Pop">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.38} />
      </Sequence>

      {/* Browser window dual-side bounce whoosh */}
      <Sequence from={scene01Start + 105} durationInFrames={22} name="SFX - Browser Entrance Whoosh">
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.38} />
      </Sequence>

      {/* Mouse clicks on address bar (frame 136) */}
      <Sequence from={scene01Start + 136} durationInFrames={15} name="SFX - Address Bar Click">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.42} />
      </Sequence>

      {/* URL Typing Sound (frames 145 to 202, synchronized with TypingText) */}
      <Sequence from={scene01Start + 145} durationInFrames={57} name="SFX - URL Typing">
        <Audio
          src={staticFile('audio/sfx/typing.mp3')}
          volume={(f) =>
            interpolate(f, [0, 5, 50, 56], [0, 0.45, 0.45, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        />
      </Sequence>

      {/* Enter button keycap pops up (frame 204) */}
      <Sequence from={scene01Start + 204} durationInFrames={15} name="SFX - Enter Badge Pop">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.42} />
      </Sequence>

      {/* Enter key physically pressed down and submitted (frame 222) */}
      <Sequence from={scene01Start + 222} durationInFrames={22} name="SFX - Enter Press Ding">
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.48} />
      </Sequence>

      {/* Transition Scene 01 -> Scene 02 (Camera pull-back whoosh) */}
      <Sequence from={scene01Start + 232} durationInFrames={22} name="SFX - Transition 01 to 02">
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.4} />
      </Sequence>

      {/* ========================================================
          SCENE 02: PLATFORM LOADING SCREEN (480 – 540 frames / 16–18s)
      ======================================================== */}
      {/* Logo spring overshoot pop */}
      <Sequence from={scene02Start + 8} durationInFrames={15} name="SFX - Loading Logo Pop">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.32} />
      </Sequence>

      {/* Loading progress reaches 100% complete ding */}
      <Sequence from={scene02Start + 48} durationInFrames={20} name="SFX - Loading 100% Ding">
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.38} />
      </Sequence>

      {/* Transition Scene 02 -> Scene 03 (Viewport unfold whoosh) */}
      <Sequence from={scene02Start + 52} durationInFrames={22} name="SFX - Transition 02 to 03">
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.42} />
      </Sequence>

      {/* ========================================================
          SCENE 03: HOMEPAGE REVEAL & CALL TO ACTION (540 – 630 frames / 18–21s)
      ======================================================== */}
      {/* Grand Homepage Reveal celebration chime */}
      <Sequence from={scene03Start + 4} durationInFrames={50} name="SFX - Homepage Reveal Chime">
        <Audio src={staticFile('audio/sfx/chime.wav')} volume={0.65} />
      </Sequence>

      {/* CTA Button & Floating 3D side badges pop */}
      <Sequence from={scene03Start + 30} durationInFrames={15} name="SFX - CTA & Badges Pop">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.36} />
      </Sequence>

      {/* Hero bundle cards slide in from right whoosh */}
      <Sequence from={scene03Start + 36} durationInFrames={22} name="SFX - Cards Slide Whoosh">
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.36} />
      </Sequence>

      {/* Final Outro victory ding */}
      <Sequence from={scene03Start + 58} durationInFrames={25} name="SFX - Outro Ding">
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.42} />
      </Sequence>
    </>
  );
};

export default AudioTracks;
