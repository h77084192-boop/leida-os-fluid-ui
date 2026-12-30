import React, { useMemo, useState } from 'react';
import {
  Activity,
  AppWindow,
  ChevronDown,
  Clock,
  FolderOpen,
  Mic,
  Pause,
  Play,
  Plus,
  Repeat,
  Search,
  SkipBack,
  SkipForward,
  X,
} from 'lucide-react';
import { useOS } from '../../context/OSContext';
import { MEDIA_TRACKS, OS_APPS } from '../../data/osData';
import { usePresence, useRubberBandScroll } from '../../hooks/useFluidPhysics';
import { AppCategory, AppId } from '../../types/os';
import { AppIconGlyph, LeidaMonogram, SunCloud3DIcon } from '../common/LeidaIcons';
import { StatusBar } from '../shell/SmartphoneShell';

export const HomeScreen: React.FC = () => {
  const {
    theme,
    openApp,
    setAppDrawerOpen,
    setProductivityFolderOpen,
    setRecentsOpen,
    mediaIndex,
    mediaPlaying,
    mediaRepeat,
    toggleMediaPlay,
    nextTrack,
    prevTrack,
    toggleRepeat,
  } = useOS();

  const [homePage, setHomePage] = useState(0);
  const { bindScrollProps, rubberStyle } = useRubberBandScroll();
  const track = MEDIA_TRACKS[mediaIndex];

  const homeApps: AppId[] = [
    'leida-hub',
    'optic-cam',
    'arrow-browser',
    'workspace',
    'design',
    'acoustics',
    'vault',
    'settings',
  ];

  const openFolderFromBtn = () => {
    setProductivityFolderOpen(true);
  };

  return (
    <div className="relative flex-1 flex flex-col justify-between overflow-hidden">
      <StatusBar time="10:18" />

      {/* Main Scrollable Home Content with Rubber-band */}
      <div
        {...bindScrollProps}
        className="flex-1 px-4 pt-1 pb-2 overflow-y-auto no-scrollbar"
      >
        <div style={rubberStyle} className="flex flex-col gap-3">
          {/* Greeting Row */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-3">
              <span className="text-[32px] font-light tracking-tight tabular-nums leading-none text-os-primary">
                10:18
              </span>
              <div className="leading-tight">
                <div className="text-[13px] font-bold text-os-primary">Hello, Hidayat</div>
                <div className="text-[10.5px] font-medium text-os-secondary">
                  LEIDA OS • Fluid UI
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={openFolderFromBtn}
              className="leida-glass px-2.5 py-1.5 rounded-full flex items-center gap-1.5 text-[10.5px] font-semibold text-os-primary hover:bg-white/90 cursor-pointer leida-press"
              title="Buka Folder Produktivitas"
            >
              <FolderOpen className="w-3.5 h-3.5" style={{ color: theme.accentPrimary }} />
              <span>Produktivitas</span>
            </button>
          </div>

          {/* 2x2 Widget Grid */}
          <div className="grid grid-cols-2 gap-3">
            {/* Weather 2x2 */}
            <button
              type="button"
              onClick={(e) => openApp('weather', e.currentTarget)}
              className="leida-glass leida-squircle p-3.5 text-left flex flex-col justify-between h-[132px] hover:bg-white/90 cursor-pointer leida-press"
            >
              <div className="flex justify-center pt-0.5">
                <SunCloud3DIcon size={54} />
              </div>
              <div>
                <div className="text-[13px] font-bold tabular-nums text-os-primary">
                  24°C • Sunny
                </div>
                <div className="text-[11px] font-medium text-os-secondary">Jakarta</div>
              </div>
            </button>

            {/* Focus & Schedule 2x2 */}
            <button
              type="button"
              onClick={(e) => openApp('calendar', e.currentTarget)}
              className="leida-glass leida-squircle p-2.5 flex flex-col items-center justify-center relative h-[132px] hover:bg-white/90 cursor-pointer leida-press"
            >
              <svg className="w-[116px] h-[116px] -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="rgba(148,163,184,0.18)"
                  strokeWidth="6"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke={theme.accentPrimary}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 45}
                  strokeDashoffset={2 * Math.PI * 45 * 0.24}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                <div className="w-[74px] flex flex-col items-center">
                  <div className="text-[11px] font-bold leading-tight text-os-primary">
                    Focus &amp;
                    <br />
                    Schedule
                  </div>
                  <div className="mt-1 text-[8.5px] font-semibold text-os-secondary leading-[1.15]">
                    AI Sync • 95m
                  </div>
                </div>
              </div>
            </button>
          </div>

          {/* 4x2 Media Player Widget */}
          <div className="leida-glass leida-squircle p-3 flex items-center gap-3">
            {/* Fluid Wave Artwork */}
            <div
              onClick={(e) => openApp('music', e.currentTarget)}
              className="w-[116px] h-[68px] rounded-[18px] overflow-hidden relative shrink-0 cursor-pointer leida-press"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.68), rgba(224,242,254,0.45))',
              }}
            >
              <svg viewBox="0 0 120 70" className="w-full h-full">
                <path
                  d="M0 44 C 25 18, 52 56, 78 32 C 95 16, 108 26, 120 22"
                  fill="none"
                  stroke={theme.accentPrimary}
                  strokeWidth="2.5"
                  opacity="0.7"
                />
                <path
                  d="M0 32 C 30 56, 62 14, 92 42 C 106 54, 114 40, 120 34"
                  fill="none"
                  stroke="#FF5E3A"
                  strokeWidth="2"
                  opacity="0.65"
                />
                <path
                  d="M0 38 C 28 24, 58 46, 86 24 C 102 12, 112 36, 120 30"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="1.4"
                  opacity="0.5"
                />
              </svg>
            </div>

            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-bold truncate text-os-primary">{track.title}</div>
              <div className="text-[10.5px] text-os-secondary truncate mb-2">{track.artist}</div>
              <div className="flex items-center justify-between pr-1">
                <button
                  type="button"
                  onClick={prevTrack}
                  className="p-1 text-os-secondary hover:text-os-primary cursor-pointer leida-press"
                  title="Sebelumnya"
                >
                  <SkipBack className="w-3.5 h-3.5 fill-current" />
                </button>
                <button
                  type="button"
                  onClick={toggleMediaPlay}
                  className="w-7 h-7 rounded-full bg-white/90 shadow-sm flex items-center justify-center text-slate-900 cursor-pointer leida-press"
                  title={mediaPlaying ? 'Jeda' : 'Putar'}
                >
                  {mediaPlaying ? (
                    <Pause className="w-3.5 h-3.5 fill-current" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={nextTrack}
                  className="p-1 text-os-secondary hover:text-os-primary cursor-pointer leida-press"
                  title="Berikutnya"
                >
                  <SkipForward className="w-3.5 h-3.5 fill-current" />
                </button>
                <button
                  type="button"
                  onClick={toggleRepeat}
                  className="p-1 cursor-pointer leida-press"
                  style={{ color: mediaRepeat ? '#FF5E3A' : 'var(--text-secondary)' }}
                  title="Ulangi"
                >
                  <Repeat className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* 4x1 Daily Flow Bar */}
          <button
            type="button"
            onClick={(e) => openApp('leida-hub', e.currentTarget)}
            className="leida-glass rounded-[20px] px-3.5 py-2.5 flex items-center justify-between text-[11px] hover:bg-white/90 cursor-pointer leida-press"
          >
            <div className="flex items-center gap-2 font-bold text-os-primary">
              <Activity className="w-3.5 h-3.5" style={{ color: theme.accentPrimary }} />
              <span>Daily Flow</span>
            </div>
            <div className="flex items-center gap-3 text-os-secondary font-semibold tabular-nums">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" /> 5 min
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" /> 95 min
              </span>
            </div>
          </button>

          {/* 4x2 Frameless Geometric App Grid */}
          <div className="grid grid-cols-4 gap-x-2 gap-y-3 pt-1">
            {homeApps.map((appId) => {
              const app = OS_APPS.find((a) => a.id === appId)!;
              return (
                <button
                  key={appId}
                  type="button"
                  onClick={(e) => openApp(appId, e.currentTarget)}
                  className="flex flex-col items-center gap-1 group cursor-pointer leida-press"
                >
                  <AppIconGlyph
                    appId={appId}
                    shape={theme.iconShape}
                    accent={theme.accentPrimary}
                    size={48}
                  />
                  <span className="text-[10px] font-semibold text-os-primary text-center leading-[1.15] max-w-[78px]">
                    {app.shortName || app.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Page Indicator Dots */}
          <div className="flex items-center justify-center gap-1.5 pt-0.5">
            {[0, 1, 2].map((dot) => (
              <button
                key={dot}
                type="button"
                onClick={() => {
                  setHomePage(dot);
                  if (dot === 1) openFolderFromBtn();
                  if (dot === 2) setAppDrawerOpen(true);
                }}
                className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
                style={{
                  width: homePage === dot ? 14 : 6,
                  backgroundColor:
                    homePage === dot ? theme.accentPrimary : 'rgba(148,163,184,0.4)',
                }}
                aria-label={`Halaman ${dot + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating Capsule Dock */}
      <div className="px-4 pb-1.5">
        <div className="leida-glass rounded-[28px] px-4 py-2 flex items-center justify-between">
          <button
            type="button"
            onClick={(e) => openApp('phone', e.currentTarget)}
            className="p-1.5 rounded-2xl hover:bg-white/40 cursor-pointer leida-press"
            title="Telepon"
          >
            <AppIconGlyph appId="phone" shape={theme.iconShape} accent={theme.accentPrimary} size={34} />
          </button>
          <button
            type="button"
            onClick={(e) => openApp('messages', e.currentTarget)}
            className="p-1.5 rounded-2xl hover:bg-white/40 cursor-pointer leida-press"
            title="Pesan"
          >
            <AppIconGlyph appId="messages" shape={theme.iconShape} accent={theme.accentPrimary} size={34} />
          </button>
          <button
            type="button"
            onClick={(e) => openApp('leida-hub', e.currentTarget)}
            className="p-1.5 rounded-2xl hover:bg-white/40 cursor-pointer leida-press"
            title="LEIDA Hub"
          >
            <AppIconGlyph appId="leida-hub" shape={theme.iconShape} accent={theme.accentPrimary} size={34} />
          </button>
          <button
            type="button"
            onClick={(e) => openApp('calculator', e.currentTarget)}
            className="p-1.5 rounded-2xl hover:bg-white/40 cursor-pointer leida-press"
            title="Kalkulator & Catatan"
          >
            <AppIconGlyph appId="calculator" shape={theme.iconShape} accent={theme.accentPrimary} size={34} />
          </button>
          <button
            type="button"
            onClick={() => setAppDrawerOpen(true)}
            className="w-9 h-9 rounded-full bg-white/55 hover:bg-white/75 flex items-center justify-center text-os-primary cursor-pointer leida-press"
            title="Laci Aplikasi (App Drawer)"
          >
            <AppWindow className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Multitasking hint */}
        <div className="flex justify-center mt-1">
          <button
            type="button"
            onClick={() => setRecentsOpen(true)}
            className="text-[9.5px] font-semibold text-os-secondary hover:text-os-primary cursor-pointer"
          >
            Bilah Tugas • Multitasking
          </button>
        </div>
      </div>
    </div>
  );
};

export const ProductivityFolderOverlay: React.FC = () => {
  const {
    productivityFolderOpen,
    setProductivityFolderOpen,
    setAppDrawerOpen,
    openApp,
    theme,
    showToast,
  } = useOS();
  const folderPresence = usePresence(productivityFolderOpen, 240);

  if (!folderPresence.rendered) return null;

  const folderApps: AppId[] = [
    'workspace',
    'design',
    'leida-hub',
    'vault',
    'arrow-browser',
    'calculator',
  ];

  return (
    <div
      onClick={() => setProductivityFolderOpen(false)}
      className={`absolute inset-0 z-30 bg-slate-900/15 backdrop-blur-md flex items-center justify-center px-5 transition-opacity duration-200 ${
        folderPresence.exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full leida-glass-strong rounded-[32px] p-5 ${
          folderPresence.exiting ? 'leida-morph-exit' : 'leida-morph-enter'
        }`}
        style={{ transformOrigin: '80% 14%' }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-os-primary">Produktivitas</h2>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setProductivityFolderOpen(false);
                setAppDrawerOpen(true);
                showToast('Pilih aplikasi dari Laci Aplikasi');
              }}
              className="w-7 h-7 rounded-full bg-white/80 flex items-center justify-center text-slate-700 hover:text-slate-900 cursor-pointer leida-press"
              title="Tambah Aplikasi"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setProductivityFolderOpen(false)}
              className="w-7 h-7 rounded-full bg-white/80 flex items-center justify-center text-slate-700 hover:text-slate-900 cursor-pointer leida-press"
              title="Tutup Folder"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {folderApps.map((appId) => {
            const app = OS_APPS.find((a) => a.id === appId)!;
            return (
              <button
                key={appId}
                type="button"
                onClick={(e) => openApp(appId, e.currentTarget)}
                className="flex flex-col items-center gap-1.5 cursor-pointer leida-press"
              >
                <AppIconGlyph
                  appId={appId}
                  shape={theme.iconShape}
                  accent={theme.accentPrimary}
                  size={46}
                />
                <span className="text-[10px] font-semibold text-os-primary text-center leading-tight">
                  {app.shortName || app.name}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setProductivityFolderOpen(false);
              setAppDrawerOpen(true);
            }}
            className="flex flex-col items-center gap-1.5 cursor-pointer leida-press"
          >
            <div className="w-[46px] h-[46px] rounded-2xl bg-slate-200/70 border border-white flex items-center justify-center text-slate-600">
              <Plus className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-semibold text-os-secondary">Tambah</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const AppDrawerOverlay: React.FC = () => {
  const { appDrawerOpen, setAppDrawerOpen } = useOS();
  const drawerPresence = usePresence(appDrawerOpen, 240);

  if (!drawerPresence.rendered) return null;

  return (
    <AppDrawer
      exiting={drawerPresence.exiting}
      onClose={() => setAppDrawerOpen(false)}
    />
  );
};

const AppDrawer: React.FC<{ exiting: boolean; onClose: () => void }> = ({
  exiting,
  onClose,
}) => {
  const { openApp, theme, showToast } = useOS();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<AppCategory>('Semua');
  const { bindScrollProps, rubberStyle } = useRubberBandScroll();

  const frequentApps = useMemo(() => OS_APPS.filter((a) => a.frequent), []);

  const filteredApps = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OS_APPS.filter((a) => {
      const matchCat = category === 'Semua' || a.category === category;
      const matchQ =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [query, category]);

  const categories: AppCategory[] = ['Semua', 'Produktivitas', 'Kreatif', 'Sistem'];

  return (
    <div
      className={`absolute inset-0 z-30 flex flex-col backdrop-blur-2xl ${
        theme.mode === 'dark' ? 'bg-slate-900/62' : 'bg-white/46'
      } ${exiting ? 'leida-exit-fluid' : 'leida-transition-fluid'}`}
    >
      <StatusBar time="10:18" />

      {/* Header */}
      <div className="px-4 pt-1 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center">
            <LeidaMonogram size={14} />
          </div>
          <span className="text-sm font-bold tracking-tight text-os-primary">LEIDA OS</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-7 h-7 rounded-full bg-slate-200/70 flex items-center justify-center text-slate-700 hover:bg-slate-200 cursor-pointer leida-press"
          title="Tutup Laci Aplikasi"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {/* Universal Search Bar */}
      <div className="px-4 pb-3">
        <div className="leida-glass rounded-full px-3.5 py-2 flex items-center gap-2">
          <Search className="w-4 h-4 text-os-secondary shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari aplikasi atau file..."
            className="w-full bg-transparent text-xs font-medium text-os-primary placeholder:text-slate-400 focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-os-secondary hover:text-os-primary cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => showToast('Pencarian suara siap (simulasi)')}
              className="text-os-secondary hover:text-os-primary cursor-pointer"
            >
              <Mic className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable App Lists with Elastic Rubber-band */}
      <div {...bindScrollProps} className="flex-1 px-4 overflow-y-auto no-scrollbar pb-4">
        <div style={rubberStyle}>
          {!query && category === 'Semua' && (
            <div className="mb-4">
              <div className="text-[10px] font-bold tracking-wider text-os-secondary mb-2">
                SERING DIGUNAKAN
              </div>
              <div className="grid grid-cols-4 gap-2">
                {frequentApps.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={(e) => openApp(app.id, e.currentTarget)}
                    className="flex flex-col items-center gap-1 cursor-pointer leida-press"
                  >
                    <AppIconGlyph
                      appId={app.id}
                      shape={theme.iconShape}
                      accent={theme.accentPrimary}
                      size={44}
                    />
                    <span className="text-[10px] font-semibold text-os-primary text-center leading-tight">
                      {app.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="text-[10px] font-bold tracking-wider text-os-secondary mb-2">
              {query ? `HASIL PENCARIAN (${filteredApps.length})` : 'A – Z'}
            </div>
            {filteredApps.length === 0 ? (
              <div className="leida-glass rounded-2xl p-6 text-center text-xs text-os-secondary">
                Tidak ditemukan aplikasi untuk &ldquo;{query}&rdquo;
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-x-2 gap-y-3.5">
                {filteredApps.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={(e) => openApp(app.id, e.currentTarget)}
                    className="flex flex-col items-center gap-1 cursor-pointer leida-press"
                  >
                    <AppIconGlyph
                      appId={app.id}
                      shape={theme.iconShape}
                      accent={theme.accentPrimary}
                      size={44}
                    />
                    <span className="text-[10px] font-semibold text-os-primary text-center leading-tight">
                      {app.name}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Category Filter Pill Tabs */}
      <div className="px-4 pb-3 pt-1">
        <div className="leida-glass rounded-full p-1 flex items-center justify-between gap-1">
          {categories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`flex-1 py-1.5 rounded-full text-[10.5px] font-semibold transition-all duration-300 cursor-pointer leida-press ${
                  active ? 'text-white shadow-sm' : 'text-os-secondary hover:text-os-primary'
                }`}
                style={active ? { background: theme.accentPrimary } : undefined}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
