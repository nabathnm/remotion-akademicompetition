/**
 * Asset Mapping untuk stiker kucing dan aset brand aktual di folder `public/`.
 * Setiap key mereferensikan nama file aktual hasil inspeksi `public/`.
 */

export type CatPoseId =
  | 'bingung'
  | 'laptop'
  | 'laptopError'
  | 'pelukis'
  | 'hp'
  | 'sosmed';

export interface CatAssetMeta {
  id: CatPoseId;
  file: string;
  alt: string;
  poseDescription: string;
  recommendedScenes: string[];
  /** Scale tambahan untuk memotong margin transparan pada PNG tertentu */
  innerScale?: number;
  /** Apakah file memiliki transparansi asli (PNG cutout) */
  isTransparentCutout?: boolean;
}

export const CAT_STICKER_ASSETS: Record<CatPoseId, CatAssetMeta> = {
  bingung: {
    id: 'bingung',
    file: 'kucing-bingung.jpg',
    alt: 'Stiker Kucing Bingung',
    poseDescription: 'Kucing oranye-putih ekspresi bingung dengan tanda tanya',
    recommendedScenes: ['Scene 1 (Hook)', 'Scene 4 Stage 1 (Research)'],
    innerScale: 1,
  },
  laptop: {
    id: 'laptop',
    file: 'kucing-laptop.jpg',
    alt: 'Stiker Kucing Mengetik di Komputer',
    poseDescription: 'Kucing serius mengetik di meja komputer',
    recommendedScenes: ['Scene 2 (Introduction)', 'Scene 4 Stage 2 (Wireframe)'],
    innerScale: 1.04,
  },
  laptopError: {
    id: 'laptopError',
    file: 'kucing-laptop-eror.png',
    alt: 'Stiker Kucing Menangis Depan Laptop Error',
    poseDescription: 'Kucing menangis menghadapi layar error (bad UX pain point)',
    recommendedScenes: ['Scene 1 (Hook Pain Point)', 'Scene 4 Stage 1 (Research)'],
    innerScale: 1.02,
  },
  pelukis: {
    id: 'pelukis',
    file: 'kucing-pelukis.png',
    alt: 'Stiker Kucing Pelukis / UI Designer',
    poseDescription: 'Anak kucing pakai topi baret, kumis, palet warna & kuas',
    recommendedScenes: ['Scene 3 (UI Side)', 'Scene 4 Stage 3 (UI Design)'],
    innerScale: 1.03,
  },
  hp: {
    id: 'hp',
    file: 'kucing-hp.jpg',
    alt: 'Stiker Kucing Memegang Smartphone',
    poseDescription: 'Kucing memegang dan mengarahkan iPhone untuk dicoba',
    recommendedScenes: ['Scene 3 (UX Side)', 'Scene 4 Stage 4 (Prototype)'],
    innerScale: 1.03,
  },
  sosmed: {
    id: 'sosmed',
    file: 'kucing-sosmed.png',
    alt: 'Stiker Kucing Kreator Digital',
    poseDescription: 'Kucing pakai kacamata, AirPods, Canva & Instagram dengan ekspresi ceria',
    recommendedScenes: ['Scene 5 (Closing & CTA)'],
    innerScale: 1.32,
    isTransparentCutout: false,
  },
};

export const BRAND_ASSETS = {
  grandLogo: 'grand-logo.png',
  websiteHero: 'website-hero.jpg',
} as const;

export const UIUX_SFX_ASSETS = {
  whoosh: 'audio/sfx/whoosh.wav',
  pop: 'audio/sfx/pop.wav',
  ding: 'audio/sfx/ding.wav',
  chime: 'audio/sfx/chime.wav',
  typing: 'audio/sfx/typing.mp3',
} as const;
