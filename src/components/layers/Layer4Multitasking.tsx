import React, { useRef, useState } from 'react';
import {
  Columns,
  Globe,
  Lock,
  Pause,
  PictureInPicture2,
  Play,
  PlusSquare,
  Trash2,
  Unlock,
  X,
} from 'lucide-react';
import { useOS } from '../../context/OSContext';
import { MEDIA_TRACKS, OS_APPS } from '../../data/osData';
import { usePresence, useRubberBandScroll } from '../../hooks/useFluidPhysics';
import { AppIconGlyph, LeidaMonogram } from '../common/LeidaIcons';

export const MultitaskingLayer: React.FC = () => {
  const {
    recentsOpen,
    setRecentsOpen,
    recentTasks,
    togglePinTask,
    closeRecentTask,
    closeAllRecentTasks,
    openApp,
    theme,
    setSplitScreenOpen,
    setFloatingCalcOpen,
    setPipMediaOpen,
  } = useOS();

  const presence = usePresence(recentsOpen, 240);
  const { bindScrollProps, rubberStyle } = useRubberBandScroll();

  if (!presence.rendered) return null;

  return (
    <div
      className={`absolute inset-0 z-30 flex flex-col justify-between bg-white/44 backdrop-blur-2xl pt-6 pb-3 px-4 ${
        presence.exiting ? 'leida-exit-fluid' : 'leida-transition-fluid'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center gap-1">
              <LeidaMonogram size={10} />
              <span>Multitasking</span>
            </span>
          </div>
          <h2 className="text-sm font-bold text-os-primary mt-1">
            Bilah Tugas • Aplikasi Terbaru
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setRecentsOpen(false)}
          className="w-8 h-8 rounded-full leida-glass flex items-center justify-center text-os-primary cursor-pointer leida-press"
          title="Tutup Bilah Tugas"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Window Management Mode Shortcuts */}
      <div className="flex items-center gap-1.5 my-2">
        <button
          type="button"
          onClick={() => {
            setRecentsOpen(false);
            setSplitScreenOpen(true);
          }}
          className="flex-1 leida-glass py-1.5 px-2 rounded-full text-[10.5px] font-semibold text-os-primary hover:bg-white flex items-center justify-center gap-1 cursor-pointer leida-press"
        >
          <Columns className="w-3 h-3" style={{ color: theme.accentPrimary }} />
          <span>Split Screen</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setRecentsOpen(false);
            setFloatingCalcOpen(true);
          }}
          className="flex-1 leida-glass py-1.5 px-2 rounded-full text-[10.5px] font-semibold text-os-primary hover:bg-white flex items-center justify-center gap-1 cursor-pointer leida-press"
        >
          <PlusSquare className="w-3 h-3" style={{ color: theme.accentPrimary }} />
          <span>Floating Calc</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setRecentsOpen(false);
            setPipMediaOpen(true);
          }}
          className="flex-1 leida-glass py-1.5 px-2 rounded-full text-[10.5px] font-semibold text-os-primary hover:bg-white flex items-center justify-center gap-1 cursor-pointer leida-press"
        >
          <PictureInPicture2 className="w-3 h-3" style={{ color: theme.accentPrimary }} />
          <span>PiP Media</span>
        </button>
      </div>

      {/* Tilted 3D Glass Card Stack with Rubber-banding */}
      <div {...bindScrollProps} className="flex-1 overflow-y-auto no-scrollbar py-2">
        <div style={rubberStyle} className="space-y-3">
          {recentTasks.length === 0 ? (
            <div className="leida-glass leida-squircle p-10 text-center text-xs text-os-secondary">
              Tidak ada aplikasi terbaru yang berjalan.
            </div>
          ) : (
            recentTasks.map((task, idx) => {
              const app = OS_APPS.find((a) => a.id === task.appId);
              if (!app) return null;
              return (
                <div
                  key={task.appId}
                  onClick={(e) => openApp(task.appId, e.currentTarget)}
                  className="leida-glass-strong leida-squircle p-3.5 cursor-pointer transition-all duration-300 hover:scale-[1.01] leida-press"
                  style={{
                    transform: `perspective(900px) rotateX(${Math.max(-4, 2 - idx)}deg)`,
                  }}
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2.5">
                      <AppIconGlyph
                        appId={task.appId}
                        shape={theme.iconShape}
                        accent={theme.accentPrimary}
                        size={28}
                      />
                      <div>
                        <div className="text-xs font-bold text-os-primary">{app.name}</div>
                        <div
                          className="text-[10px] font-semibold"
                          style={{ color: theme.accentPrimary }}
                        >
                          {task.ramLabel}
                        </div>
                      </div>
                    </div>

                    <div
                      className="flex items-center gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => togglePinTask(task.appId)}
                        className={`w-7 h-7 rounded-full flex items-center justify-center cursor-pointer leida-press ${
                          task.pinned
                            ? 'text-white animate-tactile-bounce'
                            : 'bg-slate-200/70 text-slate-600 hover:bg-slate-200'
                        }`}
                        style={task.pinned ? { background: theme.accentPrimary } : undefined}
                        title={task.pinned ? 'Lepas Kunci' : 'Kunci Aplikasi'}
                      >
                        {task.pinned ? (
                          <Lock className="w-3.5 h-3.5" />
                        ) : (
                          <Unlock className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => closeRecentTask(task.appId)}
                        className="w-7 h-7 rounded-full bg-slate-200/70 text-slate-600 hover:bg-rose-100 hover:text-rose-600 flex items-center justify-center cursor-pointer leida-press"
                        title="Tutup Aplikasi"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Mini Preview Card */}
                  <div className="h-16 rounded-2xl bg-white/45 px-3 py-2 flex items-center justify-between">
                    <div className="text-[11px] text-os-secondary line-clamp-2 max-w-[75%]">
                      {app.description}
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/70 text-os-primary">
                      Buka
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Bottom Clear All + Floating Dock Taskbar */}
      <div className="pt-2 flex flex-col items-center gap-2.5">
        <button
          type="button"
          onClick={closeAllRecentTasks}
          className="px-5 py-1.5 rounded-full bg-white/85 border border-rose-300 text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-1.5 cursor-pointer leida-press"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Tutup Semua</span>
        </button>

        <div className="w-full leida-glass rounded-[24px] px-4 py-1.5 flex items-center justify-around">
          {(['phone', 'messages', 'leida-hub', 'workspace'] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={(e) => openApp(id, e.currentTarget)}
              className="p-1 rounded-xl hover:bg-white/70 cursor-pointer leida-press"
            >
              <AppIconGlyph
                appId={id}
                shape={theme.iconShape}
                accent={theme.accentPrimary}
                size={30}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export const WindowManagerOverlays: React.FC = () => {
  const {
    splitScreenOpen,
    setSplitScreenOpen,
    floatingCalcOpen,
    setFloatingCalcOpen,
    pipMediaOpen,
    setPipMediaOpen,
    theme,
    mediaIndex,
    mediaPlaying,
    toggleMediaPlay,
    openApp,
    showToast,
  } = useOS();

  const splitPresence = usePresence(splitScreenOpen, 240);
  const calcPresence = usePresence(floatingCalcOpen, 220);
  const pipPresence = usePresence(pipMediaOpen, 220);

  // Floating Draggable Calculator State
  const [calcPos, setCalcPos] = useState({ x: 185, y: 155 });
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(
    null
  );
  const [miniDisplay, setMiniDisplay] = useState('0');
  const [miniExpr, setMiniExpr] = useState('');

  // Split Screen interactive code tab
  const [codeTab, setCodeTab] = useState<'main.js' | 'fluid.css'>('main.js');

  const track = MEDIA_TRACKS[mediaIndex];

  const handleMiniPress = (key: string) => {
    if (key === 'C') {
      setMiniDisplay('0');
      setMiniExpr('');
      return;
    }
    if (key === '=') {
      try {
        const sanitized = (miniExpr || miniDisplay)
          .replace(/×/g, '*')
          .replace(/÷/g, '/')
          .replace(/−/g, '-');
        const result = Function(`"use strict"; return (${sanitized})`)();
        setMiniDisplay(String(Number.isFinite(result) ? Number(result.toFixed(4)) : 'Error'));
        setMiniExpr('');
      } catch {
        setMiniDisplay('Error');
      }
      return;
    }
    const next =
      miniDisplay === '0' && !['+', '−', '×', '÷', '.'].includes(key) ? key : miniDisplay + key;
    setMiniDisplay(next);
    setMiniExpr(next);
  };

  return (
    <>
      {/* Split Screen Mode: Arrow Browser (Top) + Workspace main.js (Bottom) */}
      {splitPresence.rendered && (
        <div
          className={`absolute inset-0 z-20 flex flex-col bg-slate-100/85 backdrop-blur-xl pt-8 pb-6 px-2.5 gap-2 ${
            splitPresence.exiting ? 'leida-exit-fluid' : 'leida-transition-fluid'
          }`}
        >
          {/* Top Half: Arrow Browser */}
          <div className="flex-1 leida-glass-strong rounded-[24px] overflow-hidden flex flex-col">
            <div className="px-3 py-2 border-b border-slate-200/70 flex items-center justify-between bg-white/70">
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5" style={{ color: theme.accentPrimary }} />
                <div>
                  <div className="text-[11px] font-bold leading-none text-slate-900">
                    Arrow Browser
                  </div>
                  <div className="text-[9.5px] text-slate-500">leida.tech</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSplitScreenOpen(false)}
                className="w-6 h-6 rounded-full hover:bg-slate-200/70 flex items-center justify-center text-slate-600 cursor-pointer leida-press"
                title="Tutup Split Screen"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-3 flex-1 overflow-y-auto no-scrollbar space-y-2.5">
              <div className="rounded-xl bg-gradient-to-r from-sky-50 to-orange-50 p-3 border border-white">
                <div className="text-xs font-bold text-slate-900">LEIDA Fluid Engine 2.0</div>
                <p className="text-[10.5px] text-slate-600 mt-1">
                  Arsitektur antarmuka kaca berlapis dengan latensi transisi di bawah 16ms.
                </p>
                <button
                  type="button"
                  onClick={(e) => {
                    setSplitScreenOpen(false);
                    openApp('arrow-browser', e.currentTarget);
                  }}
                  className="mt-2 px-3 py-1 rounded-full text-[10px] font-semibold text-white cursor-pointer leida-press"
                  style={{ background: theme.accentPrimary }}
                >
                  Perbesar Browser
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="h-14 rounded-xl bg-white/80 p-2 border border-white">
                  <div className="w-10 h-2 rounded bg-sky-200 mb-1.5" />
                  <div className="w-full h-1.5 rounded bg-slate-200 mb-1" />
                  <div className="w-3/4 h-1.5 rounded bg-slate-200" />
                </div>
                <div className="h-14 rounded-xl bg-white/80 p-2 border border-white">
                  <div className="w-10 h-2 rounded bg-orange-200 mb-1.5" />
                  <div className="w-full h-1.5 rounded bg-slate-200 mb-1" />
                  <div className="w-2/3 h-1.5 rounded bg-slate-200" />
                </div>
              </div>
            </div>
          </div>

          {/* Center Split Divider */}
          <div className="flex justify-center">
            <div className="w-12 h-1 rounded-full bg-slate-400/50" />
          </div>

          {/* Bottom Half: Workspace (main.js) */}
          <div className="flex-1 leida-glass-strong rounded-[24px] overflow-hidden flex flex-col">
            <div className="px-3 py-2 border-b border-slate-200/70 flex items-center justify-between bg-white/70">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-bold text-sky-600">&lt;/&gt;</span>
                <div>
                  <div className="text-[11px] font-bold leading-none text-slate-900">
                    Workspace
                  </div>
                  <div className="text-[9.5px] text-slate-500">{codeTab}</div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {(['main.js', 'fluid.css'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setCodeTab(t)}
                    className={`px-2 py-0.5 rounded-full text-[9.5px] font-semibold cursor-pointer leida-press ${
                      codeTab === t ? 'bg-slate-900 text-white' : 'bg-slate-200/70 text-slate-600'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <pre className="p-3 text-[10px] font-mono leading-relaxed text-slate-700 overflow-auto no-scrollbar flex-1 bg-white/60">
              {codeTab === 'main.js'
                ? `import { FluidMotion } from '@leida/os';\n\nexport const initDesktop = () => {\n  FluidMotion.register({\n    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',\n    glassBlur: '28px',\n    ribbonAccent: '${theme.accentPrimary}'\n  });\n};`
                : `:root {\n  --accent-cyan: ${theme.accentPrimary};\n  --glass-bg: rgba(255, 255, 255, 0.76);\n  --ease-fluid: cubic-bezier(0.22, 1, 0.36, 1);\n}`}
            </pre>
          </div>
        </div>
      )}

      {/* Draggable Floating Mini Calculator */}
      {calcPresence.rendered && (
        <div
          className={`absolute z-30 w-[176px] leida-glass-strong rounded-[24px] p-2.5 shadow-2xl ${
            calcPresence.exiting ? 'leida-exit-spring' : 'leida-transition-spring'
          }`}
          style={{ left: calcPos.x, top: calcPos.y }}
        >
          <div
            onPointerDown={(e) => {
              if ((e.target as HTMLElement).closest('button')) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              dragRef.current = {
                startX: e.clientX,
                startY: e.clientY,
                origX: calcPos.x,
                origY: calcPos.y,
              };
            }}
            onPointerMove={(e) => {
              if (!dragRef.current) return;
              const dx = e.clientX - dragRef.current.startX;
              const dy = e.clientY - dragRef.current.startY;
              setCalcPos({
                x: Math.max(8, Math.min(200, dragRef.current.origX + dx)),
                y: Math.max(44, Math.min(540, dragRef.current.origY + dy)),
              });
            }}
            onPointerUp={() => {
              dragRef.current = null;
            }}
            className="flex items-center justify-between mb-1.5 cursor-grab active:cursor-grabbing select-none touch-none"
          >
            <span className="text-[9.5px] font-bold text-os-secondary">••• Geser</span>
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => setFloatingCalcOpen(false)}
              aria-label="Tutup Kalkulator Mengambang"
              className="w-5 h-5 rounded-full bg-slate-200/70 hover:bg-slate-300 flex items-center justify-center text-slate-600 cursor-pointer leida-press"
            >
              <X className="w-3 h-3" />
            </button>
          </div>

          <div className="rounded-xl bg-white/90 px-2.5 py-1.5 text-right text-lg font-bold tabular-nums text-slate-900 mb-2 truncate border border-slate-200/60">
            {miniDisplay}
          </div>

          <div className="grid grid-cols-4 gap-1">
            {['C', '÷', '×', '−', '7', '8', '9', '+', '4', '5', '6', '=', '1', '2', '3', '0'].map(
              (k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => handleMiniPress(k)}
                  className={`h-7 rounded-lg text-[11px] font-bold cursor-pointer leida-press ${
                    k === '='
                      ? 'text-white'
                      : ['÷', '×', '−', '+'].includes(k)
                      ? 'text-white'
                      : 'bg-white/85 text-slate-800'
                  }`}
                  style={
                    k === '='
                      ? { background: 'linear-gradient(135deg, #FF5E3A, #FF9500)' }
                      : ['÷', '×', '−', '+'].includes(k)
                      ? { background: theme.accentPrimary }
                      : undefined
                  }
                >
                  {k}
                </button>
              )
            )}
          </div>
        </div>
      )}

      {/* Picture-in-Picture (PiP) Media Card */}
      {pipPresence.rendered && (
        <div
          className={`absolute left-3.5 bottom-24 z-30 w-[166px] leida-glass-strong rounded-[22px] p-2.5 shadow-xl ${
            pipPresence.exiting ? 'leida-exit-spring' : 'leida-transition-spring'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[9px] font-bold text-os-secondary">PiP Media</span>
            <button
              type="button"
              onClick={() => setPipMediaOpen(false)}
              className="w-4 h-4 rounded-full bg-slate-200/80 flex items-center justify-center text-slate-600 cursor-pointer leida-press"
            >
              <X className="w-2.5 h-2.5" />
            </button>
          </div>
          <div
            onClick={(e) => {
              setPipMediaOpen(false);
              openApp('music', e.currentTarget);
              showToast('Membuka pemutar penuh');
            }}
            className="h-14 rounded-xl mb-1.5 relative overflow-hidden cursor-pointer flex items-center justify-center leida-press"
            style={{ background: track.gradient }}
          >
            <div className="text-[10px] font-bold text-white drop-shadow">{track.title}</div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-os-primary truncate">
              {track.title}
            </span>
            <button
              type="button"
              onClick={toggleMediaPlay}
              className="w-6 h-6 rounded-full text-white flex items-center justify-center cursor-pointer leida-press"
              style={{ background: theme.accentPrimary }}
            >
              {mediaPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 ml-0.5" />}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
