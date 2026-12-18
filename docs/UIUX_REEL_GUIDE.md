# Panduan Kustomisasi: `UiUxCompetitionReel` ("What Is UI/UX Competition?")

Video edukasi **1080 × 1920 px (9:16)**, **30 FPS**, durasi **75 detik (2250 frame)** untuk **Akademi Competition**, tersinkronisasi penuh dengan Voice-Over `public/audio/vo/uiux.wav`.

---

## 1. Cara Menambahkan / Mengganti Audio Voice-Over (VO)

1. Simpan file audio VO (misalnya `.mp3` atau `.wav`) ke dalam folder `public/audio/vo/` (saat ini aktif menggunakan `public/audio/vo/uiux.wav` yang disalin dari `src/scenes/uiux/uiux.wav`).
2. Buka file `src/utils/timing.ts` dan ubah `UIUX_AUDIO_CONFIG.voiceOverFile`:
   ```ts
   export const UIUX_AUDIO_CONFIG = {
     voiceOverFile: 'audio/vo/uiux.wav',
     voiceOverVolume: 1.0,
   };
   ```
3. Seluruh SFX di `src/components/UiUxAudioTracks.tsx` tetap berjalan paralel (volume halus agar tidak menutupi vokal VO).

---

## 2. Cara Mengganti Aset Stiker Kucing

Seluruh mapping file gambar aktual di folder `public/` berada di satu file terpusat: **`src/utils/assets.ts`** (`CAT_STICKER_ASSETS`).

| Pose Key | File Aktual di `public/` | Dipakai di Scene |
| :--- | :--- | :--- |
| `bingung` | `kucing-bingung.jpg` | Scene 1 (Hook), Scene 4 (Research) |
| `laptopError` | `kucing-laptop-eror.png` | Scene 1 (Frustrasi UX Buruk) |
| `laptop` | `kucing-laptop.jpg` | Scene 2 (Intro), Scene 4 (Wireframe) |
| `pelukis` | `kucing-pelukis.png` | Scene 3 (Left UI), Scene 4 (UI Design) |
| `hp` | `kucing-hp.jpg` | Scene 3 (Right UX), Scene 4 (Prototype) |
| `sosmed` | `kucing-sosmed.png` | Scene 5 (Closing & CTA) |

Untuk mengganti gambar stiker, cukup letakkan gambar baru di `public/` dan ubah properti `file` (serta `innerScale` atau `isTransparentCutout` jika perlu) di `src/utils/assets.ts`.

---

## 3. Cara Menyesuaikan Timing Scene & Cue Animasi

Semua timing terpusat di **`src/utils/timing.ts`**:
- `UIUX_SCENES.scene01Hook` (`start: 0`, `duration: 270` → 0–9.0 detik; VO mulai pada frame 45 setelah proses UI/UX jelek tampil)
- `UIUX_SCENES.scene02Intro` (`start: 270`, `duration: 339` → 9.0–20.3 detik)
- `UIUX_SCENES.scene03UiVsUx` (`start: 609`, `duration: 698` → 20.3–43.57 detik)
- `UIUX_SCENES.scene04Workflow` (`start: 1307`, `duration: 375` → 43.57–56.07 detik)
- `UIUX_SCENES.scene05Closing` (`start: 1682`, `duration: 598` → 56.07–76.0 detik)

Setiap objek `cues` (seperti `hlColors`, `hlIcons`, `stage2Wireframe`, `websiteTypeStart`) mengendalikan momen munculnya elemen maupun highlight keyword agar sinkron tepat dengan kalimat VO Anda.

---

## 4. Render Preview & Video Final MP4 (H.264)

- **Preview interaktif di Remotion Studio**:
  ```powershell
  npm run dev
  ```
- **Render video final MP4 (1080 × 1920, H.264)**:
  ```powershell
  npx remotion render src/index.ts UiUxCompetitionReel out/what-is-uiux-competition.mp4 --codec=h264
  ```
