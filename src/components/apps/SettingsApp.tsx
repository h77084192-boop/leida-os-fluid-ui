import React, { useMemo, useState } from 'react';
import {
  Battery,
  ChevronLeft,
  ChevronRight,
  Lock,
  Palette,
  Search,
  Shield,
  Sun,
  Volume2,
  Wifi,
} from 'lucide-react';
import { useOS } from '../../context/OSContext';
import { SETTINGS_CATEGORIES, THEME_PALETTES } from '../../data/osData';
import { useRubberBandScroll } from '../../hooks/useFluidPhysics';
import { IconShape, ThemePaletteId } from '../../types/os';
import { StatusBar } from '../shell/SmartphoneShell';

export const SettingsApp: React.FC = () => {
  const {
    closeActiveApp,
    theme,
    setThemePalette,
    setThemeIconShape,
    setThemeMode,
    toggles,
    toggleControl,
    brightness,
    setBrightness,
    volume,
    setVolumeChannel,
    batteryLevel,
    goToScreen,
    showToast,
  } = useOS();

  const [query, setQuery] = useState('');
  const [subpage, setSubpage] = useState<string | null>(null);
  const { bindScrollProps, rubberStyle } = useRubberBandScroll();

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SETTINGS_CATEGORIES;
    return SETTINGS_CATEGORIES.filter(
      (c) =>
        c.title.toLowerCase().includes(q) || c.subtitle.toLowerCase().includes(q)
    );
  }, [query]);

  const iconForCategory = (id: string) => {
    switch (id) {
      case 'network':
        return <Wifi className="w-4 h-4" />;
      case 'display':
        return <Sun className="w-4 h-4" />;
      case 'sound':
        return <Volume2 className="w-4 h-4" />;
      case 'battery':
        return <Battery className="w-4 h-4" />;
      default:
        return <Shield className="w-4 h-4" />;
    }
  };

  const paletteKeys: ThemePaletteId[] = ['cyan', 'coral', 'pearl', 'lavender'];

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <StatusBar time="10:18" />

      {/* Header */}
      <div className="px-4 pt-1 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => (subpage ? setSubpage(null) : closeActiveApp())}
            className="w-8 h-8 rounded-full leida-glass flex items-center justify-center text-slate-700 cursor-pointer active:scale-95"
            title={subpage ? 'Kembali' : 'Beranda'}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <h1 className="text-xl font-bold tracking-tight">
            {subpage
              ? SETTINGS_CATEGORIES.find((c) => c.id === subpage)?.title
              : 'Pengaturan'}
          </h1>
        </div>
        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full leida-glass text-slate-600">
          LEIDA OS 2.0
        </span>
      </div>

      {subpage ? (
        <div className="flex-1 px-4 pb-4 overflow-y-auto no-scrollbar space-y-3">
          {subpage === 'network' && (
            <div className="leida-glass rounded-[24px] p-4 space-y-3">
              {[
                { key: 'wifi' as const, label: 'Wi-Fi (LEIDA-5G)' },
                { key: 'bluetooth' as const, label: 'Bluetooth (LEIDA Audio)' },
                { key: 'cellular' as const, label: 'Data Seluler 5G' },
                { key: 'hotspot' as const, label: 'Hotspot Pribadi' },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-800">{item.label}</span>
                  <button
                    type="button"
                    onClick={() => toggleControl(item.key)}
                    className="w-11 h-6 rounded-full p-0.5 transition-all cursor-pointer"
                    style={{
                      background: toggles[item.key] ? theme.accentPrimary : '#CBD5E1',
                    }}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        toggles[item.key] ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          )}

          {subpage === 'display' && (
            <div className="leida-glass rounded-[24px] p-4 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1.5">
                  <span>Kecerahan Layar</span>
                  <span className="tabular-nums">{brightness}%</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={100}
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  style={{ accentColor: theme.accentPrimary }}
                  className="w-full cursor-pointer"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold">Teduh Mata (Filter Hangat)</span>
                <button
                  type="button"
                  onClick={() => toggleControl('eyeComfort')}
                  className="w-11 h-6 rounded-full p-0.5 transition-all cursor-pointer"
                  style={{
                    background: toggles.eyeComfort ? theme.accentPrimary : '#CBD5E1',
                  }}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      toggles.eyeComfort ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          )}

          {subpage === 'sound' && (
            <div className="leida-glass rounded-[24px] p-4 space-y-3">
              {(['media', 'ring', 'notification', 'alarm'] as const).map((ch) => (
                <div key={ch}>
                  <div className="flex justify-between text-xs font-semibold capitalize mb-1">
                    <span>Volume {ch}</span>
                    <span className="tabular-nums">{volume[ch]}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={volume[ch]}
                    onChange={(e) => setVolumeChannel(ch, Number(e.target.value))}
                    style={{ accentColor: theme.accentPrimary }}
                    className="w-full cursor-pointer"
                  />
                </div>
              ))}
            </div>
          )}

          {subpage === 'battery' && (
            <div className="leida-glass rounded-[24px] p-4 space-y-3">
              <div className="text-2xl font-bold tabular-nums">{batteryLevel}%</div>
              <div className="text-xs text-slate-600">
                Kondisi baterai optimal • Estimasi 18 jam 20 menit tersisa.
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs font-semibold">Mode Hemat Daya</span>
                <button
                  type="button"
                  onClick={() => toggleControl('powerSaver')}
                  className="w-11 h-6 rounded-full p-0.5 transition-all cursor-pointer"
                  style={{
                    background: toggles.powerSaver ? theme.accentPrimary : '#CBD5E1',
                  }}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      toggles.powerSaver ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          )}

          {subpage === 'security' && (
            <div className="leida-glass rounded-[24px] p-4 space-y-3">
              <div className="text-xs text-slate-600 leading-relaxed">
                Face Unlock dan Pindai Sidik Jari aktif. PIN demo sistem saat ini adalah{' '}
                <span className="font-bold text-slate-900">123456</span>.
              </div>
              <button
                type="button"
                onClick={() => {
                  showToast('Menguji layar kunci & PIN');
                  goToScreen('pin');
                }}
                className="w-full py-2.5 rounded-2xl text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                style={{ background: theme.accentPrimary }}
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Uji Layar PIN Sekarang</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div {...bindScrollProps} className="flex-1 px-4 pb-4 overflow-y-auto no-scrollbar">
          <div style={rubberStyle} className="space-y-3">
            {/* Search Bar */}
            <div className="leida-glass rounded-full px-3.5 py-2 flex items-center gap-2">
              <Search className="w-4 h-4 text-os-secondary" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari pengaturan..."
                className="w-full bg-transparent text-xs font-medium text-os-primary focus:outline-none placeholder:text-slate-400"
              />
            </div>

            {/* Nested Settings List */}
            <div className="leida-glass leida-squircle divide-y divide-slate-900/5 overflow-hidden">
              {filteredCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSubpage(cat.id)}
                  className="w-full px-3.5 py-3 flex items-center justify-between hover:bg-white/40 transition-colors cursor-pointer text-left leida-press"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-7 h-7 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: `${cat.color}1C`, color: cat.color }}
                    >
                      {iconForCategory(cat.id)}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-os-primary truncate">
                        {cat.title}
                      </div>
                      <div className="text-[10px] text-os-secondary truncate">{cat.subtitle}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-os-secondary shrink-0" />
                </button>
              ))}
            </div>

            {/* Mesin Tema • LEIDA Palette (Real-Time) */}
            <div className="leida-glass leida-squircle p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4" style={{ color: theme.accentPrimary }} />
                  <span className="text-xs font-bold text-os-primary">
                    Mesin Tema • LEIDA Palette
                  </span>
                </div>
                <span className="text-[10px] font-semibold text-os-secondary">Real-Time</span>
              </div>

              {/* 4 Accent Swatches */}
              <div className="grid grid-cols-4 gap-2 text-center">
                {paletteKeys.map((key) => {
                  const p = THEME_PALETTES[key];
                  const selected = theme.palette === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setThemePalette(key)}
                      className="flex flex-col items-center gap-1.5 cursor-pointer leida-press"
                    >
                      <div
                        className={`w-11 h-11 rounded-full transition-all duration-300 flex items-center justify-center ${
                          selected ? 'ring-2 ring-offset-2 ring-slate-800 scale-105' : ''
                        }`}
                        style={{
                          background: p.swatchBg,
                          border: key === 'pearl' ? '1px solid #CBD5E1' : 'none',
                        }}
                      />
                      <span className="text-[9.5px] font-semibold text-os-secondary tabular-nums">
                        {p.hex}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Icon Shape Picker */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-semibold text-os-primary">Bentuk Ikon</span>
                <div className="flex items-center gap-1.5">
                  {(
                    [
                      { id: 'circle', label: 'Lingkaran' },
                      { id: 'squircle', label: 'Squircle' },
                      { id: 'frameless', label: 'Frameless' },
                    ] as { id: IconShape; label: string }[]
                  ).map((shape) => {
                    const active = theme.iconShape === shape.id;
                    return (
                      <button
                        key={shape.id}
                        type="button"
                        onClick={() => setThemeIconShape(shape.id)}
                        className={`px-2.5 py-1 rounded-xl text-[10.5px] font-semibold transition-all duration-300 cursor-pointer leida-press ${
                          active
                            ? 'text-white shadow-xs'
                            : 'bg-white/50 text-os-primary hover:bg-white/75'
                        }`}
                        style={active ? { background: theme.accentPrimary } : undefined}
                      >
                        {shape.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Light / Dark Mode Switcher */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-os-primary">Mode</span>
                <div className="bg-slate-200/75 rounded-full p-0.5 flex items-center gap-1">
                  {(['light', 'dark'] as const).map((m) => {
                    const active = theme.mode === m;
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setThemeMode(m)}
                        className={`px-3.5 py-1 rounded-full text-[11px] font-semibold transition-all duration-300 cursor-pointer leida-press ${
                          active ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                        }`}
                      >
                        {m === 'light' ? 'Terang' : 'Gelap'}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
