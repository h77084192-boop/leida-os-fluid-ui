import React, { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  Camera,
  ChevronDown,
  ChevronUp,
  Delete,
  Fingerprint,
  Flashlight,
  Lock,
  MessageCircle,
  Music,
  Pause,
  Play,
  Repeat,
  ScanFace,
  Shuffle,
  SkipBack,
  SkipForward,
  Sun,
} from 'lucide-react';
import { useOS } from '../../context/OSContext';
import { MEDIA_TRACKS } from '../../data/osData';
import { LeidaMonogram } from '../common/LeidaIcons';
import { StatusBar } from '../shell/SmartphoneShell';

export const AlwaysOnDisplay: React.FC = () => {
  const { goToScreen, batteryLevel, theme } = useOS();

  return (
    <div
      onClick={() => goToScreen('lock')}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && goToScreen('lock')}
      className="flex-1 flex flex-col items-center justify-between py-10 px-6 cursor-pointer transition-all duration-500"
      style={{
        background:
          theme.mode === 'dark'
            ? 'linear-gradient(180deg, rgba(14,20,32,0.88), rgba(14,20,32,0.95))'
            : 'linear-gradient(180deg, rgba(248,250,253,0.72), rgba(242,246,252,0.85))',
      }}
    >
      {/* Top LA badge */}
      <div className="w-9 h-9 rounded-full bg-slate-500/20 flex items-center justify-center text-os-secondary">
        <LeidaMonogram size={18} />
      </div>

      {/* Center Thin Clock + Date + Battery Ring + Micro Icons */}
      <div className="flex flex-col items-center">
        <div className="text-[76px] leading-none font-extralight tracking-tight tabular-nums text-os-secondary opacity-90">
          07:45
        </div>
        <div className="mt-2 text-base font-medium text-os-secondary">Rab, 30 Des</div>

        {/* Thin Cyan Circular Battery Ring */}
        <div className="relative mt-7 w-20 h-20 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
            <circle
              cx="40"
              cy="40"
              r="33"
              fill="none"
              stroke="rgba(148,163,184,0.22)"
              strokeWidth="4"
            />
            <circle
              cx="40"
              cy="40"
              r="33"
              fill="none"
              stroke={theme.accentPrimary}
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 33}
              strokeDashoffset={2 * Math.PI * 33 * (1 - batteryLevel / 100)}
            />
          </svg>
          <span className="absolute text-sm font-bold tabular-nums text-os-primary">
            {batteryLevel}%
          </span>
        </div>

        {/* 4 Monochrome Micro Notification Icons */}
        <div className="mt-7 flex items-center gap-5 text-os-secondary opacity-75">
          <MessageCircle className="w-4 h-4" />
          <Calendar className="w-4 h-4" />
          <Music className="w-4 h-4" />
          <div className="w-5 h-5 rounded-full bg-slate-400/35 flex items-center justify-center text-os-primary">
            <LeidaMonogram size={11} />
          </div>
        </div>
      </div>

      {/* Bottom Lock Prompt */}
      <div className="flex flex-col items-center gap-1.5 text-os-secondary">
        <Lock className="w-4 h-4 opacity-70" />
        <span className="text-[11.5px] font-medium">Sentuh untuk mengaktifkan</span>
      </div>
    </div>
  );
};

export const LockScreen: React.FC = () => {
  const {
    goToScreen,
    openApp,
    theme,
    mediaIndex,
    mediaPlaying,
    mediaShuffle,
    mediaRepeat,
    toggleMediaPlay,
    nextTrack,
    prevTrack,
    toggleShuffle,
    toggleRepeat,
    toggles,
    toggleControl,
    notifications,
    showToast,
  } = useOS();

  const [notifExpanded, setNotifExpanded] = useState(false);
  const [dragY, setDragY] = useState(0);
  const [releasing, setReleasing] = useState(false);
  const startYRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const track = MEDIA_TRACKS[mediaIndex];
  const topNotif = notifications[0];

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    startYRef.current = e.clientY;
    startTimeRef.current = performance.now();
    setReleasing(false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startYRef.current === null) return;
    const dy = e.clientY - startYRef.current;
    if (dy < 0) {
      // 1:1 follow upward
      setDragY(Math.max(-240, dy));
    } else {
      // Rubber-band resistance when pulling downward
      setDragY(28 * (1 - Math.exp(-dy / 90)));
    }
  };

  const handlePointerEnd = () => {
    if (startYRef.current === null) return;
    const elapsed = Math.max(1, performance.now() - startTimeRef.current);
    const velocity = dragY / elapsed; // negative = fast swipe up
    startYRef.current = null;
    if (dragY < -85 || (dragY < -28 && velocity < -0.35)) {
      goToScreen('pin');
      return;
    }
    setReleasing(true);
    setDragY(0);
  };

  const progress = Math.max(0, Math.min(1, -dragY / 220));

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      className="flex-1 flex flex-col justify-between pb-6 touch-none"
      style={{
        transform: `translate3d(0, ${dragY}px, 0) scale(${1 - progress * 0.04})`,
        opacity: 1 - progress * 0.35,
        transition: releasing
          ? 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease'
          : 'none',
        willChange: 'transform, opacity',
      }}
    >
      <div>
        <StatusBar compactRightOnly time="07:45" />

        {/* Clock, Date & Weather Micro Pill */}
        <div className="flex flex-col items-center mt-4 px-5">
          <div className="text-[68px] leading-none font-bold tracking-tight tabular-nums text-os-primary">
            07:45
          </div>
          <div className="mt-1.5 text-sm font-semibold text-os-secondary">Rab, 30 Des</div>

          <div className="mt-3 leida-glass px-3.5 py-1.5 rounded-full flex items-center gap-2 text-xs font-medium text-os-primary">
            <Sun className="w-3.5 h-3.5 text-amber-500" />
            <span>24°C • Cerah • Jakarta</span>
          </div>
        </div>

        {/* Translucent Media Player Card */}
        <div className="px-5 mt-5">
          <div className="leida-glass leida-squircle p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-xl shadow-sm shrink-0"
                  style={{ background: track.gradient }}
                />
                <div>
                  <div className="text-sm font-bold text-os-primary leading-tight">
                    {track.title}
                  </div>
                  <div className="text-[11px] font-medium text-os-secondary">{track.artist}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => openApp('music', e.currentTarget)}
                className="w-7 h-7 rounded-full bg-white/70 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer leida-press"
                title="Buka Pemutar Musik"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
            </div>

            {/* Animated Waveform */}
            <div className="my-3.5 h-7 flex items-center justify-between gap-[3px] px-1">
              {Array.from({ length: 28 }).map((_, idx) => {
                const baseH = [22, 35, 50, 82, 65, 95, 45, 70, 88, 52, 35, 76, 92, 60, 40, 28, 65, 84, 52, 38, 72, 90, 58, 42, 60, 45, 30, 20][idx];
                const isColored = idx < 14;
                return (
                  <span
                    key={idx}
                    className="w-[3px] rounded-full transition-all"
                    style={{
                      height: `${baseH}%`,
                      background: isColored ? theme.accentPrimary : 'rgba(148,163,184,0.38)',
                      animation: mediaPlaying
                        ? `waveBar ${0.7 + (idx % 5) * 0.16}s ease-in-out ${idx * 0.04}s infinite`
                        : 'none',
                    }}
                  />
                );
              })}
            </div>

            {/* Media Controls */}
            <div className="flex items-center justify-between px-2 text-os-primary">
              <button
                type="button"
                onClick={toggleShuffle}
                className="p-1.5 rounded-full hover:bg-white/60 cursor-pointer leida-press"
                style={{ color: mediaShuffle ? theme.accentPrimary : undefined }}
                title="Acak"
              >
                <Shuffle className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={prevTrack}
                className="p-1.5 rounded-full hover:bg-white/60 cursor-pointer leida-press"
                title="Sebelumnya"
              >
                <SkipBack className="w-4 h-4 fill-current" />
              </button>
              <button
                type="button"
                onClick={toggleMediaPlay}
                className="w-9 h-9 rounded-full bg-white/90 shadow-sm flex items-center justify-center text-slate-900 cursor-pointer leida-press"
                title={mediaPlaying ? 'Jeda' : 'Putar'}
              >
                {mediaPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
              </button>
              <button
                type="button"
                onClick={nextTrack}
                className="p-1.5 rounded-full hover:bg-white/60 cursor-pointer leida-press"
                title="Berikutnya"
              >
                <SkipForward className="w-4 h-4 fill-current" />
              </button>
              <button
                type="button"
                onClick={toggleRepeat}
                className="p-1.5 rounded-full hover:bg-white/60 cursor-pointer leida-press"
                style={{ color: mediaRepeat ? '#FF5E3A' : undefined }}
                title="Ulangi"
              >
                <Repeat className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Stacked Notification Card */}
          {topNotif && (
            <div className="relative mt-3.5">
              <div className="mx-3 h-3 rounded-b-2xl bg-white/45 border border-white/60 -mb-2" />
              <div
                onClick={() => setNotifExpanded((e) => !e)}
                className="relative leida-glass rounded-[22px] p-3.5 cursor-pointer leida-press"
              >
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${theme.accentPrimary}, #64748B)`,
                      }}
                    >
                      HD
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-os-primary truncate">
                        {topNotif.sender}
                      </div>
                      <div className="text-[11.5px] text-os-secondary truncate">
                        {notifExpanded ? topNotif.body : topNotif.title}
                      </div>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-os-secondary transition-transform duration-300 shrink-0 ${
                      notifExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </div>
                {notifExpanded && (
                  <div className="mt-2.5 pt-2 border-t border-slate-900/5 flex items-center justify-between text-[11px] leida-transition-fluid">
                    <span className="text-os-secondary">{topNotif.time}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        goToScreen('pin');
                      }}
                      className="font-semibold cursor-pointer"
                      style={{ color: theme.accentPrimary }}
                    >
                      Buka di LEIDA Hub →
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Swipe to Unlock + Camera & Flashlight */}
      <div className="px-6 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={() => goToScreen('pin')}
          className="group flex flex-col items-center gap-1 cursor-pointer leida-press"
        >
          <span className="text-xs font-semibold text-os-secondary group-hover:text-os-primary">
            Geser ke atas untuk membuka
          </span>
          <div
            className="w-36 h-1.5 rounded-full opacity-55 group-hover:opacity-95 transition-opacity"
            style={{
              background: `linear-gradient(90deg, transparent, ${theme.accentPrimary}, transparent)`,
            }}
          />
        </button>

        <div className="w-full flex items-center justify-between">
          <button
            type="button"
            onClick={(e) => {
              showToast('Membuka Optic Cam...');
              openApp('optic-cam', e.currentTarget);
            }}
            className="w-11 h-11 rounded-full leida-glass flex items-center justify-center text-os-primary hover:bg-white cursor-pointer leida-press"
            title="Kamera (Optic Cam)"
          >
            <Camera className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => {
              toggleControl('flashlight');
              showToast(!toggles.flashlight ? 'Senter dinyalakan' : 'Senter dimatikan');
            }}
            className={`w-11 h-11 rounded-full flex items-center justify-center cursor-pointer leida-press ${
              toggles.flashlight
                ? 'text-white shadow-md animate-tactile-bounce'
                : 'leida-glass text-os-primary hover:bg-white'
            }`}
            style={
              toggles.flashlight
                ? { background: 'linear-gradient(135deg, #F59E0B, #FF5E3A)' }
                : undefined
            }
            title="Senter"
          >
            <Flashlight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const PinScreen: React.FC = () => {
  const { goToScreen, theme, showToast, setHardwareOverlay } = useOS();
  const [pin, setPin] = useState('');
  const [errorShake, setErrorShake] = useState(false);
  const [hintText, setHintText] = useState('Masukkan PIN');

  const handleDigit = (digit: string) => {
    if (pin.length >= 6 || errorShake) return;
    const next = pin + digit;
    setPin(next);

    if (next.length === 6) {
      if (next === '123456') {
        setHintText('PIN Terverifikasi');
        window.setTimeout(() => {
          goToScreen('home');
          showToast('Selamat datang kembali, Hidayat');
        }, 200);
      } else {
        setErrorShake(true);
        setHintText('PIN salah (Demo: 123456)');
        window.setTimeout(() => {
          setErrorShake(false);
          setPin('');
        }, 500);
      }
    }
  };

  const handleBackspace = () => {
    setPin((p) => p.slice(0, -1));
    setHintText('Masukkan PIN');
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        handleBackspace();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleFingerprintUnlock = () => {
    showToast('Sidik jari terverifikasi');
    goToScreen('home');
  };

  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div className="flex-1 flex flex-col items-center justify-between py-6 px-6 backdrop-blur-2xl bg-white/25">
      {/* Face Unlock Ring */}
      <div className="flex flex-col items-center mt-2">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center animate-face-pulse"
          style={{
            background: `radial-gradient(circle, ${theme.accentSecondary}26, transparent 70%)`,
            border: `2px solid ${theme.accentPrimary}66`,
            color: theme.accentPrimary,
          }}
        >
          <ScanFace className="w-7 h-7" />
        </div>
        <div className="mt-3 text-base font-bold text-os-primary">{hintText}</div>

        {/* 6 PIN Dots */}
        <div className={`mt-3 flex items-center gap-3 ${errorShake ? 'animate-pin-shake' : ''}`}>
          {Array.from({ length: 6 }).map((_, idx) => {
            const filled = idx < pin.length;
            return (
              <span
                key={idx}
                className="w-3 h-3 rounded-full transition-all duration-200"
                style={{
                  backgroundColor: filled ? theme.accentPrimary : 'transparent',
                  border: `1.8px solid ${filled ? theme.accentPrimary : '#94A3B8'}`,
                  transform: filled ? 'scale(1.18)' : 'scale(1)',
                }}
              />
            );
          })}
        </div>
        <div className="mt-1.5 text-[10.5px] text-os-secondary">Demo PIN: 123456</div>
      </div>

      {/* 3x4 Keypad */}
      <div className="grid grid-cols-3 gap-x-6 gap-y-3.5 my-2">
        {digits.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => handleDigit(d)}
            className="w-16 h-16 rounded-full leida-glass flex items-center justify-center text-2xl font-medium text-os-primary hover:bg-white/90 cursor-pointer tabular-nums leida-press"
          >
            {d}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setHardwareOverlay('emergency')}
          className="w-16 h-16 rounded-full flex items-center justify-center text-xs font-semibold text-os-secondary hover:text-rose-600 cursor-pointer leida-press"
        >
          Darurat
        </button>

        <button
          type="button"
          onClick={() => handleDigit('0')}
          className="w-16 h-16 rounded-full leida-glass flex items-center justify-center text-2xl font-medium text-os-primary hover:bg-white/90 cursor-pointer tabular-nums leida-press"
        >
          0
        </button>

        <button
          type="button"
          onClick={handleBackspace}
          className="w-16 h-16 rounded-full flex items-center justify-center text-os-secondary hover:text-os-primary cursor-pointer leida-press"
          title="Hapus"
        >
          <Delete className="w-5 h-5" />
        </button>
      </div>

      {/* In-Display Fingerprint & Emergency Pill */}
      <div className="flex flex-col items-center gap-2.5">
        <button
          type="button"
          onClick={handleFingerprintUnlock}
          className="group flex flex-col items-center gap-1 cursor-pointer leida-press"
        >
          <div
            className="w-13 h-13 rounded-full flex items-center justify-center shadow-sm transition-transform group-hover:scale-105"
            style={{
              background: `${theme.accentPrimary}18`,
              border: `2px solid ${theme.accentPrimary}66`,
              color: theme.accentPrimary,
            }}
          >
            <Fingerprint className="w-7 h-7" />
          </div>
          <span className="text-[11px] font-medium text-os-secondary">Pindai Sidik Jari</span>
        </button>

        <button
          type="button"
          onClick={() => setHardwareOverlay('emergency')}
          className="leida-glass px-5 py-1.5 rounded-full text-xs font-semibold text-os-primary hover:bg-white cursor-pointer leida-press"
        >
          Panggilan Darurat
        </button>
      </div>
    </div>
  );
};
