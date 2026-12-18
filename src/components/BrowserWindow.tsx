import React from 'react';
import { BrandColors } from '../styles/colors';
import { BROWSER_DEFAULTS } from '../constants';

export interface BrowserWindowProps {
  /** Width of the browser window in pixels */
  width?: number;
  /** Height of the browser window in pixels */
  height?: number;
  /** Scale transform factor (0 to 1+) */
  scale?: number;
  /** Optional horizontal elastic scale multiplier */
  scaleX?: number;
  /** Optional vertical elastic scale multiplier */
  scaleY?: number;
  /** Rotation angle in degrees (for dual-side entrance wobble/bounce) */
  rotate?: number;
  /** Extra Y offset for left window controls during bounce */
  leftControlsOffsetY?: number;
  /** Extra Y offset for right utility icons during bounce */
  rightControlsOffsetY?: number;
  /** Window opacity (0 to 1) */
  opacity?: number;
  /** Y translation in pixels */
  translateY?: number;
  /** URL displayed in the address bar */
  url?: string;
  /** Custom URL content (e.g. TypingText component) */
  urlContent?: React.ReactNode;
  /** Whether the address bar is active/focused */
  isAddressBarActive?: boolean;
  /** Scale factor of the address bar itself (for click feedback) */
  addressBarScale?: number;
  /** Whether to show Enter key indicator */
  showEnterBadge?: boolean;
  /** Whether the Enter key is actively pressed down */
  isEnterPressed?: boolean;
  /** Whether the cursor is hovering over the Enter key */
  isEnterHovered?: boolean;
  /** Scale factor of the Enter key button (for tactile press & rebound) */
  enterButtonScale?: number;
  /** Opacity of the Enter key button (for smooth entrance) */
  enterButtonOpacity?: number;
  /** Y translation of the Enter key button (for 3D mechanical press) */
  enterButtonTranslateY?: number;
  /** Horizontal nudge translation of the Enter arrow icon */
  enterArrowTranslateX?: number;
  /** Ripple progress factor (0 to 1) for expanding click shockwave */
  enterRippleProgress?: number;
  /** Whether the address bar is in submitted state (flashes orange submit glow) */
  isAddressBarSubmitted?: boolean;
  /** Opacity multiplier (0 to 1) for submit glow & border handoff */
  submitGlowOpacity?: number;
  /** Loading progress factor (0 to 1) for address bar stream line */
  loadingProgress?: number;
  /** Opacity multiplier (0 to 1) for address bar loading line fade-out */
  loadingProgressOpacity?: number;
  /** Whether to hide the bottom browser viewport (searchbar/toolbar only mode) */
  hideViewport?: boolean;
  /** Inner content of the browser viewport */
  children?: React.ReactNode;
  /** Optional custom container styles */
  style?: React.CSSProperties;
}

/**
 * Reusable Modern Browser Window Mockup
 * Designed for high-end SaaS product presentations and Instagram Reels portrait frames.
 */
export const BrowserWindow: React.FC<BrowserWindowProps> = ({
  width = BROWSER_DEFAULTS.width,
  height = BROWSER_DEFAULTS.height,
  scale = 1,
  scaleX = 1,
  scaleY = 1,
  rotate = 0,
  leftControlsOffsetY = 0,
  rightControlsOffsetY = 0,
  opacity = 1,
  translateY = 0,
  url = BROWSER_DEFAULTS.url,
  urlContent,
  isAddressBarActive = false,
  addressBarScale = 1,
  showEnterBadge = false,
  isEnterPressed = false,
  isEnterHovered = false,
  enterButtonScale,
  enterButtonOpacity,
  enterButtonTranslateY = 0,
  enterArrowTranslateX = 0,
  enterRippleProgress = 0,
  isAddressBarSubmitted = false,
  submitGlowOpacity,
  loadingProgress = 0,
  loadingProgressOpacity = 1,
  hideViewport = false,
  children,
  style,
}) => {
  const windowHeight = hideViewport ? BROWSER_DEFAULTS.toolbarHeight : height;
  const viewportFraction = Math.max(
    0,
    Math.min(
      1,
      (windowHeight - BROWSER_DEFAULTS.toolbarHeight) /
        (BROWSER_DEFAULTS.height - BROWSER_DEFAULTS.toolbarHeight),
    ),
  );
  const borderRadius = hideViewport
    ? 18
    : 18 + (BROWSER_DEFAULTS.borderRadius - 18) * viewportFraction;
  const effectiveSubmitGlow =
    submitGlowOpacity !== undefined
      ? submitGlowOpacity
      : isAddressBarSubmitted
      ? 1
      : 0;
  const effectiveEnterScale =
    enterButtonScale !== undefined
      ? enterButtonScale
      : isEnterPressed
      ? 0.85
      : 1;

  return (
    <div
      style={{
        width,
        height: windowHeight,
        borderRadius,
        background: BrandColors.surface,
        boxShadow: BrandColors.shadowWindow,
        border: `1px solid ${BrandColors.borderSubtle}`,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        opacity,
        transform: `translateY(${translateY}px) rotate(${rotate}deg) scale(${scale * scaleX}, ${scale * scaleY})`,
        transformOrigin: '50% 50%',
        willChange: 'transform, opacity',
        ...style,
      }}
    >
      {/* Browser Chrome / Toolbar */}
      <div
        style={{
          height: BROWSER_DEFAULTS.toolbarHeight,
          background: BrandColors.canvasBgSecondary,
          borderBottom:
            hideViewport || windowHeight <= BROWSER_DEFAULTS.toolbarHeight + 2
              ? 'none'
              : `1px solid ${BrandColors.borderSubtle}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 20px',
          userSelect: 'none',
          flexShrink: 0,
        }}
      >
        {/* Left: Window Controls (Close, Minimize, Maximize) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 9,
            width: 100,
            transform: leftControlsOffsetY ? `translateY(${leftControlsOffsetY}px)` : undefined,
          }}
        >
          {/* Close button */}
          <div
            style={{
              width: 13,
              height: 13,
              borderRadius: '50%',
              backgroundColor: BrandColors.windowClose,
              border: `1px solid ${BrandColors.windowControlBorder}`,
            }}
          />
          {/* Minimize button */}
          <div
            style={{
              width: 13,
              height: 13,
              borderRadius: '50%',
              backgroundColor: BrandColors.windowMinimize,
              border: `1px solid ${BrandColors.windowControlBorder}`,
            }}
          />
          {/* Maximize button */}
          <div
            style={{
              width: 13,
              height: 13,
              borderRadius: '50%',
              backgroundColor: BrandColors.windowMaximize,
              border: `1px solid ${BrandColors.windowControlBorder}`,
            }}
          />
        </div>

        {/* Center: Modern Address Bar */}
        <div
          id="browser-address-bar"
          style={{
            position: 'relative',
            flex: 1,
            maxWidth: 560,
            height: 38,
            backgroundColor: isAddressBarSubmitted
              ? 'rgba(255, 255, 255, 0.98)'
              : '#FFFFFF',
            borderRadius: 10,
            border: isAddressBarActive
              ? `1.5px solid ${BrandColors.primary}`
              : `1px solid ${BrandColors.borderSubtle}`,
            boxShadow:
              effectiveSubmitGlow > 0
                ? `inset 0 0 0 ${1.5 * effectiveSubmitGlow}px rgba(255, 153, 0, ${effectiveSubmitGlow}), 0 0 0 ${3.5 * effectiveSubmitGlow}px rgba(255, 153, 0, ${0.32 * effectiveSubmitGlow}), 0 2px 14px rgba(255, 153, 0, ${0.28 * effectiveSubmitGlow})`
                : isAddressBarActive
                ? BrandColors.shadowAddressBarActive
                : BrandColors.shadowAddressBar,
            display: 'flex',
            alignItems: 'center',
            padding: '0 14px',
            gap: 10,
            transform: addressBarScale !== 1 ? `scale(${addressBarScale})` : undefined,
            transformOrigin: 'center center',
          }}
        >
          {/* Top Edge Web Loading Progress Indicator */}
          {loadingProgress > 0 && loadingProgressOpacity > 0 && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                height: 2.5,
                width: `${Math.min(100, loadingProgress * 100)}%`,
                background: `linear-gradient(90deg, ${BrandColors.orange}, #FFB833)`,
                boxShadow: '0 0 8px rgba(255, 153, 0, 0.85)',
                opacity: loadingProgressOpacity,
                borderRadius: '10px 0 0 0',
                pointerEvents: 'none',
              }}
            />
          )}
          {/* Lock Icon */}
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke={BrandColors.primary}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>

          {/* URL text display */}
          <div
            style={{
              flex: 1,
              fontFamily:
                'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              fontSize: 15,
              fontWeight: 500,
              color: BrandColors.textPrimary,
              letterSpacing: '-0.01em',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {urlContent ? (
              urlContent
            ) : url ? (
              <>
                <span
                  style={{
                    color: BrandColors.textMuted,
                    marginRight: 2,
                    fontWeight: 500,
                  }}
                >
                  https://
                </span>
                <span style={{ fontWeight: 600 }}>{url}</span>
              </>
            ) : (
              <span style={{ color: BrandColors.textMuted, fontSize: 14 }}>
                Search or enter website URL...
              </span>
            )}
          </div>

          {/* Enter key badge indicator when typing/submitting */}
          {showEnterBadge && (
            <div
              style={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '4px 10px',
                borderRadius: 7,
                opacity: enterButtonOpacity !== undefined ? enterButtonOpacity : 1,
                backgroundColor: isEnterPressed
                  ? BrandColors.orange
                  : isEnterHovered
                  ? 'rgba(255, 153, 0, 0.16)'
                  : BrandColors.orangeMuted,
                color: isEnterPressed
                  ? BrandColors.white
                  : isEnterHovered
                  ? BrandColors.orangeDark
                  : BrandColors.orange,
                border: `1.5px solid ${
                  isEnterPressed
                    ? BrandColors.orangeDark
                    : isEnterHovered
                    ? BrandColors.orange
                    : BrandColors.borderOrange
                }`,
                fontSize: 12,
                fontWeight: 800,
                fontFamily: 'system-ui, -apple-system, sans-serif',
                transform: `translateY(${enterButtonTranslateY}px) scale(${effectiveEnterScale})`,
                transformOrigin: 'center center',
                boxShadow: isEnterPressed
                  ? '0 0 0 #E08500, inset 0 2px 4px rgba(0, 0, 0, 0.38), 0 0 16px rgba(255, 153, 0, 0.7)'
                  : isEnterHovered
                  ? '0 3px 0 #E08500, 0 4px 12px rgba(255, 153, 0, 0.35)'
                  : '0 2px 0 #E08500, 0 2px 5px rgba(255, 153, 0, 0.2)',
              }}
            >
              {/* Expanding ripple wave on click */}
              {enterRippleProgress > 0 && enterRippleProgress < 1 && (
                <>
                  <div
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '50%',
                      width: '100%',
                      height: '100%',
                      borderRadius: 9,
                      border: `2px solid ${BrandColors.orange}`,
                      transform: `translate(-50%, -50%) scale(${1 + enterRippleProgress * 0.95})`,
                      opacity: (1 - enterRippleProgress) * 0.95,
                      boxShadow: `0 0 10px ${BrandColors.orange}`,
                      pointerEvents: 'none',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '50%',
                      width: '100%',
                      height: '100%',
                      borderRadius: 12,
                      background: BrandColors.orange,
                      filter: 'blur(6px)',
                      transform: `translate(-50%, -50%) scale(${1 + enterRippleProgress * 0.65})`,
                      opacity: (1 - enterRippleProgress) * 0.45,
                      pointerEvents: 'none',
                    }}
                  />
                </>
              )}

              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  transform: enterArrowTranslateX ? `translateX(${enterArrowTranslateX}px)` : undefined,
                }}
              >
                <polyline points="9 10 4 15 9 20" />
                <path d="M20 4v7a4 4 0 0 1-4 4H4" />
              </svg>
              <span>Enter</span>
            </div>
          )}

          {/* Refresh / Reload Icon */}
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke={BrandColors.textMuted}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2" />
          </svg>
        </div>

        {/* Right: Window utility icons / visual balance */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: 12,
            width: 100,
            transform: rightControlsOffsetY ? `translateY(${rightControlsOffsetY}px)` : undefined,
          }}
        >
          {/* Share icon */}
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke={BrandColors.textMuted}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <polyline points="16 6 12 2 8 6" />
            <line x1="12" y1="2" x2="12" y2="15" />
          </svg>
          {/* More options (3 dots) */}
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke={BrandColors.textMuted}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="1.5" />
            <circle cx="19" cy="12" r="1.5" />
            <circle cx="5" cy="12" r="1.5" />
          </svg>
        </div>
      </div>

      {/* Browser Viewport Area (Hidden in searchbar-only mode) */}
      {!hideViewport && (
        <div
          style={{
            flex: 1,
            backgroundColor: BrandColors.surface,
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {children || null}
        </div>
      )}
    </div>
  );
};
