import React, { useRef, useState } from 'react';
import {
  Camera,
  Layers,
  Power,
  Radio,
  Smartphone,
  Volume1,
  Volume2,
  Wifi,
  WifiOff,
  Plane,
  Battery,
} from 'lucide-react';
import { useOS } from '../../context/OSContext';
import { LeidaMonogram } from '../common/LeidaIcons';

export const StatusBar: React.FC<{
  time?: string;
  compactRightOnly?: boolean;
}> = ({ time = '10:18', compactRightOnly = false }) => {
  const { openShade, setShadeDragProgress, setShadeTab, toggles, batteryLevel, theme } = useOS();
  const dragStartY = useRef<number | null>(null);
  const movedRef = useRef(false);

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragStartY.current = e.clientY;
    movedRef.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = e.currentTarget.getBoundingClientRect();
    const isLeftHalf = e.clientX - rect.left < rect.width * 0.45;
    setShadeTab(isLeftHalf ? 'notifications' : 'control');
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartY.current === null) return;
    const dy = e.clientY - dragStartY.current;
    if (dy > 8) {
      movedRef.current = true;
      setShadeDragProgress(Math.min(1, dy / 220));
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartY.current === null) return;
    const dy = e.clientY - dragStartY.current;
    dragStartY.current = null;
    if (!movedRef.current) {
      setShadeDragProgress(null);
      return;
    }
    if (dy > 64) {
      setShadeDragProgress(null);
      const rect = e.currentTarget.getBoundingClientRect();
      const isLeftHalf = e.clientX - rect.left < rect.width * 0.45;
      openShade(isLeftHalf ? 'notifications' : 'control');
    } else {
      setShadeDragProgress(null);
    }
  };

  return (
    <button
      type="button"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        dragStartY.current = null;
        setShadeDragProgress(null);
      }}
      onClick={() => {
        if (!movedRef.current) openShade('control');
      }}
      aria-label="Tarik atau ketuk untuk membuka Panel Notifikasi dan Pusat Kontrol"
      className="w-full h-9 px-6 pt-1.5 flex items-center justify-between text-[12px] font-semibold tracking-tight select-none cursor-grab active:cursor-grabbing z-30 relative touch-none"
      style={{ color: theme.mode === 'dark' ? '#F1F5F9' : '#121826' }}
    >
      {compactRightOnly ? (
        <span />
      ) : (
        <span className="tabular-nums flex items-center gap-1.5">
          {time}
          {toggles.focusMode && (
            <span
              className="w-1.5 h-1.5 rounded-full inline-block"
              style={{ background: theme.accentPrimary }}
            />
          )}
        </span>
      )}

      <div className="flex items-center gap-1.5">
        {toggles.airplane ? (
          <Plane className="w-3.5 h-3.5 opacity-80" />
        ) : (
          <>
            {toggles.wifi ? (
              <Wifi className="w-3.5 h-3.5 opacity-85" />
            ) : (
              <WifiOff className="w-3.5 h-3.5 opacity-45" />
            )}
            <span className="text-[10px] font-bold tracking-wider opacity-80">
              {toggles.cellular ? '5G' : 'NO'}
            </span>
          </>
        )}
        <div className="flex items-center gap-1 ml-0.5">
          <Battery className="w-4 h-4 opacity-85" />
          <span className="tabular-nums text-[11px] font-semibold">{batteryLevel}%</span>
        </div>
      </div>
    </button>
  );
};

export const SmartphoneShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    screen,
    activeApp,
    theme,
    brightness,
    toggles,
    notifications,
    mediaPlaying,
    screenRecordActive,
    toast,
    goToScreen,
    closeActiveApp,
    setRecentsOpen,
    triggerVolumeStep,
    setHardwareOverlay,
    triggerScreenshot,
    toggleScreenRecord,
    jumpToLayer,
    openShade,
    openShareSheet,
    openPermissionDialog,
    setFloatingCalcOpen,
    setSplitScreenOpen,
    setPipMediaOpen,
  } = useOS();

  const unreadCount = notifications.filter((n) => n.unread).length;
  const ribbonActive = unreadCount > 0 || mediaPlaying || screenRecordActive;
  const darknessOpacity = Math.max(0, Math.min(0.62, (100 - brightness) * 0.0068));

  const layerItems = [
    { id: 1, label: 'L1 • AOD / Kunci / PIN', desc: 'Layar Siaga & Keamanan' },
    { id: 2, label: 'L2 • Home & Drawer', desc: 'Ruang Kerja Utama' },
    { id: 3, label: 'L3 • Pusat Kontrol', desc: 'Notifikasi & Quick Settings' },
    { id: 4, label: 'L4 • Multitasking', desc: 'Bilah Tugas & Jendela' },
    { id: 5, label: 'L5 • Hardware Overlay', desc: 'Volume, Daya & Capture' },
    { id: 6, label: 'L6 • Dialog & Share', desc: 'Izin & Share Sheet' },
    { id: 7, label: 'L7 • Mesin Tema', desc: 'Pengaturan & Palette' },
    { id: 8, label: 'L8 • Aplikasi Inti', desc: 'Kalkulator, Catatan, Cam' },
  ];

  const handleHomeBarClick = () => {
    if (screen === 'aod' || screen === 'lock' || screen === 'pin') return;
    if (screen === 'app') {
      closeActiveApp();
    } else {
      setRecentsOpen(false);
    }
  };

  return (
    <div
      className={`min-h-screen w-full flex flex-col lg:flex-row items-center justify-center lg:gap-8 xl:gap-12 sm:py-6 sm:px-4 ${
        theme.mode === 'dark' ? 'leida-theme-dark' : ''
      }`}
    >
      {/* Left Minimalist Info & Quick Layer Jump (Desktop) */}
      <aside className="hidden xl:flex flex-col gap-3 w-72 shrink-0">
        <div className="leida-glass rounded-[26px] p-5">
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-sm"
              style={{
                background: `linear-gradient(135deg, ${theme.accentPrimary}, ${theme.accentSecondary})`,
              }}
            >
              <LeidaMonogram size={22} />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-slate-900">
                LEIDA OS • Fluid UI
              </h1>
              <p className="text-[11px] text-slate-500 font-medium">
                Prototipe Interaktif 8 Lapisan
              </p>
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-slate-600 mb-3">
            Klik langsung layar HP atau gunakan panel di kanan/kiri untuk melompat antar lapisan
            OS, menguji tombol fisik, dan mencoba Mesin Tema real-time.
          </p>

          <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold">
            <span className="px-2.5 py-1 rounded-full bg-white/80 text-slate-700 border border-slate-200/70">
              PIN Demo: 123456
            </span>
            <span
              className="px-2.5 py-1 rounded-full text-white"
              style={{ background: theme.accentPrimary }}
            >
              {screen === 'app' && activeApp ? `App: ${activeApp}` : `Layer: ${screen.toUpperCase()}`}
            </span>
          </div>
        </div>

        <div className="leida-glass rounded-[26px] p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-800 mb-2.5 px-1">
            <Layers className="w-3.5 h-3.5" style={{ color: theme.accentPrimary }} />
            <span>Navigasi Cepat 8 Lapisan</span>
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {layerItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpToLayer(item.id)}
                className="text-left px-3 py-2 rounded-2xl bg-white/60 hover:bg-white/95 border border-white/80 transition-all active:scale-95 flex items-center justify-between group cursor-pointer"
              >
                <div>
                  <div className="text-[11.5px] font-semibold text-slate-800 group-hover:text-sky-600">
                    {item.label}
                  </div>
                  <div className="text-[10px] text-slate-500">{item.desc}</div>
                </div>
                <span
                  className="w-2 h-2 rounded-full opacity-50 group-hover:opacity-100"
                  style={{ background: theme.accentPrimary }}
                />
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Center Smartphone Bezel-Less Frame (9:19.5 ~ 390x844) */}
      <div className="relative flex items-center justify-center w-full sm:w-auto">
        {/* Simulated Side Hardware Buttons on Desktop */}
        <div className="hidden sm:flex flex-col gap-2.5 absolute -right-[11px] top-44 z-10">
          <button
            type="button"
            title="Volume Naik"
            onClick={() => triggerVolumeStep(10)}
            className="w-[4px] h-11 rounded-r-full bg-slate-400/80 hover:bg-sky-500 transition-colors cursor-pointer"
          />
          <button
            type="button"
            title="Volume Turun"
            onClick={() => triggerVolumeStep(-10)}
            className="w-[4px] h-11 rounded-r-full bg-slate-400/80 hover:bg-sky-500 transition-colors cursor-pointer"
          />
          <button
            type="button"
            title="Menu Daya (Power)"
            onClick={() => setHardwareOverlay('power')}
            className="w-[4px] h-14 mt-2 rounded-r-full bg-slate-500/85 hover:bg-orange-500 transition-colors cursor-pointer"
          />
        </div>

        {/* Outer Phone Chassis */}
        <div
          className="relative w-full h-[100dvh] sm:w-[390px] sm:h-[844px] sm:rounded-[48px] sm:p-[8px] shadow-[0_28px_80px_rgba(18,24,38,0.22)] transition-all duration-300"
          style={{
            background:
              'linear-gradient(145deg, #d8dee9 0%, #9aa5b5 28%, #eef2f7 52%, #7f8b9c 85%, #cfd6e2 100%)',
          }}
        >
          {/* Inner Screen Glass Container */}
          <div
            data-leida-screen
            className="relative w-full h-full sm:rounded-[40px] overflow-hidden flex flex-col select-none"
            style={{
              backgroundColor: theme.mode === 'dark' ? '#0E1420' : '#F8FAFD',
              color: 'var(--text-primary)',
            }}
          >
            {/* Subtle Liquid Glass Micro-grain */}
            <div className="pointer-events-none absolute inset-0 z-0 leida-liquid-noise opacity-30" />
            {/* Ambient Drift Multi-layer Wallpaper */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
              <div
                className="absolute -inset-12 animate-ambient-drift"
                style={{
                  background:
                    theme.mode === 'dark'
                      ? `radial-gradient(circle at 20% 25%, rgba(0, 198, 255, 0.24), transparent 52%),
                         radial-gradient(circle at 82% 55%, rgba(255, 130, 80, 0.20), transparent 48%),
                         radial-gradient(circle at 48% 85%, rgba(156, 136, 255, 0.16), transparent 50%),
                         #0E1420`
                      : `radial-gradient(circle at 18% 22%, rgba(0, 198, 255, 0.24), transparent 52%),
                         radial-gradient(circle at 26% 52%, rgba(0, 136, 255, 0.14), transparent 48%),
                         radial-gradient(circle at 84% 54%, rgba(255, 130, 80, 0.20), transparent 50%),
                         radial-gradient(circle at 50% 88%, rgba(156, 136, 255, 0.13), transparent 52%),
                         #F7FAFE`,
                }}
              />
            </div>

            {/* Fluid Light Ribbon (3px Cyan -> Coral, NO Dynamic Island/Notch) */}
            <div
              className={`pointer-events-none absolute top-0 left-0 right-0 h-[3px] z-50 ${
                ribbonActive ? 'animate-ribbon-pulse' : 'opacity-65'
              }`}
              style={{
                background: `linear-gradient(90deg, ${theme.accentSecondary} 0%, ${theme.accentPrimary} 45%, #FF5E3A 100%)`,
              }}
            />

            {/* Flashlight Top Glow Simulation */}
            {toggles.flashlight && (
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-28 z-40"
                style={{
                  background:
                    'radial-gradient(ellipse at top, rgba(255, 251, 224, 0.92), rgba(255, 240, 180, 0.25) 55%, transparent 80%)',
                }}
              />
            )}

            {/* Main OS Viewport */}
            <div className="relative z-10 flex-1 flex flex-col overflow-hidden">
              {children}
            </div>

            {/* Bottom Home Gesture Bar (unlocked screens) */}
            {screen !== 'aod' && screen !== 'lock' && screen !== 'pin' && (
              <HomeGestureBar
                onHome={handleHomeBarClick}
                onRecents={() => setRecentsOpen(true)}
                isDark={theme.mode === 'dark'}
              />
            )}

            {/* Toast Message Banner */}
            {toast && (
              <div className="pointer-events-none absolute top-11 left-1/2 -translate-x-1/2 z-50 w-max max-w-[86%] leida-transition-spring">
                <div className="leida-glass-strong px-4 py-2 rounded-full text-[11.5px] font-semibold text-os-primary shadow-lg flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: theme.accentPrimary }}
                  />
                  <span className="truncate">{toast}</span>
                </div>
              </div>
            )}

            {/* Teduh Mata (Eye Comfort Warm Filter) */}
            {toggles.eyeComfort && (
              <div
                className="pointer-events-none absolute inset-0 z-50 mix-blend-multiply"
                style={{ backgroundColor: 'rgba(255, 198, 122, 0.22)' }}
              />
            )}

            {/* Functional Screen Brightness Overlay */}
            {darknessOpacity > 0 && (
              <div
                className="pointer-events-none absolute inset-0 z-50 bg-slate-950 transition-opacity duration-200"
                style={{ opacity: darknessOpacity }}
              />
            )}
          </div>
        </div>
      </div>

      {/* Right Hardware Simulation & Quick Action Panel (Desktop & Tablet) */}
      <aside className="w-full max-w-[390px] lg:w-72 mt-5 lg:mt-0 px-4 sm:px-0 shrink-0 flex flex-col gap-3">
        <div className="leida-glass rounded-[26px] p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
              <Smartphone className="w-3.5 h-3.5" style={{ color: theme.accentPrimary }} />
              <span>Simulasi Hardware</span>
            </div>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200/70">
              Simulasi Aktif
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => triggerVolumeStep(10)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-white/75 hover:bg-white border border-white text-xs font-semibold text-slate-800 transition-all active:scale-95 cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-sky-500" />
              <span>Vol +</span>
            </button>
            <button
              type="button"
              onClick={() => triggerVolumeStep(-10)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-white/75 hover:bg-white border border-white text-xs font-semibold text-slate-800 transition-all active:scale-95 cursor-pointer"
            >
              <Volume1 className="w-4 h-4 text-sky-500" />
              <span>Vol −</span>
            </button>
            <button
              type="button"
              onClick={() => setHardwareOverlay('power')}
              className="flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-white/75 hover:bg-white border border-white text-xs font-semibold text-slate-800 transition-all active:scale-95 cursor-pointer"
            >
              <Power className="w-4 h-4 text-orange-500" />
              <span>Power Menu</span>
            </button>
            <button
              type="button"
              onClick={triggerScreenshot}
              className="flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-white/75 hover:bg-white border border-white text-xs font-semibold text-slate-800 transition-all active:scale-95 cursor-pointer"
            >
              <Camera className="w-4 h-4 text-indigo-500" />
              <span>Screenshot</span>
            </button>
            <button
              type="button"
              onClick={toggleScreenRecord}
              className={`col-span-2 flex items-center justify-center gap-2 px-3 py-2.5 rounded-2xl border text-xs font-semibold transition-all active:scale-95 cursor-pointer ${
                screenRecordActive
                  ? 'bg-rose-500 text-white border-rose-400'
                  : 'bg-white/75 hover:bg-white text-slate-800 border-white'
              }`}
            >
              <Radio className={`w-4 h-4 ${screenRecordActive ? 'animate-pulse' : 'text-rose-500'}`} />
              <span>{screenRecordActive ? 'Hentikan Rekam Layar' : 'Rekam Layar (Screen Record)'}</span>
            </button>
          </div>
        </div>

        {/* Quick Layer / Window Mode Testing Card */}
        <div className="leida-glass rounded-[26px] p-4">
          <div className="text-xs font-bold text-slate-800 mb-2.5">
            Pintasan Uji Fitur Lapisan 1–8
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => goToScreen('aod')}
              className="px-2.5 py-2 rounded-xl bg-white/70 hover:bg-white text-slate-700 cursor-pointer active:scale-95"
            >
              AOD (Siaga)
            </button>
            <button
              type="button"
              onClick={() => goToScreen('pin')}
              className="px-2.5 py-2 rounded-xl bg-white/70 hover:bg-white text-slate-700 cursor-pointer active:scale-95"
            >
              Input PIN
            </button>
            <button
              type="button"
              onClick={() => openShade('notifications')}
              className="px-2.5 py-2 rounded-xl bg-white/70 hover:bg-white text-slate-700 cursor-pointer active:scale-95"
            >
              Notifikasi
            </button>
            <button
              type="button"
              onClick={() => openShade('control')}
              className="px-2.5 py-2 rounded-xl bg-white/70 hover:bg-white text-slate-700 cursor-pointer active:scale-95"
            >
              Pusat Kontrol
            </button>
            <button
              type="button"
              onClick={() => {
                goToScreen('home');
                setSplitScreenOpen(true);
              }}
              className="px-2.5 py-2 rounded-xl bg-white/70 hover:bg-white text-slate-700 cursor-pointer active:scale-95"
            >
              Split Screen
            </button>
            <button
              type="button"
              onClick={() => {
                goToScreen('home');
                setFloatingCalcOpen(true);
                setPipMediaOpen(true);
              }}
              className="px-2.5 py-2 rounded-xl bg-white/70 hover:bg-white text-slate-700 cursor-pointer active:scale-95"
            >
              Floating + PiP
            </button>
            <button
              type="button"
              onClick={() => openPermissionDialog()}
              className="px-2.5 py-2 rounded-xl bg-white/70 hover:bg-white text-slate-700 cursor-pointer active:scale-95"
            >
              Dialog Izin
            </button>
            <button
              type="button"
              onClick={() => openShareSheet('LEIDA OS • Fluid UI')}
              className="px-2.5 py-2 rounded-xl bg-white/70 hover:bg-white text-slate-700 cursor-pointer active:scale-95"
            >
              Share Sheet
            </button>
          </div>

          {/* Mobile/Tablet Quick Jump pills */}
          <div className="xl:hidden mt-3 pt-3 border-t border-slate-200/70">
            <div className="text-[10.5px] font-bold text-slate-500 mb-1.5">
              Quick Jump 8 Lapisan
            </div>
            <div className="flex flex-wrap gap-1.5">
              {layerItems.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => jumpToLayer(l.id)}
                  className="px-2.5 py-1 rounded-full bg-white/80 hover:bg-white text-[10.5px] font-semibold text-slate-700 border border-slate-200/60 cursor-pointer active:scale-95"
                >
                  L{l.id}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

const HomeGestureBar: React.FC<{
  onHome: () => void;
  onRecents: () => void;
  isDark: boolean;
}> = ({ onHome, onRecents, isDark }) => {
  const startY = useRef<number | null>(null);
  const [pullUp, setPullUp] = useState(0);

  return (
    <div className="relative z-40 h-6 flex items-center justify-center pb-1.5 pointer-events-auto touch-none">
      <button
        type="button"
        onPointerDown={(e) => {
          startY.current = e.clientY;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (startY.current === null) return;
          const dy = e.clientY - startY.current;
          if (dy < 0) setPullUp(Math.max(-24, dy * 0.35));
        }}
        onPointerUp={(e) => {
          if (startY.current === null) return;
          const dy = e.clientY - startY.current;
          startY.current = null;
          setPullUp(0);
          if (dy < -55) {
            onRecents();
          } else {
            onHome();
          }
        }}
        onPointerCancel={() => {
          startY.current = null;
          setPullUp(0);
        }}
        onContextMenu={(e) => {
          e.preventDefault();
          onRecents();
        }}
        title="Ketuk / geser ke atas untuk Beranda • Geser lebih tinggi untuk Multitasking"
        style={{
          transform: `translate3d(0, ${pullUp}px, 0)`,
          backgroundColor: isDark ? 'rgba(241,245,249,0.45)' : 'rgba(18,24,38,0.34)',
        }}
        className="w-28 h-1 rounded-full hover:opacity-90 transition-transform duration-200 active:scale-95 cursor-pointer"
      />
    </div>
  );
};

