import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { EDUKASI_CONFIG } from '../../constants';

/**
 * EdukasiAudioTracks Component
 * Lapisan efek suara (SFX) tersinkronisasi untuk konten edukasi 540 frame.
 */
export const EdukasiAudioTracks: React.FC = () => {
  const s1Start = 0;
  const s2Start = s1Start + EDUKASI_CONFIG.scene01HookDuration; // 105
  const s3Start = s2Start + EDUKASI_CONFIG.scene02Poin1Duration; // 210
  const s4Start = s3Start + EDUKASI_CONFIG.scene03Poin2Duration; // 315
  const s5Start = s4Start + EDUKASI_CONFIG.scene04Poin3Duration; // 420

  return (
    <>
      {/* Scene 01: Hook & Chart */}
      <Sequence from={s1Start + 2} durationInFrames={16} name="Edu SFX - Badge Pop">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.34} />
      </Sequence>
      <Sequence from={s1Start + 42} durationInFrames={20} name="Edu SFX - Chart Whoosh">
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.3} />
      </Sequence>

      {/* Scene 02: Poin 1 */}
      <Sequence from={s2Start} durationInFrames={20} name="Edu SFX - Scene 2 Transition">
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={s2Start + 34} durationInFrames={16} name="Edu SFX - Poin 1 Right Pop">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={s2Start + 50} durationInFrames={18} name="Edu SFX - Check 1 Ding">
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.28} />
      </Sequence>
      <Sequence from={s2Start + 60} durationInFrames={18} name="Edu SFX - Check 2 Ding">
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.28} />
      </Sequence>
      <Sequence from={s2Start + 70} durationInFrames={18} name="Edu SFX - Check 3 Ding">
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.32} />
      </Sequence>

      {/* Scene 03: Poin 2 */}
      <Sequence from={s3Start} durationInFrames={20} name="Edu SFX - Scene 3 Transition">
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={s3Start + 34} durationInFrames={16} name="Edu SFX - Poin 2 Right Pop">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={s3Start + 66} durationInFrames={20} name="Edu SFX - +3x Badge Ding">
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.38} />
      </Sequence>

      {/* Scene 04: Poin 3 */}
      <Sequence from={s4Start} durationInFrames={20} name="Edu SFX - Scene 4 Transition">
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={s4Start + 48} durationInFrames={16} name="Edu SFX - Node 1 Pop">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.26} />
      </Sequence>
      <Sequence from={s4Start + 58} durationInFrames={16} name="Edu SFX - Node 2 Pop">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.26} />
      </Sequence>
      <Sequence from={s4Start + 68} durationInFrames={16} name="Edu SFX - Node 3 Pop">
        <Audio src={staticFile('audio/sfx/pop.wav')} volume={0.3} />
      </Sequence>

      {/* Scene 05: Recap & Save CTA */}
      <Sequence from={s5Start} durationInFrames={20} name="Edu SFX - Scene 5 Transition">
        <Audio src={staticFile('audio/sfx/whoosh.wav')} volume={0.35} />
      </Sequence>
      <Sequence from={s5Start + 22} durationInFrames={18} name="Edu SFX - Recap 1 Ding">
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.28} />
      </Sequence>
      <Sequence from={s5Start + 30} durationInFrames={18} name="Edu SFX - Recap 2 Ding">
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.28} />
      </Sequence>
      <Sequence from={s5Start + 38} durationInFrames={18} name="Edu SFX - Recap 3 Ding">
        <Audio src={staticFile('audio/sfx/ding.wav')} volume={0.32} />
      </Sequence>
      <Sequence from={s5Start + 50} durationInFrames={40} name="Edu SFX - CTA Chime">
        <Audio src={staticFile('audio/sfx/chime.wav')} volume={0.42} />
      </Sequence>
    </>
  );
};
