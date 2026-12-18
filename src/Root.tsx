import React from 'react';
import { MainPromoComposition } from './Composition';
import { EducationComposition } from './EducationComposition';
import { UiUxCompetitionReelComposition } from './compositions/UiUxCompetitionReel';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Promo Utama Akademi Competition (630 frames / 21.0s) */}
      <MainPromoComposition />

      {/* Konten Edukasi Reels - 3 Rahasia Menang Lomba (540 frames / 18.0s) */}
      <EducationComposition />

      {/* Konten Edukasi Reels - What Is UI/UX Competition? (1800 frames / 60.0s) */}
      <UiUxCompetitionReelComposition />
    </>
  );
};
