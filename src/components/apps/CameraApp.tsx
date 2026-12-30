import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  RefreshCw,
  Settings,
  Video,
  Zap,
} from 'lucide-react';
import { useOS } from '../../context/OSContext';
import { LeidaMonogram } from '../common/LeidaIcons';
import { StatusBar } from '../shell/SmartphoneShell';

export const CameraApp: React.FC = () => {
  const {
    closeActiveApp,
    openApp,
    theme,
    batteryLevel,
    addCapturedPhoto,
    capturedPhotos,
    showToast,
  } = useOS();

  const [flashOn, setFlashOn] = useState(false);
  const [hdrOn, setHdrOn] = useState(true);
  const [zoom, setZoom] = useState<'0.5x' | '1x' | '3x'>('1x');
  const [mode, setMode] = useState<'POTRET' | 'FOTO' | 'VIDEO' | 'PRO'>('FOTO');
  const [shutterFlash, setShutterFlash] = useState(false);
  const [useWebcam, setUseWebcam] = useState(false);
  const [webcamError, setWebcamError] = useState<string | null>(null);
  const [recordingVideo, setRecordingVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;
    if (!useWebcam) return;

    if (!navigator.mediaDevices?.getUserMedia) {
      setWebcamError('Kamera browser tidak tersedia — menampilkan viewfinder simulasi.');
      setUseWebcam(false);
      return;
    }

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'environment' } })
      .then((s) => {
        stream = s;
        if (videoRef.current) {
          videoRef.current.srcObject = s;
        }
        setWebcamError(null);
      })
      .catch(() => {
        setWebcamError('Akses kamera ditolak/tidak tersedia — kembali ke simulasi optik.');
        setUseWebcam(false);
      });

    return () => {
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [useWebcam]);

  const zoomScale = zoom === '0.5x' ? 0.85 : zoom === '1x' ? 1 : 1.55;

  const handleShutter = () => {
    if (mode === 'VIDEO') {
      setRecordingVideo((r) => !r);
      showToast(recordingVideo ? 'Video disimpan ke Vault (simulasi)' : 'Merekam video...');
      return;
    }
    setShutterFlash(true);
    window.setTimeout(() => setShutterFlash(false), 260);
    addCapturedPhoto({
      id: `cam-${Date.now()}`,
      title: `Optic ${mode} (${zoom})`,
      mode,
      zoom,
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      source: useWebcam ? 'webcam' : 'sim',
    });
    showToast(`Foto ${mode} (${zoom}) disimpan ke Vault`);
  };

  return (
    <div className="relative flex-1 flex flex-col justify-between overflow-hidden bg-slate-100">
      <StatusBar time="10:18" />

      {/* Top Optic Cam Bar */}
      <div className="relative z-20 px-4 py-2 flex items-center justify-between leida-glass mx-3 rounded-2xl">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={closeActiveApp}
            className="w-7 h-7 rounded-full bg-white/80 flex items-center justify-center text-slate-700 cursor-pointer active:scale-95"
            title="Keluar"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setFlashOn((f) => !f)}
            className={`p-1 rounded-full cursor-pointer ${
              flashOn ? 'text-amber-500' : 'text-slate-600'
            }`}
            title="Flash"
          >
            <Zap className="w-4 h-4 fill-current" />
          </button>
          <button
            type="button"
            onClick={() => setHdrOn((h) => !h)}
            className={`text-[11px] font-bold px-1.5 py-0.5 rounded-md cursor-pointer ${
              hdrOn ? 'bg-slate-900 text-white' : 'text-slate-500'
            }`}
          >
            HDR
          </button>
        </div>

        <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center">
          <LeidaMonogram size={13} />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold tabular-nums text-slate-700">
            {batteryLevel}%
          </span>
          <button
            type="button"
            onClick={() => setUseWebcam((w) => !w)}
            className="p-1 rounded-full bg-white/80 text-slate-700 cursor-pointer"
            title="Ganti Simulasi / Kamera Webcam"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Viewfinder */}
      <div className="relative flex-1 my-2 mx-3 rounded-[28px] overflow-hidden border border-white shadow-inner bg-gradient-to-b from-sky-100 via-sky-50 to-slate-200">
        {useWebcam ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover transition-transform duration-300"
            style={{ transform: `scale(${zoomScale})` }}
          />
        ) : (
          /* Bright Modern Glass Architecture Simulation Scene */
          <div
            className="w-full h-full transition-transform duration-500 ease-out flex items-center justify-center"
            style={{
              transform: `scale(${zoomScale})`,
              filter: hdrOn ? 'contrast(1.06) saturate(1.08)' : 'none',
            }}
          >
            <svg viewBox="0 0 360 460" className="w-full h-full">
              <defs>
                <linearGradient id="skyCam" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#BAE6FD" />
                  <stop offset="65%" stopColor="#F0F9FF" />
                  <stop offset="100%" stopColor="#E2E8F0" />
                </linearGradient>
                <linearGradient id="glassWall" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.88" />
                </linearGradient>
              </defs>
              <rect width="360" height="460" fill="url(#skyCam)" />
              {/* Sunlight glow */}
              <circle cx="290" cy="70" r="45" fill="#FEF08A" opacity="0.45" />
              {/* Ground plaza */}
              <polygon points="0,340 360,320 360,460 0,460" fill="#CBD5E1" />
              <polygon points="40,360 320,340 360,460 0,460" fill="#E2E8F0" />
              {/* Modern White & Glass Pavilion */}
              <polygon points="65,165 215,115 215,345 65,335" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
              <polygon points="215,115 305,155 305,330 215,345" fill="#E2E8F0" />
              {/* Glass Windows */}
              <polygon points="80,180 200,140 200,245 80,255" fill="url(#glassWall)" stroke="#FFFFFF" strokeWidth="2" />
              <polygon points="80,265 200,255 200,335 80,330" fill="url(#glassWall)" stroke="#FFFFFF" strokeWidth="2" />
              <polygon points="222,138 292,168 292,248 222,244" fill="url(#glassWall)" stroke="#FFFFFF" strokeWidth="1.5" />
              {/* Foliage accents */}
              <circle cx="48" cy="315" r="32" fill="#4ADE80" opacity="0.8" />
              <circle cx="315" cy="310" r="26" fill="#22C55E" opacity="0.75" />
            </svg>
          </div>
        )}

        {/* Mode / Simulation badge */}
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-md text-[9.5px] font-semibold text-slate-700">
          {useWebcam ? 'Kamera Langsung' : 'Simulasi Optik'} • {mode}
        </div>

        {mode === 'PRO' && (
          <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/75 backdrop-blur-md text-[9px] font-mono text-white tabular-nums leida-transition-fluid">
            ISO 100 • 1/250s • f/1.8
          </div>
        )}

        {mode === 'POTRET' && (
          <div className="pointer-events-none absolute inset-6 rounded-3xl border border-white/60 shadow-[inset_0_0_24px_rgba(255,255,255,0.35)]" />
        )}

        {webcamError && (
          <div className="absolute top-11 inset-x-4 rounded-xl bg-amber-50/95 px-3 py-1.5 text-[10px] font-medium text-amber-800 border border-amber-200">
            {webcamError}
          </div>
        )}

        {/* Zoom Pills */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 leida-glass rounded-full p-1 flex items-center gap-1">
          {(['0.5x', '1x', '3x'] as const).map((z) => {
            const active = zoom === z;
            return (
              <button
                key={z}
                type="button"
                onClick={() => setZoom(z)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold tabular-nums transition-all cursor-pointer leida-press ${
                  active ? 'text-white shadow-xs' : 'text-os-primary hover:bg-white/45'
                }`}
                style={active ? { background: theme.accentPrimary } : undefined}
              >
                {z}
              </button>
            );
          })}
        </div>

        {shutterFlash && (
          <div className="pointer-events-none absolute inset-0 bg-white animate-shutter-flash" />
        )}
      </div>

      {/* Bottom Mode Selector & Shutter */}
      <div className="px-4 pb-3 pt-1">
        <div className="flex items-center justify-center gap-5 mb-3">
          {(['POTRET', 'FOTO', 'VIDEO', 'PRO'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`text-[11px] font-bold tracking-wider transition-all cursor-pointer ${
                mode === m ? 'scale-105' : 'text-slate-400 hover:text-slate-600'
              }`}
              style={mode === m ? { color: theme.accentPrimary } : undefined}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between px-4">
          <button
            type="button"
            onClick={() => openApp('vault')}
            className="w-11 h-11 rounded-xl leida-glass overflow-hidden flex items-center justify-center cursor-pointer active:scale-95"
            title={`Lihat ${capturedPhotos.length} foto di Vault`}
          >
            <div className="w-full h-full bg-gradient-to-br from-sky-200 to-slate-300 flex items-center justify-center text-[10px] font-bold text-slate-700">
              {capturedPhotos.length}
            </div>
          </button>

          <button
            type="button"
            onClick={handleShutter}
            className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center cursor-pointer active:scale-90 transition-transform"
            style={{
              border: `3.5px solid ${recordingVideo ? '#F43F5E' : theme.accentPrimary}`,
            }}
            title="Ambil Foto / Rekam"
          >
            {mode === 'VIDEO' ? (
              recordingVideo ? (
                <div className="w-6 h-6 rounded-md bg-rose-500" />
              ) : (
                <Video className="w-6 h-6 text-rose-500" />
              )
            ) : (
              <div className="w-12 h-12 rounded-full bg-white border border-slate-200" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setUseWebcam((w) => !w);
              showToast(useWebcam ? 'Beralih ke Simulasi Optik' : 'Mencoba akses kamera browser...');
            }}
            className="w-11 h-11 rounded-full leida-glass flex items-center justify-center text-slate-700 cursor-pointer active:scale-95"
            title="Balik / Ganti Sumber Kamera"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
