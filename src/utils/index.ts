// ==================== DESIGN SYSTEM, MOTION & SVGS ====================
export * from '../design-system';
export * from '../motion';
export * from '../svg';

// ==================== BRANDING ====================
export { AkademiLogo, type AkademiLogoProps } from '../components/AkademiLogo';
export { GrandLogo, type GrandLogoProps } from '../components/GrandLogo';

// ==================== BACKGROUNDS ====================
export { CompetitionUniverseBackground } from '../components/CompetitionUniverseBackground';
export {
  CreamCollageBackground,
  type CreamCollageBackgroundProps,
} from '../components/CreamCollageBackground';

// ==================== CHARACTERS ====================
export {
  ConfusedCharacterIllustration,
  type ConfusedCharacterIllustrationProps,
} from '../components/ConfusedCharacterIllustration';

// ==================== INTERFACE & MOCKUPS ====================
export {
  BrowserWindow,
  type BrowserWindowProps,
} from '../components/BrowserWindow';
export { HeroSection, type HeroSectionProps } from '../components/HeroSection';
export {
  LoadingScreen,
  type LoadingScreenProps,
} from '../components/LoadingScreen';
export { PhoneMockup, type PhoneMockupProps } from '../components/PhoneMockup';
export {
  WebsiteNavbar,
  type WebsiteNavbarProps,
} from '../components/WebsiteNavbar';

// ==================== TYPOGRAPHY ====================
export {
  AnimatedHeadline,
  TypewriterLine,
  type AnimatedHeadlineProps,
  type TypewriterLineProps,
} from '../components/AnimatedText';
export { TypingText, type TypingTextProps } from '../components/TypingText';

// ==================== BADGES & CARDS ====================
export {
  AnimatedBadge,
  type AnimatedBadgeProps,
} from '../components/AnimatedBadge';
export {
  FloatingDilemmaChip,
  type FloatingDilemmaChipProps,
} from '../components/FloatingDilemmaChip';
export {
  FloatingFeatureCard,
  type FloatingFeatureCardProps,
} from '../components/FloatingFeatureCard';
export {
  KeywordPill,
  KEYWORD_PILL_THEMES,
  type KeywordPillProps,
  type KeywordPillTheme,
} from '../components/KeywordPill';

// ==================== STICKERS & DECORATIONS ====================
export { CatSticker, type CatStickerProps } from '../components/CatSticker';
export {
  FloatingSticker,
  type FloatingStickerProps,
} from '../components/FloatingSticker';
export {
  SpeechBubble,
  type SpeechBubbleProps,
} from '../components/SpeechBubble';
export { StickyNote, type StickyNoteProps } from '../components/StickyNote';
export { DoodleArrow, type DoodleArrowProps } from '../components/DoodleArrow';

// ==================== OVERLAYS, CAMERA & AUDIO ====================
export {
  CameraController,
  type CameraControllerProps,
} from '../components/CameraController';
export { Cursor, type CursorProps } from '../components/Cursor';
export {
  SceneTransition,
  type SceneTransitionProps,
} from '../components/SceneTransition';
export { AudioTracks } from '../components/AudioTracks';
export { UiUxAudioTracks } from '../components/UiUxAudioTracks';

// ==================== UTILS (ASSETS & TIMING) ====================
export * from './assets';
export * from './timing';
export { getSmoothedCameraState, type SmoothCameraOptions } from './smoothCamera';
