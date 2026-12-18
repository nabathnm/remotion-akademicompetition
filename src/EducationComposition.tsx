import React from 'react';
import { Composition, Sequence } from 'remotion';
import {
  EdukasiAudioTracks,
  Scene01EdukasiHook,
  Scene02EdukasiPoin1,
  Scene03EdukasiPoin2,
  Scene04EdukasiPoin3,
  Scene05EdukasiRecapCta,
} from './scenes/edukasi';
import { GrandLogo } from './components/GrandLogo';
import { EDUKASI_CONFIG } from './constants';

/**
 * Rangkaian Konten Edukasi Akademi Competition (540 frames / 18.0s @ 30 FPS):
 * - Scene 01: Hook & Realita Penilaian Juri (0–105)
 * - Scene 02: Poin 1 - Bedah Rubrik Juri (105–210)
 * - Scene 03: Poin 2 - Validasi Pakai Data Nyata (210–315)
 * - Scene 04: Poin 3 - Storytelling Pitch yang Tajam (315–420)
 * - Scene 05: Rangkuman & Save CTA (420–540)
 */
export const EdukasiSequence: React.FC = () => {
  const s1Dur = EDUKASI_CONFIG.scene01HookDuration; // 105
  const s2Dur = EDUKASI_CONFIG.scene02Poin1Duration; // 105
  const s3Dur = EDUKASI_CONFIG.scene03Poin2Duration; // 105
  const s4Dur = EDUKASI_CONFIG.scene04Poin3Duration; // 105
  const s5Dur = EDUKASI_CONFIG.scene05RecapDuration; // 120

  const s2Start = s1Dur; // 105
  const s3Start = s2Start + s2Dur; // 210
  const s4Start = s3Start + s3Dur; // 315
  const s5Start = s4Start + s4Dur; // 420

  return (
    <>
      <Sequence durationInFrames={s1Dur} name="Edukasi 01 - Hook & Bobot Juri">
        <Scene01EdukasiHook />
      </Sequence>

      <Sequence
        from={s2Start}
        durationInFrames={s2Dur}
        name="Edukasi 02 - Poin 1 Rubrik Juri"
      >
        <Scene02EdukasiPoin1 />
      </Sequence>

      <Sequence
        from={s3Start}
        durationInFrames={s3Dur}
        name="Edukasi 03 - Poin 2 Validasi Data"
      >
        <Scene03EdukasiPoin2 />
      </Sequence>

      <Sequence
        from={s4Start}
        durationInFrames={s4Dur}
        name="Edukasi 04 - Poin 3 Storytelling Pitch"
      >
        <Scene04EdukasiPoin3 />
      </Sequence>

      <Sequence
        from={s5Start}
        durationInFrames={s5Dur}
        name="Edukasi 05 - Recap & Save CTA"
      >
        <Scene05EdukasiRecapCta />
      </Sequence>

      {/* Logo Brand di pojok kanan atas (konsisten di semua scene) */}
      <GrandLogo />

      {/* Efek suara tersinkronisasi */}
      <EdukasiAudioTracks />
    </>
  );
};

export const EducationComposition: React.FC = () => {
  return (
    <Composition
      id="AkademiEdukasi"
      component={EdukasiSequence}
      durationInFrames={EDUKASI_CONFIG.totalDurationInFrames}
      fps={EDUKASI_CONFIG.fps}
      width={EDUKASI_CONFIG.width}
      height={EDUKASI_CONFIG.height}
    />
  );
};
