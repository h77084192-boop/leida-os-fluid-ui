import React, { useRef, useState } from 'react';
import {
  BatteryCharging,
  Bell,
  Bluetooth,
  CheckCheck,
  Eye,
  Flashlight,
  Headphones,
  MapPin,
  Moon,
  Plane,
  QrCode,
  Radio,
  Reply,
  RotateCw,
  Send,
  Settings,
  Signal,
  Smartphone,
  Sun,
  Trash2,
  Volume2,
  Wifi,
  X,
} from 'lucide-react';
import { useOS } from '../../context/OSContext';
import { usePresence, useRubberBandScroll } from '../../hooks/useFluidPhysics';
import { ControlToggles } from '../../types/os';
import { LeidaMonogram } from '../common/LeidaIcons';

export const ShadeControlOverlay: React.FC = () => {
  const {
    shadeOpen,
    shadeDragProgress,
    shadeTab,
    setShadeTab,
    closeShade,
    openApp,
    theme,
    toggles,
    toggleControl,
    brightness,
    setBrightness,
    volume,
    setVolumeChannel,
    notifications,
    markNotifRead,
    replyToNotif,
    clearNotifications,
    showToast,
  } = useOS();

  const [replyOpenId, setReplyOpenId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');
  const [pullCloseY, setPullCloseY] = useState(0);
  const [releasingClose, setReleasingClose] = useState(false);
  const closeStartY = useRef<number | null>(null);

  const presence = usePresence(shadeOpen, 240);
  const notifScroll = useRubberBandScroll();
  const controlScroll = useRubberBandScroll();

  const isDraggingPreview = !shadeOpen && shadeDragProgress !== null && shadeDragProgress > 0.02;

  if (!presence.rendered && !isDraggingPreview) return null;

  const quickTiles: {
    key: keyof ControlToggles | 'qr';
    label: string;
    icon: React.ReactNode;
  }[] = [
    { key: 'cellular', label: 'Data Seluler', icon: <Signal className="w-4 h-4" /> },
    { key: 'focusMode', label: 'Mode Fokus', icon: <Moon className="w-4 h-4" /> },
    { key: 'flashlight', label: 'Lampu Senter', icon: <Flashlight className="w-4 h-4" /> },
    { key: 'location', label: 'Lokasi', icon: <MapPin className="w-4 h-4" /> },
    { key: 'airplane', label: 'Mode Pesawat', icon: <Plane className="w-4 h-4" /> },
    { key: 'deviceControl', label: 'Kontrol Perangkat', icon: <Smartphone className="w-4 h-4" /> },
    { key: 'eyeComfort', label: 'Teduh Mata', icon: <Eye className="w-4 h-4" /> },
    { key: 'autoRotate', label: 'Putar Otomatis', icon: <RotateCw className="w-4 h-4" /> },
    { key: 'powerSaver', label: 'Hemat Daya', icon: <BatteryCharging className="w-4 h-4" /> },
    { key: 'screenRecord', label: 'Perekam Layar', icon: <Radio className="w-4 h-4" /> },
    { key: 'qr', label: 'Scan QR', icon: <QrCode className="w-4 h-4" /> },
    { key: 'hotspot', label: 'Hotspot', icon: <Wifi className="w-4 h-4" /> },
  ];

  const previewBlur = isDraggingPreview ? Math.round((shadeDragProgress || 0) * 28) : 28;
  const previewOpacity = isDraggingPreview ? Math.min(1, (shadeDragProgress || 0) * 1.15) : 1;
  const previewTranslate = isDraggingPreview
    ? -140 + (shadeDragProgress || 0) * 140
    : pullCloseY;

  return (
    <div
      className={`absolute inset-0 z-40 flex flex-col px-4 pt-6 pb-3 ${
        isDraggingPreview
          ? ''
          : presence.exiting
          ? 'leida-shade-exit'
          : 'leida-shade-enter'
      }`}
      style={{
        backgroundColor:
          theme.mode === 'dark' ? 'rgba(14, 20, 32, 0.56)' : 'rgba(255, 255, 255, 0.44)',
        backdropFilter: `blur(${Math.max(previewBlur, 34)}px) saturate(200%)`,
        WebkitBackdropFilter: `blur(${Math.max(previewBlur, 34)}px) saturate(200%)`,
        opacity: isDraggingPreview ? previewOpacity : undefined,
        transform: isDraggingPreview || pullCloseY !== 0 ? `translate3d(0, ${previewTranslate}px, 0)` : undefined,
        transition: releasingClose ? 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)' : undefined,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-xs font-bold text-os-primary tabular-nums">
            07:45 • Rab, 30 Des
          </div>
          <div className="text-[10.5px] text-os-secondary font-medium">
            LEIDA OS Control &amp; Notifications
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => openApp('leida-hub', e.currentTarget)}
            className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center cursor-pointer leida-press"
            title="LEIDA Hub"
          >
            <LeidaMonogram size={15} />
          </button>
          <button
            type="button"
            onClick={(e) => openApp('settings', e.currentTarget)}
            className="w-8 h-8 rounded-full leida-glass flex items-center justify-center text-os-primary cursor-pointer leida-press"
            title="Pengaturan"
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={closeShade}
            className="w-8 h-8 rounded-full leida-glass flex items-center justify-center text-os-primary cursor-pointer leida-press"
            title="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Switcher Tabs */}
      <div className="leida-glass rounded-full p-1 flex items-center gap-1 mb-3.5">
        <button
          type="button"
          onClick={() => setShadeTab('notifications')}
          className={`flex-1 py-1.5 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer leida-press ${
            shadeTab === 'notifications' ? 'text-white shadow-sm' : 'text-os-secondary'
          }`}
          style={shadeTab === 'notifications' ? { background: theme.accentPrimary } : undefined}
        >
          <Bell className="w-3.5 h-3.5" />
          <span>Notifikasi ({notifications.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setShadeTab('control')}
          className={`flex-1 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer leida-press ${
            shadeTab === 'control' ? 'text-white shadow-sm' : 'text-os-secondary'
          }`}
          style={shadeTab === 'control' ? { background: theme.accentPrimary } : undefined}
        >
          Pusat Kontrol
        </button>
      </div>

      {/* Tab Content */}
      {shadeTab === 'notifications' ? (
        <div className="flex-1 flex flex-col overflow-hidden">
          <div
            {...notifScroll.bindScrollProps}
            className="flex-1 overflow-y-auto no-scrollbar pr-0.5"
          >
            <div style={notifScroll.rubberStyle} className="space-y-2.5">
              {notifications.length === 0 ? (
                <div className="leida-glass leida-squircle p-8 text-center text-xs text-os-secondary">
                  Tidak ada notifikasi baru. Semua bersih!
                </div>
              ) : (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    className="leida-glass rounded-[24px] p-3.5 transition-all duration-300 leida-transition-fluid"
                  >
                    <div className="flex items-center justify-between text-[10.5px] mb-1">
                      <span className="font-bold text-os-secondary uppercase tracking-wider">
                        {n.appName}
                      </span>
                      <span className="text-os-secondary opacity-80">{n.time}</span>
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-os-primary flex items-center gap-1.5">
                          {n.unread && (
                            <span
                              className="w-2 h-2 rounded-full inline-block"
                              style={{ background: theme.accentPrimary }}
                            />
                          )}
                          {n.sender}
                        </div>
                        <p className="text-[11.5px] text-os-secondary mt-0.5 leading-snug">
                          {n.body}
                        </p>
                      </div>
                    </div>

                    {n.replies && n.replies.length > 0 && (
                      <div className="mt-2 pl-2.5 border-l-2 border-sky-300 space-y-1">
                        {n.replies.map((r, i) => (
                          <div key={i} className="text-[11px] text-os-primary">
                            <span className="font-semibold">Anda:</span> {r}
                          </div>
                        ))}
                      </div>
                    )}

                    {replyOpenId === n.id ? (
                      <div className="mt-2.5 flex items-center gap-1.5">
                        <input
                          type="text"
                          value={replyDraft}
                          onChange={(e) => setReplyDraft(e.target.value)}
                          placeholder="Tulis balasan..."
                          className="flex-1 bg-white/85 rounded-full px-3 py-1.5 text-[11px] text-slate-800 border border-slate-200 focus:outline-none"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              replyToNotif(n.id, replyDraft);
                              setReplyDraft('');
                              setReplyOpenId(null);
                            }
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            replyToNotif(n.id, replyDraft);
                            setReplyDraft('');
                            setReplyOpenId(null);
                          }}
                          className="w-7 h-7 rounded-full text-white flex items-center justify-center cursor-pointer leida-press"
                          style={{ background: theme.accentPrimary }}
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="mt-2.5 flex items-center gap-2 text-[11px] font-semibold">
                        <button
                          type="button"
                          onClick={() => {
                            setReplyOpenId(n.id);
                            setReplyDraft('');
                          }}
                          className="px-2.5 py-1 rounded-full bg-white/80 hover:bg-white text-slate-700 flex items-center gap-1 cursor-pointer leida-press"
                        >
                          <Reply className="w-3 h-3" /> Balas
                        </button>
                        {n.unread && (
                          <button
                            type="button"
                            onClick={() => markNotifRead(n.id)}
                            className="px-2.5 py-1 rounded-full bg-white/80 hover:bg-white flex items-center gap-1 cursor-pointer leida-press"
                            style={{ color: theme.accentPrimary }}
                          >
                            <CheckCheck className="w-3 h-3" /> Tandai Dibaca
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          {notifications.length > 0 && (
            <button
              type="button"
              onClick={clearNotifications}
              className="mt-3 leida-glass py-2 rounded-full text-xs font-semibold text-rose-600 hover:bg-white flex items-center justify-center gap-1.5 cursor-pointer leida-press"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Bersihkan Semua</span>
            </button>
          )}
        </div>
      ) : (
        <div
          {...controlScroll.bindScrollProps}
          className="flex-1 overflow-y-auto no-scrollbar"
        >
          <div style={controlScroll.rubberStyle} className="flex flex-col justify-start gap-3">
            {/* Top Row: Wi-Fi & Bluetooth Cards (Left) + Brightness & Volume Vertical Sliders (Right) */}
            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleControl('wifi')}
                  className={`leida-glass rounded-[22px] p-3 flex items-center gap-2.5 text-left cursor-pointer leida-press ${
                    toggles.wifi ? 'text-white' : 'text-os-primary'
                  }`}
                  style={
                    toggles.wifi
                      ? {
                          background: `linear-gradient(135deg, ${theme.accentPrimary}, ${theme.accentSecondary})`,
                        }
                      : undefined
                  }
                >
                  <div className="w-8 h-8 rounded-full bg-white/25 flex items-center justify-center shrink-0">
                    <Wifi className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">Wi-Fi</div>
                    <div className="text-[10px] opacity-85 truncate">
                      {toggles.wifi ? 'LEIDA-5G' : 'Nonaktif'}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => toggleControl('bluetooth')}
                  className={`leida-glass rounded-[22px] p-3 flex items-center gap-2.5 text-left cursor-pointer leida-press ${
                    toggles.bluetooth ? 'text-white' : 'text-os-primary'
                  }`}
                  style={
                    toggles.bluetooth
                      ? {
                          background: `linear-gradient(135deg, ${theme.accentPrimary}, ${theme.accentSecondary})`,
                        }
                      : undefined
                  }
                >
                  <div className="w-8 h-8 rounded-full bg-white/25 flex items-center justify-center shrink-0">
                    <Bluetooth className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">Bluetooth</div>
                    <div className="text-[10px] opacity-85 truncate">
                      {toggles.bluetooth ? 'Connected' : 'Off'}
                    </div>
                  </div>
                </button>
              </div>

              {/* Two Vertical Glass Sliders */}
              <div className="col-span-6 grid grid-cols-2 gap-2.5">
                {/* Screen Brightness Slider */}
                <div className="leida-glass rounded-[22px] relative overflow-hidden flex flex-col items-center justify-end p-2 h-[126px]">
                  <div
                    className="absolute bottom-0 inset-x-0 transition-all duration-150 pointer-events-none"
                    style={{
                      height: `${brightness}%`,
                      background: `linear-gradient(180deg, ${theme.accentSecondary}, ${theme.accentPrimary})`,
                      opacity: 0.88,
                    }}
                  />
                  <input
                    type="range"
                    min={15}
                    max={100}
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    aria-label="Kecerahan Layar"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ns-resize z-20"
                    style={{ writingMode: 'vertical-lr', direction: 'rtl' }}
                  />
                  <div className="relative z-10 flex flex-col items-center gap-0.5 text-slate-900 pointer-events-none">
                    <Sun className="w-4 h-4" />
                    <span className="text-[10px] font-bold tabular-nums">{brightness}%</span>
                  </div>
                </div>

                {/* Media Volume Slider */}
                <div className="leida-glass rounded-[22px] relative overflow-hidden flex flex-col items-center justify-end p-2 h-[126px]">
                  <div
                    className="absolute bottom-0 inset-x-0 transition-all duration-150 pointer-events-none"
                    style={{
                      height: `${volume.muted ? 0 : volume.media}%`,
                      background: `linear-gradient(180deg, ${theme.accentSecondary}, ${theme.accentPrimary})`,
                      opacity: 0.88,
                    }}
                  />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={volume.muted ? 0 : volume.media}
                    onChange={(e) => setVolumeChannel('media', Number(e.target.value))}
                    aria-label="Volume Media"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ns-resize z-20"
                    style={{ writingMode: 'vertical-lr', direction: 'rtl' }}
                  />
                  <div className="relative z-10 flex flex-col items-center gap-0.5 text-slate-900 pointer-events-none">
                    <Volume2 className="w-4 h-4" />
                    <span className="text-[10px] font-bold tabular-nums">
                      {volume.muted ? 0 : volume.media}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 12 Round Interactive Toggles */}
            <div className="leida-glass leida-squircle p-3.5 grid grid-cols-4 gap-y-3 gap-x-2">
              {quickTiles.map((tile) => {
                const active =
                  tile.key === 'qr' ? false : toggles[tile.key as keyof ControlToggles];
                return (
                  <button
                    key={tile.key}
                    type="button"
                    onClick={(e) => {
                      if (tile.key === 'qr') {
                        closeShade();
                        openApp('optic-cam', e.currentTarget);
                        showToast('Pemindai QR siap di Optic Cam');
                      } else {
                        toggleControl(tile.key as keyof ControlToggles);
                      }
                    }}
                    className="flex flex-col items-center gap-1 cursor-pointer leida-press"
                  >
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                        active
                          ? 'text-white shadow-sm animate-tactile-bounce'
                          : 'bg-white/45 hover:bg-white/70 text-os-primary'
                      }`}
                      style={
                        active
                          ? {
                              background: `linear-gradient(135deg, ${theme.accentPrimary}, ${theme.accentSecondary})`,
                            }
                          : undefined
                      }
                    >
                      {tile.icon}
                    </div>
                    <span className="text-[9.5px] font-semibold text-os-primary text-center leading-[1.15] min-h-[22px] flex items-center justify-center">
                      {tile.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Audio Output Bar */}
            <button
              type="button"
              onClick={(e) => {
                closeShade();
                openApp('acoustics', e.currentTarget);
              }}
              className="leida-glass rounded-[20px] px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-os-primary hover:bg-white cursor-pointer leida-press"
            >
              <div className="flex items-center gap-2">
                <Headphones className="w-4 h-4" style={{ color: theme.accentPrimary }} />
                <span>Output Audio: LEIDA Audio</span>
              </div>
              <span className="text-[10.5px] text-os-secondary">Terhubung</span>
            </button>
          </div>
        </div>
      )}

      {/* Pull-up handle to close Shade 1:1 */}
      <div
        onPointerDown={(e) => {
          closeStartY.current = e.clientY;
          setReleasingClose(false);
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (closeStartY.current === null) return;
          const dy = e.clientY - closeStartY.current;
          if (dy < 0) setPullCloseY(Math.max(-180, dy));
        }}
        onPointerUp={() => {
          if (closeStartY.current === null) return;
          closeStartY.current = null;
          if (pullCloseY < -50) {
            setPullCloseY(0);
            closeShade();
          } else {
            setReleasingClose(true);
            setPullCloseY(0);
          }
        }}
        className="pt-2 pb-0.5 flex justify-center cursor-grab active:cursor-grabbing touch-none"
      >
        <div className="w-14 h-1 rounded-full bg-slate-400/50" />
      </div>
    </div>
  );
};
