import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  Code2,
  FolderLock,
  Globe,
  Pause,
  Play,
  Send,
  Share2,
  ShieldCheck,
  SkipBack,
  SkipForward,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useOS } from '../../context/OSContext';
import { MEDIA_TRACKS } from '../../data/osData';
import { LeidaMonogram, SunCloud3DIcon } from '../common/LeidaIcons';
import { StatusBar } from '../shell/SmartphoneShell';

const AppHeader: React.FC<{ title: string; right?: React.ReactNode }> = ({ title, right }) => {
  const { closeActiveApp } = useOS();
  return (
    <div className="px-4 pt-1 pb-2.5 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={closeActiveApp}
          className="w-8 h-8 rounded-full leida-glass flex items-center justify-center text-slate-700 cursor-pointer active:scale-95"
          title="Beranda"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <h1 className="text-base font-bold tracking-tight">{title}</h1>
      </div>
      {right}
    </div>
  );
};

/* Messages App: Pesan • Hidayat (with Virtual Keyboard integration) */
export const MessagesApp: React.FC = () => {
  const {
    messages,
    openKeyboard,
    keyboardOpen,
    keyboardValue,
    submitKeyboard,
    sendMessage,
    theme,
    openShareSheet,
  } = useOS();
  const [draft, setDraft] = useState('');

  const handleSend = () => {
    if (keyboardOpen && keyboardValue.trim()) {
      submitKeyboard();
      return;
    }
    if (draft.trim()) {
      sendMessage(draft);
      setDraft('');
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <StatusBar time="10:18" />
      <AppHeader
        title="Pesan • Hidayat"
        right={
          <button
            type="button"
            onClick={() => openShareSheet('Percakapan Hidayat')}
            className="w-8 h-8 rounded-full leida-glass flex items-center justify-center text-slate-700 cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
        }
      />

      <div className="flex-1 px-4 overflow-y-auto no-scrollbar space-y-2.5 pb-3">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.sender === 'Saya' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                m.sender === 'Saya'
                  ? 'text-white rounded-br-sm'
                  : 'leida-glass text-slate-800 rounded-bl-sm'
              }`}
              style={
                m.sender === 'Saya'
                  ? {
                      background: `linear-gradient(135deg, ${theme.accentPrimary}, ${theme.accentSecondary})`,
                    }
                  : undefined
              }
            >
              {m.text}
            </div>
            <span className="text-[9.5px] text-slate-400 mt-1 px-1">{m.time}</span>
          </div>
        ))}
      </div>

      {/* Message Input Bar */}
      <div className="px-3 pb-2">
        <div className="leida-glass rounded-full px-3.5 py-1.5 flex items-center gap-2">
          <input
            type="text"
            value={keyboardOpen ? keyboardValue : draft}
            onFocus={() => openKeyboard('messages', draft)}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ketik pesan..."
            className="flex-1 bg-transparent text-xs focus:outline-none placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={handleSend}
            className="w-7 h-7 rounded-full text-white flex items-center justify-center cursor-pointer active:scale-95"
            style={{ background: theme.accentPrimary }}
            title="Kirim"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

/* LEIDA Hub */
export const LeidaHubApp: React.FC = () => {
  const {
    theme,
    openPermissionDialog,
    openShareSheet,
    setSplitScreenOpen,
    setFloatingCalcOpen,
    setPipMediaOpen,
    closeActiveApp,
  } = useOS();

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <StatusBar time="10:18" />
      <AppHeader
        title="LEIDA Hub"
        right={
          <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center">
            <LeidaMonogram size={13} />
          </div>
        }
      />
      <div className="flex-1 px-4 pb-4 overflow-y-auto no-scrollbar space-y-3">
        <div
          className="rounded-[24px] p-4 text-white shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${theme.accentPrimary}, #FF5E3A)`,
          }}
        >
          <div className="flex items-center gap-2 text-xs font-bold opacity-90">
            <Sparkles className="w-4 h-4" />
            <span>AI Architecture Review</span>
          </div>
          <div className="text-lg font-bold mt-1">Ekosistem Fluid UI Optimal</div>
          <p className="text-[11px] opacity-90 mt-1">
            Memori terpakai 1.2 GB • 8 lapisan sistem aktif tanpa hambatan.
          </p>
        </div>

        <div className="leida-glass rounded-[22px] p-3.5 space-y-2">
          <div className="text-xs font-bold text-slate-800">Uji Komponen Sistem</div>
          <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => openPermissionDialog()}
              className="p-2.5 rounded-xl bg-white/80 hover:bg-white flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <ShieldCheck className="w-3.5 h-3.5" style={{ color: theme.accentPrimary }} />
              <span>Dialog Izin</span>
            </button>
            <button
              type="button"
              onClick={() => openShareSheet('LEIDA Hub Report')}
              className="p-2.5 rounded-xl bg-white/80 hover:bg-white flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <Share2 className="w-3.5 h-3.5" style={{ color: theme.accentPrimary }} />
              <span>Share Sheet</span>
            </button>
            <button
              type="button"
              onClick={() => {
                closeActiveApp();
                setSplitScreenOpen(true);
              }}
              className="p-2.5 rounded-xl bg-white/80 hover:bg-white cursor-pointer active:scale-95"
            >
              Buka Split Screen
            </button>
            <button
              type="button"
              onClick={() => {
                closeActiveApp();
                setFloatingCalcOpen(true);
                setPipMediaOpen(true);
              }}
              className="p-2.5 rounded-xl bg-white/80 hover:bg-white cursor-pointer active:scale-95"
            >
              Floating + PiP
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* Arrow Browser */
export const ArrowBrowserApp: React.FC = () => {
  const { theme, openShareSheet } = useOS();
  const [url, setUrl] = useState('https://leida.tech/fluid-ui');

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <StatusBar time="10:18" />
      <AppHeader
        title="Arrow Browser"
        right={
          <button
            type="button"
            onClick={() => openShareSheet(url)}
            className="w-8 h-8 rounded-full leida-glass flex items-center justify-center cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
        }
      />
      <div className="px-4 pb-3">
        <div className="leida-glass rounded-full px-3 py-1.5 flex items-center gap-2 text-xs">
          <Globe className="w-3.5 h-3.5" style={{ color: theme.accentPrimary }} />
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1 bg-transparent text-xs focus:outline-none"
          />
        </div>
      </div>
      <div className="flex-1 px-4 pb-4 overflow-y-auto no-scrollbar space-y-3">
        <div className="leida-glass rounded-[24px] p-4">
          <span
            className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
            style={{ background: theme.accentPrimary }}
          >
            leida.tech
          </span>
          <h2 className="text-base font-bold mt-2">Fluid Glassmorphism Architecture</h2>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Halaman pratinjau lokal Arrow Browser. Mendukung Split Screen bersama Workspace dan
            berbagi tautan instan melalui LEIDA Share Sheet.
          </p>
        </div>
      </div>
    </div>
  );
};

/* Workspace App */
export const WorkspaceApp: React.FC = () => {
  const { theme, showToast } = useOS();
  const [code, setCode] = useState(
    `// main.js — LEIDA OS Fluid Kernel\nexport function bootFluidUI() {\n  const palette = "${theme.accentPrimary}";\n  return { status: "READY", fps: 120, palette };\n}`
  );
  const [output, setOutput] = useState<string | null>(null);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <StatusBar time="10:18" />
      <AppHeader
        title="Workspace • main.js"
        right={
          <button
            type="button"
            onClick={() => {
              setOutput('✓ Kompilasi sukses: status=READY, fps=120');
              showToast('Skrip main.js dijalankan');
            }}
            className="px-3 py-1 rounded-full text-[11px] font-bold text-white cursor-pointer active:scale-95"
            style={{ background: theme.accentPrimary }}
          >
            Jalankan
          </button>
        }
      />
      <div className="flex-1 px-4 pb-4 flex flex-col gap-2.5 overflow-hidden">
        <div className="flex-1 leida-glass rounded-[22px] p-3 flex flex-col">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 mb-2">
            <Code2 className="w-3.5 h-3.5" style={{ color: theme.accentPrimary }} />
            <span>main.js</span>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="flex-1 w-full bg-transparent font-mono text-[11px] leading-relaxed text-slate-800 focus:outline-none resize-none"
          />
        </div>
        {output && (
          <div className="leida-glass rounded-2xl px-3.5 py-2 text-[11px] font-mono text-emerald-700">
            {output}
          </div>
        )}
      </div>
    </div>
  );
};

/* Design App */
export const DesignApp: React.FC = () => {
  const { theme, openApp } = useOS();
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <StatusBar time="10:18" />
      <AppHeader title="LEIDA Design Studio" />
      <div className="flex-1 px-4 pb-4 space-y-3 overflow-y-auto no-scrollbar">
        <div className="leida-glass rounded-[24px] p-5 flex flex-col items-center justify-center gap-3">
          <div
            className="w-24 h-24 rounded-[28px] shadow-lg flex items-center justify-center text-white"
            style={{
              background: `linear-gradient(135deg, ${theme.accentPrimary}, #FF5E3A)`,
            }}
          >
            <LeidaMonogram size={42} />
          </div>
          <div className="text-xs font-bold">Sistem Token Aktif: {theme.accentPrimary}</div>
          <button
            type="button"
            onClick={() => openApp('settings')}
            className="px-4 py-1.5 rounded-full text-xs font-semibold text-white cursor-pointer"
            style={{ background: theme.accentPrimary }}
          >
            Ubah di Mesin Tema
          </button>
        </div>
      </div>
    </div>
  );
};

/* Acoustics / Music App */
export const AcousticsMusicApp: React.FC = () => {
  const {
    mediaIndex,
    mediaPlaying,
    toggleMediaPlay,
    nextTrack,
    prevTrack,
    theme,
    volume,
  } = useOS();
  const track = MEDIA_TRACKS[mediaIndex];

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <StatusBar time="10:18" />
      <AppHeader title="Acoustics • LEIDA Audio" />
      <div className="flex-1 px-5 pb-5 flex flex-col justify-between">
        <div
          className="h-52 rounded-[28px] shadow-lg flex flex-col items-center justify-center text-white p-6 text-center"
          style={{ background: track.gradient }}
        >
          <div className="text-lg font-bold">{track.title}</div>
          <div className="text-xs opacity-90 mt-1">{track.artist}</div>
          <div className="mt-4 text-[10px] font-semibold px-3 py-1 rounded-full bg-white/25">
            Output: {volume.muted ? 'Mute' : `${volume.media}%`}
          </div>
        </div>

        <div className="leida-glass rounded-[24px] p-4 flex items-center justify-around">
          <button
            type="button"
            onClick={prevTrack}
            className="p-2 text-slate-700 cursor-pointer active:scale-90"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          <button
            type="button"
            onClick={toggleMediaPlay}
            className="w-12 h-12 rounded-full text-white flex items-center justify-center shadow-md cursor-pointer active:scale-95"
            style={{ background: theme.accentPrimary }}
          >
            {mediaPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={nextTrack}
            className="p-2 text-slate-700 cursor-pointer active:scale-90"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>
      </div>
    </div>
  );
};

/* Vault / Files App */
export const VaultApp: React.FC = () => {
  const { capturedPhotos, theme } = useOS();
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <StatusBar time="10:18" />
      <AppHeader title="Files / Vault" />
      <div className="flex-1 px-4 pb-4 overflow-y-auto no-scrollbar space-y-2.5">
        <div className="leida-glass rounded-[22px] p-3.5 flex items-center gap-3">
          <FolderLock className="w-5 h-5" style={{ color: theme.accentPrimary }} />
          <div>
            <div className="text-xs font-bold">Penyimpanan Terenkripsi</div>
            <div className="text-[10.5px] text-slate-500">
              {capturedPhotos.length} foto • Dokumen LEIDA OS
            </div>
          </div>
        </div>
        {capturedPhotos.map((p) => (
          <div key={p.id} className="leida-glass rounded-2xl p-3 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold">{p.title}</div>
              <div className="text-[10px] text-slate-500">
                {p.mode} • {p.zoom} • {p.time}
              </div>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sky-50 text-sky-700">
              {p.source === 'webcam' ? 'Kamera' : 'Simulasi'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* Weather & Calendar Apps */
export const WeatherApp: React.FC = () => (
  <div className="flex-1 flex flex-col overflow-hidden">
    <StatusBar time="10:18" />
    <AppHeader title="Cuaca • Jakarta" />
    <div className="px-4 space-y-3">
      <div className="leida-glass rounded-[26px] p-6 flex flex-col items-center text-center">
        <SunCloud3DIcon size={72} />
        <div className="text-4xl font-bold tabular-nums mt-2">24°C</div>
        <div className="text-xs font-semibold text-slate-600 mt-1">
          Cerah Berawan • Kualitas Udara Baik
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        {[
          { t: '12:00', v: '26°C' },
          { t: '15:00', v: '27°C' },
          { t: '18:00', v: '23°C' },
        ].map((h) => (
          <div key={h.t} className="leida-glass rounded-2xl p-3">
            <div className="text-[10px] text-slate-500">{h.t}</div>
            <Sun className="w-4 h-4 text-amber-500 mx-auto my-1" />
            <div className="text-xs font-bold tabular-nums">{h.v}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const CalendarApp: React.FC = () => {
  const { theme } = useOS();
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <StatusBar time="10:18" />
      <AppHeader title="Kalender • 30 Des" />
      <div className="px-4 space-y-2.5">
        {[
          { time: '10:30', title: 'AI Architecture Sync', tag: '95 min • Fokus' },
          { time: '13:30', title: 'Review Desain Kamera & Optik', tag: '45 min' },
          { time: '16:00', title: 'Demo Prototipe LEIDA OS', tag: 'Tim Inti' },
        ].map((ev) => (
          <div key={ev.time} className="leida-glass rounded-2xl p-3.5 flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0"
              style={{ background: theme.accentPrimary }}
            >
              <CalendarIcon className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold">{ev.title}</div>
              <div className="text-[10.5px] text-slate-500 tabular-nums">
                {ev.time} WIB • {ev.tag}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
