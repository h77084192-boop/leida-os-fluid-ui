import React, { useState } from 'react';
import {
  Clipboard,
  Cloud,
  CornerDownLeft,
  Delete,
  Globe,
  Link2,
  Mail,
  MessageCircle,
  Mic,
  MoreHorizontal,
  Settings,
  Smile,
  Users,
  X,
} from 'lucide-react';
import { useOS } from '../../context/OSContext';
import { usePresence } from '../../hooks/useFluidPhysics';
import { LeidaMonogram } from '../common/LeidaIcons';

export const SystemModalsAndKeyboard: React.FC = () => {
  const {
    permissionDialog,
    resolvePermissionDialog,
    shareSheetOpen,
    shareTargetTitle,
    closeShareSheet,
    keyboardOpen,
    keyboardValue,
    setKeyboardValue,
    submitKeyboard,
    closeKeyboard,
    theme,
    showToast,
  } = useOS();

  const [caps, setCaps] = useState(false);

  const permPresence = usePresence(Boolean(permissionDialog), 220);
  const sharePresence = usePresence(shareSheetOpen, 240);
  const kbdPresence = usePresence(keyboardOpen, 240);

  const row1 = ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'];
  const row2 = ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'];
  const row3 = ['Z', 'X', 'C', 'V', 'B', 'N', 'M'];
  const predictions = ['desain', 'antarmuka', 'teknologi'];

  const handleKeyPress = (char: string) => {
    const out = caps ? char.toUpperCase() : char.toLowerCase();
    setKeyboardValue(keyboardValue + out);
  };

  return (
    <>
      {/* Permission Dialog */}
      {permPresence.rendered && permissionDialog && (
        <div
          className={`absolute inset-0 z-40 bg-slate-900/20 backdrop-blur-sm flex items-center justify-center px-6 transition-opacity duration-200 ${
            permPresence.exiting ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div
            className={`w-full leida-glass-strong rounded-[30px] p-5 text-center shadow-2xl ${
              permPresence.exiting ? 'leida-exit-spring' : 'leida-transition-spring'
            }`}
          >
            <div className="mx-auto w-11 h-11 rounded-2xl bg-slate-900 text-white flex items-center justify-center mb-3 shadow-sm">
              <LeidaMonogram size={20} />
            </div>
            <h3 className="text-sm font-bold text-os-primary">{permissionDialog.title}</h3>
            <p className="text-[11.5px] text-os-secondary mt-2 leading-relaxed">
              {permissionDialog.description}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => resolvePermissionDialog(false)}
                className="py-2.5 rounded-2xl bg-slate-200/75 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer leida-press"
              >
                Tolak
              </button>
              <button
                type="button"
                onClick={() => resolvePermissionDialog(true)}
                className="py-2.5 rounded-2xl text-xs font-bold text-white shadow-sm cursor-pointer leida-press"
                style={{
                  background: `linear-gradient(135deg, ${theme.accentPrimary}, ${theme.accentSecondary})`,
                }}
              >
                Izinkan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Sheet */}
      {sharePresence.rendered && (
        <div
          onClick={closeShareSheet}
          className={`absolute inset-0 z-40 bg-slate-900/20 backdrop-blur-xs flex items-end transition-opacity duration-200 ${
            sharePresence.exiting ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full leida-glass-strong rounded-t-[32px] p-4 pb-6 shadow-2xl ${
              sharePresence.exiting ? 'leida-sheet-exit' : 'leida-sheet-enter'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-bold text-os-primary">
                  Bagikan ke Teman / Perangkat
                </h3>
                <p className="text-[10.5px] text-os-secondary">{shareTargetTitle}</p>
              </div>
              <button
                type="button"
                onClick={closeShareSheet}
                className="w-7 h-7 rounded-full bg-slate-200/75 flex items-center justify-center text-slate-600 cursor-pointer leida-press"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                if (navigator.clipboard?.writeText) {
                  navigator.clipboard.writeText('https://leida.tech/fluid-ui').catch(() => {});
                }
                showToast('Tautan berhasil disalin');
                closeShareSheet();
              }}
              className="leida-glass px-3.5 py-2 rounded-full text-xs font-semibold text-os-primary hover:bg-white inline-flex items-center gap-2 mb-4 cursor-pointer leida-press"
            >
              <Link2 className="w-3.5 h-3.5" style={{ color: theme.accentPrimary }} />
              <span>Salin Tautan</span>
            </button>

            <div className="grid grid-cols-6 gap-2 text-center">
              {[
                {
                  name: 'LEIDA Hub',
                  bg: '#1E293B',
                  color: '#FFFFFF',
                  icon: <LeidaMonogram size={16} />,
                },
                {
                  name: 'Pesan',
                  bg: '#22C55E',
                  color: '#FFFFFF',
                  icon: <MessageCircle className="w-4 h-4" />,
                },
                {
                  name: 'Email',
                  bg: '#0EA5E9',
                  color: '#FFFFFF',
                  icon: <Mail className="w-4 h-4" />,
                },
                {
                  name: 'Awan',
                  bg: '#38BDF8',
                  color: '#FFFFFF',
                  icon: <Cloud className="w-4 h-4" />,
                },
                {
                  name: 'Kontak Terdekat',
                  bg: '#E2E8F0',
                  color: '#475569',
                  icon: <Users className="w-4 h-4" />,
                },
                {
                  name: 'Lainnya',
                  bg: '#E2E8F0',
                  color: '#475569',
                  icon: <MoreHorizontal className="w-4 h-4" />,
                },
              ].map((target) => (
                <button
                  key={target.name}
                  type="button"
                  onClick={() => {
                    showToast(`Dibagikan via ${target.name}`);
                    closeShareSheet();
                  }}
                  className="flex flex-col items-center gap-1 cursor-pointer leida-press"
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-sm"
                    style={{ background: target.bg, color: target.color }}
                  >
                    {target.icon}
                  </div>
                  <span className="text-[9.5px] font-medium text-os-primary leading-tight">
                    {target.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Virtual On-Screen QWERTY Keyboard */}
      {kbdPresence.rendered && (
        <div
          className={`relative z-30 leida-glass-strong border-t border-white pt-1.5 pb-2 px-1.5 select-none ${
            kbdPresence.exiting ? 'leida-sheet-exit' : 'leida-sheet-enter'
          }`}
        >
          {/* Toolbar */}
          <div className="flex items-center justify-between px-2 pb-1.5 border-b border-slate-200/60">
            <div className="text-[10.5px] text-os-secondary font-medium truncate max-w-[160px]">
              {keyboardValue || 'Ketuk tombol...'}
            </div>
            <div className="flex items-center gap-2.5 text-os-secondary">
              <button
                type="button"
                onClick={() => setKeyboardValue(keyboardValue + ' 😊')}
                className="hover:text-os-primary cursor-pointer leida-press"
                title="Emoji"
              >
                <Smile className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => showToast('GIF picker siap')}
                className="text-[9.5px] font-bold px-1 rounded border border-slate-400 cursor-pointer leida-press"
              >
                GIF
              </button>
              <button
                type="button"
                onClick={() => setKeyboardValue(keyboardValue + 'LEIDA OS ')}
                className="hover:text-os-primary cursor-pointer leida-press"
                title="Tempel Clipboard"
              >
                <Clipboard className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={closeKeyboard}
                className="hover:text-os-primary cursor-pointer leida-press"
                title="Tutup Keyboard"
              >
                <Settings className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Predictive Text Row */}
          <div className="grid grid-cols-3 divide-x divide-slate-200/70 py-1.5 text-center">
            {predictions.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() =>
                  setKeyboardValue(
                    keyboardValue ? `${keyboardValue.trimEnd()} ${word} ` : `${word} `
                  )
                }
                className="text-xs font-medium text-os-primary hover:opacity-80 cursor-pointer leida-press"
              >
                {word}
              </button>
            ))}
          </div>

          {/* QWERTY Rows */}
          <div className="space-y-1.5">
            <div className="grid grid-cols-10 gap-1">
              {row1.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => handleKeyPress(k)}
                  className="h-9 rounded-lg bg-white/95 shadow-xs text-sm font-medium text-[#121826] leida-press cursor-pointer"
                >
                  {caps ? k : k.toLowerCase()}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-9 gap-1 px-3">
              {row2.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => handleKeyPress(k)}
                  className="h-9 rounded-lg bg-white/95 shadow-xs text-sm font-medium text-[#121826] leida-press cursor-pointer"
                >
                  {caps ? k : k.toLowerCase()}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setCaps((c) => !c)}
                className={`w-10 h-9 rounded-lg text-xs font-bold flex items-center justify-center leida-press cursor-pointer ${
                  caps ? 'text-white' : 'bg-slate-200/80 text-slate-700'
                }`}
                style={caps ? { background: theme.accentPrimary } : undefined}
              >
                ⇧
              </button>
              <div className="flex-1 grid grid-cols-7 gap-1">
                {row3.map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => handleKeyPress(k)}
                    className="h-9 rounded-lg bg-white/95 shadow-xs text-sm font-medium text-[#121826] leida-press cursor-pointer"
                  >
                    {caps ? k : k.toLowerCase()}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setKeyboardValue(keyboardValue.slice(0, -1))}
                className="w-10 h-9 rounded-lg bg-slate-200/80 text-slate-700 flex items-center justify-center leida-press cursor-pointer"
                title="Hapus"
              >
                <Delete className="w-4 h-4" />
              </button>
            </div>

            {/* Bottom Space & Enter Row */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setKeyboardValue(keyboardValue + '123')}
                className="w-11 h-9 rounded-lg bg-slate-200/80 text-[11px] font-bold text-slate-700 cursor-pointer leida-press"
              >
                123
              </button>
              <button
                type="button"
                onClick={() => setKeyboardValue(keyboardValue + '👍')}
                className="w-9 h-9 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center cursor-pointer leida-press"
              >
                <Smile className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setKeyboardValue(keyboardValue + ' ')}
                className="flex-1 h-9 rounded-lg bg-white/95 shadow-xs text-xs font-medium text-slate-600 leida-press cursor-pointer"
              >
                Spasi
              </button>
              <button
                type="button"
                onClick={() => setKeyboardValue(keyboardValue + '.')}
                className="w-9 h-9 rounded-lg bg-white/95 shadow-xs text-sm font-bold text-slate-700 leida-press cursor-pointer"
              >
                .
              </button>
              <button
                type="button"
                onClick={submitKeyboard}
                className="w-12 h-9 rounded-lg text-white flex items-center justify-center shadow-sm leida-press cursor-pointer"
                style={{ background: theme.accentPrimary }}
                title="Kirim / Enter"
              >
                <CornerDownLeft className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between px-2 pt-0.5 text-os-secondary">
              <button type="button" onClick={closeKeyboard} className="cursor-pointer leida-press">
                <Globe className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => showToast('Dikte suara siap (simulasi)')}
                className="cursor-pointer leida-press"
              >
                <Mic className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
