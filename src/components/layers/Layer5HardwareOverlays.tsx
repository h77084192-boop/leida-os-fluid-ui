import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  AlarmClock,
  Bell,
  Captions,
  Lock,
  MessageSquare,
  Music,
  Pause,
  Pencil,
  Play,
  Power,
  RotateCcw,
  ScanLine,
  Square,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useOS } from '../../context/OSContext';
import { usePresence } from '../../hooks/useFluidPhysics';
import { LeidaMonogram } from '../common/LeidaIcons';

export const HardwareOverlays: React.FC = () => {
  const {
    hardwareOverlay,
    setHardwareOverlay,
    volume,
    setVolumeChannel,
    toggleMute,
    toggleLiveCaption,
    triggerPowerAction,
    theme,
    screenshotPreview,
    dismissScreenshot,
    markupModalOpen,
    setMarkupModalOpen,
    screenRecordActive,
    screenRecordPaused,
    screenRecordSeconds,
    toggleScreenRecordPause,
    stopScreenRecord,
    showToast,
  } = useOS();

  const [flashVisible, setFlashVisible] = useState(false);

  const volPresence = usePresence(hardwareOverlay === 'volume', 220);
  const powerPresence = usePresence(hardwareOverlay === 'power', 240);
  const emergencyPresence = usePresence(hardwareOverlay === 'emergency', 240);
  const markupPresence = usePresence(markupModalOpen, 220);

  useEffect(() => {
    if (screenshotPreview?.visible) {
      setFlashVisible(true);
      const t = window.setTimeout(() => setFlashVisible(false), 320);
      return () => window.clearTimeout(t);
    }
  }, [screenshotPreview]);

  const formatTimer = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const volumeChannels: {
    key: 'media' | 'ring' | 'notification' | 'alarm';
    label: string;
    icon: React.ReactNode;
  }[] = [
    { key: 'media', label: 'Media', icon: <Music className="w-3.5 h-3.5" /> },
    { key: 'ring', label: 'Dering', icon: <Bell className="w-3.5 h-3.5" /> },
    { key: 'notification', label: 'Notif', icon: <MessageSquare className="w-3.5 h-3.5" /> },
    { key: 'alarm', label: 'Alarm', icon: <AlarmClock className="w-3.5 h-3.5" /> },
  ];

  return (
    <>
      {/* Screen Record Floating Top Pill */}
      {screenRecordActive && (
        <div className="absolute top-10 inset-x-4 z-40 leida-transition-spring">
          <div className="leida-glass-strong rounded-full px-3.5 py-2 flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-2.5">
              <span
                className={`w-3 h-3 rounded-full bg-rose-500 ${
                  screenRecordPaused ? 'opacity-40' : 'animate-pulse'
                }`}
              />
              <div>
                <div className="text-xs font-bold tabular-nums text-os-primary leading-none">
                  {formatTimer(screenRecordSeconds)}
                </div>
                <div className="text-[9.5px] font-medium text-os-secondary">
                  {screenRecordPaused
                    ? 'Dijeda'
                    : `Merekam Layar • ${formatTimer(screenRecordSeconds)}`}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleScreenRecordPause}
                className="w-7 h-7 rounded-full bg-slate-200/80 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer leida-press"
                title={screenRecordPaused ? 'Lanjutkan' : 'Jeda'}
              >
                {screenRecordPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={stopScreenRecord}
                className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center cursor-pointer leida-press"
                title="Hentikan Rekam"
              >
                <Square className="w-3 h-3 fill-current" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live Caption Simulation Bar */}
      {volume.liveCaption && (
        <div className="pointer-events-none absolute bottom-24 inset-x-6 z-30 leida-transition-fluid">
          <div className="rounded-2xl bg-slate-900/85 text-white px-3.5 py-2 text-[11px] backdrop-blur-md shadow-lg">
            <span className="text-[9px] uppercase tracking-wider text-sky-300 font-bold block">
              Live Caption (Simulasi)
            </span>
            <span>&ldquo;Future Horizon — Alunan synth ambient LEIDA Audio...&rdquo;</span>
          </div>
        </div>
      )}

      {/* 4-Channel Floating Volume Panel */}
      {volPresence.rendered && (
        <div
          onClick={() => setHardwareOverlay('none')}
          className={`absolute inset-0 z-40 bg-slate-900/10 flex items-center justify-end pr-3 transition-opacity duration-200 ${
            volPresence.exiting ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`leida-glass-strong rounded-[28px] p-3.5 w-[205px] shadow-2xl ${
              volPresence.exiting ? 'leida-exit-spring' : 'leida-transition-spring'
            }`}
          >
            <div className="flex items-center justify-between mb-2.5 px-1">
              <span className="text-[11px] font-bold text-os-primary flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5" style={{ color: theme.accentPrimary }} />
                Panel Volume
              </span>
              <button
                type="button"
                onClick={() => setHardwareOverlay('none')}
                className="w-5 h-5 rounded-full bg-slate-200/70 flex items-center justify-center text-slate-600 cursor-pointer leida-press"
              >
                <X className="w-3 h-3" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2 mb-3">
              {volumeChannels.map((ch) => {
                const val = ch.key === 'media' && volume.muted ? 0 : volume[ch.key];
                return (
                  <div key={ch.key} className="flex flex-col items-center gap-1.5">
                    <span className="text-os-secondary">{ch.icon}</span>
                    <div className="relative w-7 h-28 rounded-full bg-slate-200/70 overflow-hidden flex items-end justify-center">
                      <div
                        className="w-full rounded-full transition-all duration-150 pointer-events-none"
                        style={{
                          height: `${val}%`,
                          background: `linear-gradient(180deg, ${theme.accentSecondary}, ${theme.accentPrimary})`,
                        }}
                      />
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={val}
                        onChange={(e) => setVolumeChannel(ch.key, Number(e.target.value))}
                        aria-label={`Volume ${ch.label}`}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-ns-resize"
                        style={{ writingMode: 'vertical-lr', direction: 'rtl' }}
                      />
                    </div>
                    <span className="text-[10px] font-bold tabular-nums text-os-primary">
                      {val}%
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleMute}
                className={`flex-1 py-1.5 rounded-full text-[10.5px] font-semibold flex items-center justify-center gap-1 cursor-pointer leida-press ${
                  volume.muted
                    ? 'bg-rose-500 text-white'
                    : 'bg-white/55 hover:bg-white/80 text-os-primary'
                }`}
              >
                <VolumeX className="w-3 h-3" />
                <span>Mute</span>
              </button>
              <button
                type="button"
                onClick={toggleLiveCaption}
                className={`flex-1 py-1.5 rounded-full text-[10.5px] font-semibold flex items-center justify-center gap-1 cursor-pointer leida-press ${
                  volume.liveCaption
                    ? 'text-white'
                    : 'bg-white/55 hover:bg-white/80 text-os-primary'
                }`}
                style={volume.liveCaption ? { background: theme.accentPrimary } : undefined}
              >
                <Captions className="w-3 h-3" />
                <span>Caption</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Power Menu Overlay */}
      {powerPresence.rendered && (
        <div
          onClick={() => setHardwareOverlay('none')}
          className={`absolute inset-0 z-40 bg-white/42 backdrop-blur-2xl flex flex-col items-center justify-between py-12 px-6 ${
            powerPresence.exiting ? 'leida-exit-fluid' : 'leida-transition-fluid'
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col items-center gap-2 mt-4"
          >
            <div className="w-11 h-11 rounded-2xl bg-white shadow-sm border border-white flex items-center justify-center text-slate-900">
              <LeidaMonogram size={22} />
            </div>
            <div className="text-sm font-bold text-os-primary">Menu Daya • Power Menu</div>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="grid grid-cols-2 gap-x-9 gap-y-7"
          >
            <button
              type="button"
              onClick={() => triggerPowerAction('shutdown')}
              className="flex flex-col items-center gap-2 group cursor-pointer leida-press"
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: 'radial-gradient(circle, #FFF1EE, #FFDCD4)',
                  border: '2px solid rgba(255, 94, 58, 0.5)',
                  color: '#FF5E3A',
                }}
              >
                <Power className="w-8 h-8" />
              </div>
              <span className="text-xs font-bold text-os-primary">Matikan</span>
            </button>

            <button
              type="button"
              onClick={() => triggerPowerAction('restart')}
              className="flex flex-col items-center gap-2 group cursor-pointer leida-press"
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: `radial-gradient(circle, #F0F9FF, ${theme.accentSecondary}33)`,
                  border: `2px solid ${theme.accentPrimary}66`,
                  color: theme.accentPrimary,
                }}
              >
                <RotateCcw className="w-8 h-8" />
              </div>
              <span className="text-xs font-bold text-os-primary">Mulai Ulang</span>
            </button>

            <button
              type="button"
              onClick={() => triggerPowerAction('emergency')}
              className="flex flex-col items-center gap-2 group cursor-pointer leida-press"
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: 'radial-gradient(circle, #FFF1F2, #FFE4E6)',
                  border: '2px solid rgba(244, 63, 94, 0.45)',
                  color: '#E11D48',
                }}
              >
                <AlertTriangle className="w-8 h-8" />
              </div>
              <span className="text-xs font-bold text-os-primary">Mode Darurat</span>
            </button>

            <button
              type="button"
              onClick={() => triggerPowerAction('lock')}
              className="flex flex-col items-center gap-2 group cursor-pointer leida-press"
            >
              <div className="w-20 h-20 rounded-full leida-glass flex items-center justify-center text-os-primary shadow-lg transition-transform duration-300 group-hover:scale-105">
                <Lock className="w-8 h-8" />
              </div>
              <span className="text-xs font-bold text-os-primary">Kunci Layar</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setHardwareOverlay('none')}
            className="text-xs font-medium text-os-secondary hover:text-os-primary cursor-pointer"
          >
            Sentuh luar area untuk batal
          </button>
        </div>
      )}

      {/* Shutting Down / Restarting Simulation Overlay */}
      {(hardwareOverlay === 'shutting-down' || hardwareOverlay === 'restarting') && (
        <div className="absolute inset-0 z-50 bg-white/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-4 leida-transition-fluid">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-white animate-pulse"
            style={{
              background: `linear-gradient(135deg, ${theme.accentPrimary}, #FF5E3A)`,
            }}
          >
            <LeidaMonogram size={28} />
          </div>
          <div className="text-sm font-bold text-slate-900">
            {hardwareOverlay === 'shutting-down'
              ? 'Mematikan LEIDA OS...'
              : 'Memulai ulang LEIDA OS...'}
          </div>
          <div className="text-[11px] text-slate-500">Simulasi siklus daya perangkat</div>
        </div>
      )}

      {/* Emergency SOS Overlay */}
      {emergencyPresence.rendered && (
        <div
          className={`absolute inset-0 z-50 bg-rose-50/95 backdrop-blur-2xl flex flex-col items-center justify-between py-12 px-6 ${
            emergencyPresence.exiting ? 'leida-exit-fluid' : 'leida-transition-fluid'
          }`}
        >
          <div className="flex flex-col items-center text-center mt-6">
            <div className="w-16 h-16 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-lg animate-pulse">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 mt-4">Mode Panggilan Darurat</h2>
            <p className="text-xs text-slate-600 mt-1 max-w-[260px]">
              Simulasi akses cepat layanan darurat (112 / 118 / 110) tanpa membuka kunci layar.
            </p>
          </div>

          <div className="w-full space-y-2.5">
            {[
              { code: '112', label: 'Layanan Darurat Nasional' },
              { code: '118', label: 'Ambulans & Medis' },
              { code: '110', label: 'Kepolisian' },
            ].map((em) => (
              <button
                key={em.code}
                type="button"
                onClick={() => showToast(`Simulasi panggilan darurat ${em.code} (${em.label})`)}
                className="w-full leida-glass-strong rounded-2xl px-4 py-3 flex items-center justify-between cursor-pointer leida-press"
              >
                <span className="text-xs font-bold text-slate-800">{em.label}</span>
                <span className="px-3 py-1 rounded-full bg-rose-500 text-white text-xs font-bold tabular-nums">
                  {em.code}
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setHardwareOverlay('none')}
            className="px-6 py-2 rounded-full bg-white text-xs font-bold text-slate-700 shadow-sm cursor-pointer leida-press"
          >
            Tutup Mode Darurat
          </button>
        </div>
      )}

      {/* Screenshot Soft White Flash */}
      {flashVisible && (
        <div className="pointer-events-none absolute inset-0 z-50 bg-white animate-shutter-flash" />
      )}

      {/* Bottom-Left Screenshot Preview Mini Card */}
      {screenshotPreview?.visible && (
        <div className="absolute left-3.5 bottom-10 z-40 leida-glass-strong rounded-[24px] p-2.5 flex items-end gap-2.5 shadow-2xl leida-transition-spring">
          <div className="w-16 h-24 rounded-xl bg-gradient-to-br from-sky-100 via-white to-orange-100 border border-white p-1.5 flex flex-col justify-between relative overflow-hidden">
            <div className="text-[7px] font-bold text-slate-700">LEIDA OS</div>
            <div className="space-y-1">
              <div className="h-2 rounded bg-sky-200/80" />
              <div className="h-2 rounded bg-orange-200/80 w-3/4" />
            </div>
            <div className="text-[7px] font-semibold text-slate-500 truncate">
              {screenshotPreview.label}
            </div>
            <button
              type="button"
              onClick={dismissScreenshot}
              className="absolute top-1 right-1 w-4 h-4 rounded-full bg-slate-900/60 text-white flex items-center justify-center cursor-pointer"
              title="Tutup"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>

          <div className="flex flex-col gap-1.5 pb-0.5">
            <button
              type="button"
              onClick={() => showToast('Scrollshot menangkap halaman penuh (simulasi)')}
              className="px-3 py-1.5 rounded-xl bg-white/90 hover:bg-white text-[11px] font-semibold text-slate-800 flex items-center gap-1.5 border border-slate-200/60 cursor-pointer leida-press"
            >
              <ScanLine className="w-3.5 h-3.5" style={{ color: theme.accentPrimary }} />
              <span>Scrollshot</span>
            </button>
            <button
              type="button"
              onClick={() => setMarkupModalOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-white/90 hover:bg-white text-[11px] font-semibold text-slate-800 flex items-center gap-1.5 border border-slate-200/60 cursor-pointer leida-press"
            >
              <Pencil className="w-3.5 h-3.5 text-orange-500" />
              <span>Markup</span>
            </button>
          </div>
        </div>
      )}

      {/* Markup Editor Modal */}
      {markupPresence.rendered && (
        <div
          className={`absolute inset-0 z-50 bg-white/90 backdrop-blur-2xl p-4 flex flex-col justify-between ${
            markupPresence.exiting ? 'leida-exit-fluid' : 'leida-transition-fluid'
          }`}
        >
          <div className="flex items-center justify-between pt-4">
            <span className="text-sm font-bold text-slate-900">Markup Tangkapan Layar</span>
            <button
              type="button"
              onClick={() => {
                setMarkupModalOpen(false);
                dismissScreenshot();
              }}
              className="w-8 h-8 rounded-full bg-slate-200/80 flex items-center justify-center text-slate-700 cursor-pointer leida-press"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 my-4 rounded-[24px] leida-glass border-2 border-dashed border-sky-300 flex flex-col items-center justify-center p-6 text-center">
            <Pencil className="w-8 h-8 mb-2" style={{ color: theme.accentPrimary }} />
            <div className="text-xs font-bold text-slate-800">
              Kanvas Anotasi: {screenshotPreview?.label || 'Layar'}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Siap diberi coretan, sorotan, atau disimpan ke Vault.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setMarkupModalOpen(false);
              dismissScreenshot();
              showToast('Hasil markup disimpan ke Files/Vault');
            }}
            className="w-full py-2.5 rounded-full text-white text-xs font-bold cursor-pointer leida-press"
            style={{ background: theme.accentPrimary }}
          >
            Simpan ke Vault
          </button>
        </div>
      )}
    </>
  );
};
