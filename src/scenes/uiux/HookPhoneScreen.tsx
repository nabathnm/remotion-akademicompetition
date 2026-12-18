import React from 'react';
import { interpolate } from 'remotion';
import { BrandColors } from '../../styles/colors';
import { VectorIcon } from '../../svg';
import { CLAMP, EASE_IN_OUT, EASE_OUT, progress } from '../../utils/animations';
import { UIUX_SCENES } from '../../utils/timing';

export interface HookPhoneScreenProps {
  frame: number;
  cues: (typeof UIUX_SCENES)['scene01Hook']['cues'];
  ideaActive: boolean;
  simpleOverlayP: number;
}

const LEGACY_MENU_TILES = [
  { label: 'Menu 04A', bg: '#1E88E5', edge: '#1565C0' },
  { label: 'Klik 2x u/ buka', bg: '#FB8C00', edge: '#E65100' },
  { label: 'Form B (Rev.3)', bg: '#8E24AA', edge: '#6A1B9A' },
  { label: 'Reset Data', bg: '#43A047', edge: '#2E7D32' },
] as const;

const LEGACY_TABLE_ROWS = [
  ['No. Reg', 'Kode', 'Status', 'Tgl'],
  ['0004-A/11', '04A-REV3', 'PENDING', '12/03/14'],
  ['0005-B/11', '04B-REV1', 'BLM LKP', '12/03/14'],
  ['0006-A/11', '04A-REV3', 'PENDING', '13/03/14'],
] as const;

const LEGACY_NAV_TABS = [
  { icon: 'home', label: 'Utama', active: true },
  { icon: 'search', label: 'Cari Data', active: false },
  { icon: 'star', label: 'Kode 04A', active: false },
  { icon: 'user', label: 'Admin', active: false },
] as const;

const SIMPLE_NAV_TABS = [
  { icon: 'home', active: true },
  { icon: 'search', active: false },
  { icon: 'star', active: false },
  { icon: 'user', active: false },
] as const;

/**
 * Konten layar smartphone untuk Scene 1 (Hook):
 * transisi dari UI lawas yang membingungkan menuju UI modern yang simpel.
 */
export const HookPhoneScreen: React.FC<HookPhoneScreenProps> = ({
  frame,
  cues,
  ideaActive,
  simpleOverlayP,
}) => {
  const tap1Active = frame >= cues.badStep1Tap;
  const tap2Active = frame >= cues.badStep2Tap;
  const tap3Active = frame >= cues.badStep3Error;

  // Koordinat presisi tombol di dalam viewport PhoneMockup (width=450 -> inner=420, topNavbar=48, pad=20):
  // - Top Navbar (h=48) di y=0..48
  // - Banner (h=52) di y=68..120
  // - Grid mulai y=134: Row 1 ("Menu 04A") center=(113, 160), Row 2 ("Form B (Rev.3)") center=(113, 222)
  // - Modal mulai y=270: Tombol ("Ya") center=(115, 392)
  const cursorX = interpolate(
    frame,
    [
      0,
      cues.badStep1Tap,
      cues.badStep1Tap + 8,
      cues.badStep2Tap,
      cues.badStep2Tap + 8,
      cues.badStep3Error,
    ],
    [220, 113, 113, 113, 113, 115],
    { ...CLAMP, easing: EASE_IN_OUT },
  );
  const cursorY = interpolate(
    frame,
    [
      0,
      cues.badStep1Tap,
      cues.badStep1Tap + 8,
      cues.badStep2Tap,
      cues.badStep2Tap + 8,
      cues.badStep3Error,
    ],
    [260, 160, 160, 222, 222, 392],
    { ...CLAMP, easing: EASE_IN_OUT },
  );

  const isTapping =
    (frame >= cues.badStep1Tap && frame <= cues.badStep1Tap + 5) ||
    (frame >= cues.badStep2Tap && frame <= cues.badStep2Tap + 5) ||
    (frame >= cues.badStep3Error && frame <= cues.badStep3Error + 5);

  const modalAppearP = progress(frame, cues.badStep2Tap + 2, 12, EASE_OUT);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#FFF9E5',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'Tahoma, Verdana, Arial, sans-serif',
        color: '#333333',
        boxSizing: 'border-box',
      }}
    >
      {/* Legacy Top Navbar (sesak & kaku, warnanya menyatu dengan topbar mockup) */}
      <div
        style={{
          height: 48,
          padding: '0 14px',
          backgroundColor: '#1565C0',
          borderBottom: '2px solid #0D47A1',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: '#FFFFFF',
          flexShrink: 0,
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              padding: '3px 7px',
              backgroundColor: '#0D47A1',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: 4,
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            ☰ MENU
          </span>
          <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: -0.2 }}>
            SIPEL Mobile v2.3
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              padding: '3px 7px',
              backgroundColor: '#FB8C00',
              borderRadius: 4,
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            ? Help
          </span>
        </div>
      </div>

      {/* Isi Konten Utama Bad UI */}
      <div
        style={{
          flex: 1,
          padding: 20,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          minHeight: 0,
          boxSizing: 'border-box',
        }}
      >
        {/* Banner solid berwarna: satu gaya, hanya warna yang berubah (tinggi tetap 52) */}
        <div
          style={{
            height: 52,
            padding: '0 14px',
            backgroundColor: tap3Active ? '#E53935' : tap1Active ? '#FB8C00' : '#1E88E5',
            borderRadius: 6,
            color: '#FFFFFF',
            fontSize: 14,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            boxSizing: 'border-box',
          }}
        >
          {tap3Active
            ? 'ERROR 0x04A: Langkah #1–#7 belum lengkap'
            : tap1Active
            ? 'PERINGATAN: Isi Form B terlebih dahulu'
            : 'INFO: Pilih salah satu dari 12 langkah'}
        </div>

        {/* Tile menu: warna cerah tanpa makna (Reset Data justru hijau, tampak "aman") */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {LEGACY_MENU_TILES.map((item, idx) => {
            const isPressed =
              (idx === 0 && tap1Active && !tap2Active) ||
              (idx === 2 && tap2Active && !tap3Active);

            return (
              <div
                key={item.label}
                style={{
                  height: 52,
                  padding: '0 10px',
                  borderRadius: 6,
                  backgroundColor: item.bg,
                  boxShadow: isPressed ? `0 1px 0 ${item.edge}` : `0 3px 0 ${item.edge}`,
                  filter: isPressed ? 'brightness(0.85)' : 'none',
                  fontSize: 14,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  transform: isPressed ? 'translateY(2px) scale(0.97)' : 'scale(1)',
                  boxSizing: 'border-box',
                }}
              >
                {item.label}
              </div>
            );
          })}
        </div>

        {/* Dialog standar dengan backdrop, teks pertanyaan membingungkan */}
        {tap2Active && (
          <>
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(0,0,0,0.4)',
                opacity: modalAppearP,
                zIndex: 10,
              }}
            />
            <div
              style={{
                position: 'relative',
                zIndex: 20,
                marginTop: 8,
                padding: 16,
                borderRadius: 8,
                backgroundColor: '#FFFFFF',
                border: '2px solid #FB8C00',
                boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
                transform: `scale(${interpolate(modalAppearP, [0, 1], [0.95, 1], CLAMP)})`,
                opacity: modalAppearP,
                boxSizing: 'border-box',
              }}
            >
              <div style={{ height: 24, fontSize: 16, fontWeight: 700, color: '#E65100', lineHeight: '24px' }}>
                Konfirmasi (Langkah #8/12)
              </div>
              <div style={{ height: 44, fontSize: 13, color: '#555555', marginTop: 6, lineHeight: '20px' }}>
                Apakah Anda tidak ingin membatalkan input kode 04A sebelum kembali ke menu utama?
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <div
                  style={{
                    flex: 1,
                    height: 40,
                    backgroundColor: '#43A047',
                    filter: tap3Active ? 'brightness(0.8)' : 'none',
                    borderRadius: 6,
                    color: '#FFFFFF',
                    fontSize: 14,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: tap3Active ? '0 1px 0 #2E7D32' : '0 3px 0 #2E7D32',
                    boxSizing: 'border-box',
                  }}
                >
                  Ya
                </div>
                <div
                  style={{
                    flex: 1,
                    height: 40,
                    backgroundColor: '#E53935',
                    borderRadius: 6,
                    color: '#FFFFFF',
                    fontSize: 14,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 3px 0 #B71C1C',
                    boxSizing: 'border-box',
                  }}
                >
                  Tidak
                </div>
              </div>
            </div>
          </>
        )}

        {/* Tabel padat berwarna, teks kecil, singkatan tidak jelas */}
        <div
          style={{
            border: '1px solid #1E88E5',
            backgroundColor: '#FFFFFF',
            fontSize: 11,
            color: '#555555',
            boxSizing: 'border-box',
          }}
        >
          {LEGACY_TABLE_ROWS.map((row, r) => (
            <div
              key={r}
              style={{
                display: 'grid',
                gridTemplateColumns: '1.2fr 1fr 1fr 0.8fr',
                padding: '6px 8px',
                backgroundColor: r === 0 ? '#1E88E5' : r % 2 === 0 ? '#FFF3C4' : '#FFFFFF',
                color: r === 0 ? '#FFFFFF' : '#555555',
                fontWeight: r === 0 ? 700 : 400,
              }}
            >
              {row.map((c, ci) => (
                <span
                  key={c}
                  style={
                    r > 0 && ci === 2
                      ? { color: c === 'PENDING' ? '#E65100' : '#C62828', fontWeight: 700 }
                      : undefined
                  }
                >
                  {c}
                </span>
              ))}
            </div>
          ))}
        </div>

        <div style={{ fontSize: 11, color: '#777777', display: 'flex', gap: 6, alignItems: 'center' }}>
          <span style={{ width: 12, height: 12, border: '1px solid #888888', backgroundColor: '#FFFFFF', display: 'inline-block' }} />
          Saya telah membaca syarat dan ketentuan (v2.3.1)
        </div>

        {/* Footer versi lawas */}
        <div
          style={{
            marginTop: 'auto',
            fontSize: 10,
            color: '#8D6E63',
            textAlign: 'center',
            borderTop: '1px solid #E0D6B8',
            paddingTop: 8,
          }}
        >
          SIPEL Mobile v2.3.1 (build 20140912) · Hubungi Admin: 0812-xxxx-xxxx
        </div>
      </div>

      {/* Legacy Bottom Navbar (kaku & sempit) */}
      <div
        style={{
          height: 56,
          paddingBottom: 10,
          paddingLeft: 10,
          paddingRight: 10,
          backgroundColor: '#EFE6C8',
          borderTop: '2px solid #C5B896',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          flexShrink: 0,
          boxSizing: 'border-box',
        }}
      >
        {LEGACY_NAV_TABS.map((tab) => (
          <div
            key={tab.label}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
              padding: '4px 10px',
              borderRadius: 4,
              backgroundColor: tab.active ? '#1565C0' : 'transparent',
              color: tab.active ? '#FFFFFF' : '#5D4037',
              fontSize: 10,
              fontWeight: 700,
            }}
          >
            <VectorIcon name={tab.icon} size={15} color={tab.active ? '#FFFFFF' : '#5D4037'} />
            <span>{tab.label}</span>
          </div>
        ))}
      </div>

      {/* Kursor sentuh */}
      {frame < cues.zoomOutStart && (
        <div
          style={{
            position: 'absolute',
            left: cursorX,
            top: cursorY,
            width: 34,
            height: 34,
            borderRadius: '50%',
            backgroundColor: isTapping ? 'rgba(239, 68, 68, 0.45)' : 'rgba(15, 23, 42, 0.28)',
            border: '3px solid #FFFFFF',
            boxShadow: '0 6px 14px rgba(0,0,0,0.28)',
            transform: `translate(-50%, -50%) scale(${isTapping ? 0.8 : 1})`,
            zIndex: 30,
          }}
        />
      )}

      {/* Reveal UI simpel */}
      {ideaActive && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#F8FAFF',
            display: 'flex',
            flexDirection: 'column',
            clipPath: `inset(${(1 - simpleOverlayP) * 100}% 0 0 0)`,
            zIndex: 40,
          }}
        >
          {/* Clean Modern Top Navbar */}
          <div
            style={{
              height: 52,
              padding: '0 22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid #E2ECF8',
              backgroundColor: '#F8FAFF',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: BrandColors.primary,
                }}
              />
              <span
                style={{
                  fontSize: 17,
                  fontWeight: 900,
                  color: BrandColors.textPrimary,
                  letterSpacing: -0.3,
                }}
              >
                Akademi App
              </span>
            </div>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                backgroundColor: BrandColors.primaryMuted,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <VectorIcon name="user" size={16} color={BrandColors.primary} />
            </div>
          </div>

          {/* Clean Center Content */}
          <div
            style={{
              flex: 1,
              padding: 26,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 20,
            }}
          >
            <div
              style={{
                padding: '8px 16px',
                borderRadius: 99,
                backgroundColor: '#DCFCE7',
                color: '#15803D',
                fontSize: 17,
                fontWeight: 900,
                alignSelf: 'flex-start',
              }}
            >
              ✨ Versi Lebih Simpel!
            </div>
            <div
              style={{
                fontSize: 30,
                fontWeight: 900,
                color: BrandColors.textPrimary,
                lineHeight: 1.2,
              }}
            >
              1 Langkah, Langsung Selesai
            </div>
            <div
              style={{
                padding: 20,
                borderRadius: 18,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${BrandColors.borderDefault}`,
                boxShadow: '0 10px 24px rgba(5, 83, 198, 0.1)',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div style={{ height: 14, width: '68%', borderRadius: 99, backgroundColor: '#E2ECF8' }} />
              <div style={{ height: 14, width: '48%', borderRadius: 99, backgroundColor: '#E2ECF8' }} />
              <div
                style={{
                  marginTop: 6,
                  padding: '14px 18px',
                  borderRadius: 14,
                  backgroundColor: BrandColors.primary,
                  color: '#FFFFFF',
                  fontSize: 18,
                  fontWeight: 800,
                  textAlign: 'center',
                }}
              >
                Mulai Sekarang →
              </div>
            </div>
          </div>

          {/* Clean Modern Bottom Navbar */}
          <div
            style={{
              height: 66,
              paddingBottom: 14,
              paddingLeft: 18,
              paddingRight: 18,
              backgroundColor: '#FFFFFF',
              borderTop: '1px solid #E2ECF8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
              flexShrink: 0,
              boxSizing: 'border-box',
            }}
          >
            {SIMPLE_NAV_TABS.map((tab) => (
              <div
                key={tab.icon}
                style={{
                  padding: '7px 16px',
                  borderRadius: 99,
                  backgroundColor: tab.active ? BrandColors.primaryMuted : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <VectorIcon
                  name={tab.icon}
                  size={20}
                  color={tab.active ? BrandColors.primary : '#94A3B8'}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
