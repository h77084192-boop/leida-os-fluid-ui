import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_CONTACTS,
  INITIAL_MESSAGES,
  INITIAL_NOTES,
  INITIAL_NOTIFICATIONS,
  MEDIA_TRACKS,
  THEME_PALETTES,
} from '../data/osData';
import {
  AppId,
  CapturedPhoto,
  ChatMessage,
  ContactItem,
  ControlToggles,
  HardwareOverlay,
  IconShape,
  NoteTask,
  OSLayerScreen,
  OSNotification,
  PermissionRequest,
  RecentTaskItem,
  ThemeConfig,
  ThemePaletteId,
  VolumeState,
} from '../types/os';

interface OSContextValue {
  // Motion & Shared-Origin Morphing
  launchOrigin: string;
  appExiting: boolean;
  shadeDragProgress: number | null;

  // Navigation & Layers
  screen: OSLayerScreen;
  activeApp: AppId | null;
  appDrawerOpen: boolean;
  productivityFolderOpen: boolean;
  shadeOpen: boolean;
  shadeTab: 'notifications' | 'control';
  recentsOpen: boolean;
  splitScreenOpen: boolean;
  floatingCalcOpen: boolean;
  pipMediaOpen: boolean;
  hardwareOverlay: HardwareOverlay;
  screenshotPreview: { visible: boolean; label: string; time: string } | null;
  markupModalOpen: boolean;

  // Modals & Virtual Keyboard
  permissionDialog: PermissionRequest | null;
  shareSheetOpen: boolean;
  shareTargetTitle: string;
  keyboardOpen: boolean;
  keyboardValue: string;
  keyboardTarget: 'messages' | 'notes' | null;

  // Screen Record
  screenRecordActive: boolean;
  screenRecordPaused: boolean;
  screenRecordSeconds: number;

  // Device State
  brightness: number;
  batteryLevel: number;
  volume: VolumeState;
  toggles: ControlToggles;
  theme: ThemeConfig;
  toast: string | null;

  // Media Player
  mediaIndex: number;
  mediaPlaying: boolean;
  mediaShuffle: boolean;
  mediaRepeat: boolean;

  // Apps Data
  notifications: OSNotification[];
  recentTasks: RecentTaskItem[];
  contacts: ContactItem[];
  notes: NoteTask[];
  messages: ChatMessage[];
  capturedPhotos: CapturedPhoto[];

  // Actions
  goToScreen: (screen: OSLayerScreen) => void;
  openApp: (appId: AppId, originEl?: HTMLElement | null) => void;
  closeActiveApp: () => void;
  setShadeDragProgress: (progress: number | null) => void;
  setAppDrawerOpen: (open: boolean) => void;
  setProductivityFolderOpen: (open: boolean) => void;
  openShade: (tab?: 'notifications' | 'control') => void;
  closeShade: () => void;
  setShadeTab: (tab: 'notifications' | 'control') => void;
  setRecentsOpen: (open: boolean) => void;
  setSplitScreenOpen: (open: boolean) => void;
  setFloatingCalcOpen: (open: boolean) => void;
  setPipMediaOpen: (open: boolean) => void;
  setHardwareOverlay: (overlay: HardwareOverlay) => void;
  triggerVolumeStep: (delta: number) => void;
  triggerScreenshot: () => void;
  dismissScreenshot: () => void;
  setMarkupModalOpen: (open: boolean) => void;
  toggleScreenRecord: () => void;
  toggleScreenRecordPause: () => void;
  stopScreenRecord: () => void;
  setBrightness: (val: number) => void;
  setVolumeChannel: (channel: keyof Pick<VolumeState, 'media' | 'ring' | 'notification' | 'alarm'>, val: number) => void;
  toggleMute: () => void;
  toggleLiveCaption: () => void;
  toggleControl: (key: keyof ControlToggles) => void;
  setThemePalette: (palette: ThemePaletteId) => void;
  setThemeIconShape: (shape: IconShape) => void;
  setThemeMode: (mode: 'light' | 'dark') => void;
  showToast: (msg: string) => void;
  toggleMediaPlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  markNotifRead: (id: string) => void;
  replyToNotif: (id: string, text: string) => void;
  clearNotifications: () => void;
  togglePinTask: (appId: AppId) => void;
  closeRecentTask: (appId: AppId) => void;
  closeAllRecentTasks: () => void;
  openPermissionDialog: (req?: PermissionRequest) => void;
  resolvePermissionDialog: (granted: boolean) => void;
  openShareSheet: (title?: string) => void;
  closeShareSheet: () => void;
  openKeyboard: (target: 'messages' | 'notes', initialText?: string) => void;
  closeKeyboard: () => void;
  setKeyboardValue: (val: string) => void;
  submitKeyboard: () => void;
  addContact: (name: string, phone: string) => void;
  toggleNoteTask: (id: string) => void;
  addNoteTask: (text: string) => void;
  deleteNoteTask: (id: string) => void;
  sendMessage: (text: string) => void;
  addCapturedPhoto: (photo: CapturedPhoto) => void;
  jumpToLayer: (layer: number) => void;
  triggerPowerAction: (action: 'shutdown' | 'restart' | 'emergency' | 'lock') => void;
}

const OSContext = createContext<OSContextValue | null>(null);

export const OSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [screen, setScreen] = useState<OSLayerScreen>('aod');
  const [activeApp, setActiveApp] = useState<AppId | null>(null);
  const [launchOrigin, setLaunchOrigin] = useState<string>('50% 50%');
  const [appExiting, setAppExiting] = useState(false);
  const [shadeDragProgress, setShadeDragProgress] = useState<number | null>(null);
  const [appDrawerOpen, setAppDrawerOpen] = useState(false);
  const [productivityFolderOpen, setProductivityFolderOpen] = useState(false);
  const [shadeOpen, setShadeOpen] = useState(false);
  const [shadeTab, setShadeTab] = useState<'notifications' | 'control'>('control');
  const [recentsOpen, setRecentsOpen] = useState(false);
  const [splitScreenOpen, setSplitScreenOpen] = useState(false);
  const [floatingCalcOpen, setFloatingCalcOpen] = useState(false);
  const [pipMediaOpen, setPipMediaOpen] = useState(false);
  const [hardwareOverlay, setHardwareOverlay] = useState<HardwareOverlay>('none');
  const [screenshotPreview, setScreenshotPreview] = useState<{
    visible: boolean;
    label: string;
    time: string;
  } | null>(null);
  const [markupModalOpen, setMarkupModalOpen] = useState(false);

  const [permissionDialog, setPermissionDialog] = useState<PermissionRequest | null>(null);
  const [shareSheetOpen, setShareSheetOpen] = useState(false);
  const [shareTargetTitle, setShareTargetTitle] = useState('LEIDA OS • Fluid UI');
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [keyboardValue, setKeyboardValue] = useState('');
  const [keyboardTarget, setKeyboardTarget] = useState<'messages' | 'notes' | null>(null);

  const [screenRecordActive, setScreenRecordActive] = useState(false);
  const [screenRecordPaused, setScreenRecordPaused] = useState(false);
  const [screenRecordSeconds, setScreenRecordSeconds] = useState(42);

  const [brightness, setBrightness] = useState(96);
  const [batteryLevel] = useState(92);

  const [volume, setVolume] = useState<VolumeState>({
    media: 70,
    ring: 80,
    notification: 55,
    alarm: 40,
    muted: false,
    liveCaption: false,
  });

  const [toggles, setToggles] = useState<ControlToggles>({
    wifi: true,
    bluetooth: true,
    cellular: true,
    focusMode: false,
    flashlight: false,
    location: true,
    airplane: false,
    deviceControl: true,
    eyeComfort: false,
    autoRotate: true,
    powerSaver: false,
    screenRecord: false,
    hotspot: false,
  });

  const [theme, setTheme] = useState<ThemeConfig>({
    palette: 'cyan',
    accentPrimary: THEME_PALETTES.cyan.primary,
    accentSecondary: THEME_PALETTES.cyan.secondary,
    iconShape: 'frameless',
    mode: 'light',
  });

  const [toast, setToast] = useState<string | null>(null);

  const [mediaIndex, setMediaIndex] = useState(0);
  const [mediaPlaying, setMediaPlaying] = useState(true);
  const [mediaShuffle, setMediaShuffle] = useState(false);
  const [mediaRepeat, setMediaRepeat] = useState(false);

  const [notifications, setNotifications] = useState<OSNotification[]>(INITIAL_NOTIFICATIONS);
  const [recentTasks, setRecentTasks] = useState<RecentTaskItem[]>([
    { appId: 'workspace', pinned: false, ramLabel: '480 MB' },
    { appId: 'arrow-browser', pinned: false, ramLabel: '510 MB' },
    { appId: 'leida-hub', pinned: true, ramLabel: '1.2 GB • Aktif' },
    { appId: 'optic-cam', pinned: false, ramLabel: '640 MB' },
  ]);

  const [contacts, setContacts] = useState<ContactItem[]>(INITIAL_CONTACTS);
  const [notes, setNotes] = useState<NoteTask[]>(INITIAL_NOTES);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [capturedPhotos, setCapturedPhotos] = useState<CapturedPhoto[]>([
    {
      id: 'photo-seed-1',
      title: 'Paviliun Kaca Modern',
      mode: 'FOTO',
      zoom: '1x',
      time: '10:12',
      source: 'sim',
    },
  ]);

  // Sync CSS variables when theme palette changes
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent-cyan', theme.accentPrimary);
    root.style.setProperty('--accent-cyan-light', theme.accentSecondary);
  }, [theme]);

  // Screen recording timer
  useEffect(() => {
    if (!screenRecordActive || screenRecordPaused) return;
    const timer = window.setInterval(() => {
      setScreenRecordSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [screenRecordActive, screenRecordPaused]);

  const showToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(id);
  }, [toast]);

  const goToScreen = (next: OSLayerScreen) => {
    setShadeOpen(false);
    setRecentsOpen(false);
    setHardwareOverlay('none');
    if (next !== 'app') {
      setActiveApp(null);
      setKeyboardOpen(false);
    }
    if (next !== 'home') {
      setAppDrawerOpen(false);
      setProductivityFolderOpen(false);
      setSplitScreenOpen(false);
    }
    setScreen(next);
  };

  const computeOrigin = (el?: HTMLElement | null) => {
    if (!el) return '50% 50%';
    const frame = el.closest('[data-leida-screen]') as HTMLElement | null;
    if (!frame) return '50% 50%';
    const fr = frame.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const xPct = Math.max(8, Math.min(92, ((r.left + r.width / 2 - fr.left) / fr.width) * 100));
    const yPct = Math.max(8, Math.min(92, ((r.top + r.height / 2 - fr.top) / fr.height) * 100));
    return `${xPct.toFixed(1)}% ${yPct.toFixed(1)}%`;
  };

  const openApp = (appId: AppId, originEl?: HTMLElement | null) => {
    setLaunchOrigin(computeOrigin(originEl));
    setAppExiting(false);
    setShadeOpen(false);
    setShadeDragProgress(null);
    setAppDrawerOpen(false);
    setProductivityFolderOpen(false);
    setRecentsOpen(false);
    setSplitScreenOpen(false);
    setHardwareOverlay('none');
    setActiveApp(appId);
    setScreen('app');
    setRecentTasks((prev) => {
      const existing = prev.find((t) => t.appId === appId);
      const others = prev.filter((t) => t.appId !== appId);
      if (existing) return [...others, existing];
      return [...others, { appId, pinned: false, ramLabel: '320 MB • Aktif' }];
    });
  };

  const closeActiveApp = () => {
    if (screen !== 'app' || appExiting) return;
    setAppExiting(true);
    setSplitScreenOpen(false);
    setKeyboardOpen(false);
    window.setTimeout(() => {
      setActiveApp(null);
      setAppExiting(false);
      setScreen('home');
    }, 220);
  };

  const openShade = (tab: 'notifications' | 'control' = 'control') => {
    setShadeTab(tab);
    setShadeOpen(true);
  };

  const closeShade = () => setShadeOpen(false);

  const triggerVolumeStep = (delta: number) => {
    setHardwareOverlay('volume');
    setVolume((prev) => {
      const nextMedia = Math.max(0, Math.min(100, prev.media + delta));
      return { ...prev, media: nextMedia, muted: nextMedia === 0 };
    });
  };

  const triggerScreenshot = () => {
    const labelMap: Record<OSLayerScreen, string> = {
      aod: 'AOD',
      lock: 'Layar Kunci',
      pin: 'Keamanan PIN',
      home: 'Layar Utama',
      app: activeApp || 'Aplikasi',
    };
    setScreenshotPreview({
      visible: true,
      label: labelMap[screen],
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    });
    showToast('Tangkapan layar disimpan ke Vault');
  };

  const dismissScreenshot = () => setScreenshotPreview(null);

  const toggleScreenRecord = () => {
    if (!screenRecordActive) {
      setScreenRecordActive(true);
      setScreenRecordPaused(false);
      setScreenRecordSeconds(42);
      setToggles((t) => ({ ...t, screenRecord: true }));
      showToast('Perekaman layar dimulai');
    } else {
      stopScreenRecord();
    }
  };

  const toggleScreenRecordPause = () => {
    setScreenRecordPaused((p) => !p);
  };

  const stopScreenRecord = () => {
    setScreenRecordActive(false);
    setScreenRecordPaused(false);
    setToggles((t) => ({ ...t, screenRecord: false }));
    showToast('Rekaman layar disimpan ke Vault');
  };

  const setVolumeChannel = (
    channel: keyof Pick<VolumeState, 'media' | 'ring' | 'notification' | 'alarm'>,
    val: number
  ) => {
    setVolume((prev) => ({
      ...prev,
      [channel]: val,
      muted: channel === 'media' && val > 0 ? false : prev.muted,
    }));
  };

  const toggleMute = () => {
    setVolume((prev) => ({ ...prev, muted: !prev.muted }));
  };

  const toggleLiveCaption = () => {
    setVolume((prev) => {
      const next = !prev.liveCaption;
      showToast(next ? 'Live Caption diaktifkan (simulasi)' : 'Live Caption dimatikan');
      return { ...prev, liveCaption: next };
    });
  };

  const toggleControl = (key: keyof ControlToggles) => {
    if (key === 'screenRecord') {
      toggleScreenRecord();
      return;
    }
    setToggles((prev) => {
      const nextVal = !prev[key];
      if (key === 'airplane' && nextVal) {
        return { ...prev, airplane: true, wifi: false, cellular: false, bluetooth: false };
      }
      if (key === 'airplane' && !nextVal) {
        return { ...prev, airplane: false, wifi: true, cellular: true };
      }
      return { ...prev, [key]: nextVal };
    });
  };

  const setThemePalette = (palette: ThemePaletteId) => {
    const p = THEME_PALETTES[palette];
    setTheme((prev) => ({
      ...prev,
      palette,
      accentPrimary: p.primary,
      accentSecondary: p.secondary,
    }));
    showToast(`Tema diubah ke ${p.name} (${p.hex})`);
  };

  const setThemeIconShape = (iconShape: IconShape) => {
    setTheme((prev) => ({ ...prev, iconShape }));
  };

  const setThemeMode = (mode: 'light' | 'dark') => {
    setTheme((prev) => ({ ...prev, mode }));
  };

  const toggleMediaPlay = () => setMediaPlaying((p) => !p);
  const nextTrack = () =>
    setMediaIndex((i) =>
      mediaShuffle ? Math.floor(Math.random() * MEDIA_TRACKS.length) : (i + 1) % MEDIA_TRACKS.length
    );
  const prevTrack = () =>
    setMediaIndex((i) => (i - 1 + MEDIA_TRACKS.length) % MEDIA_TRACKS.length);
  const toggleShuffle = () => setMediaShuffle((s) => !s);
  const toggleRepeat = () => setMediaRepeat((r) => !r);

  const markNotifRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  };

  const replyToNotif = (id: string, text: string) => {
    if (!text.trim()) return;
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id
          ? { ...n, unread: false, replies: [...(n.replies || []), text.trim()] }
          : n
      )
    );
    sendMessage(text.trim());
    showToast('Balasan terkirim');
  };

  const clearNotifications = () => {
    setNotifications([]);
    showToast('Semua notifikasi dibersihkan');
  };

  const togglePinTask = (appId: AppId) => {
    setRecentTasks((prev) =>
      prev.map((t) => (t.appId === appId ? { ...t, pinned: !t.pinned } : t))
    );
  };

  const closeRecentTask = (appId: AppId) => {
    setRecentTasks((prev) => prev.filter((t) => t.appId !== appId));
    if (activeApp === appId) closeActiveApp();
  };

  const closeAllRecentTasks = () => {
    setRecentTasks((prev) => prev.filter((t) => t.pinned));
    showToast('Aplikasi non-terkunci ditutup');
  };

  const openPermissionDialog = (req?: PermissionRequest) => {
    setPermissionDialog(
      req || {
        id: 'perm-cam-loc',
        appName: 'Optic Cam',
        title: 'Izin Akses Lokasi & Kamera',
        description:
          "Aplikasi 'Optic Cam' memerlukan akses lokasi dan kamera untuk menyematkan geotag pada foto Anda.",
      }
    );
  };

  const resolvePermissionDialog = (granted: boolean) => {
    showToast(
      granted
        ? `Izin diberikan untuk ${permissionDialog?.appName || 'Aplikasi'}`
        : `Izin ditolak untuk ${permissionDialog?.appName || 'Aplikasi'}`
    );
    setPermissionDialog(null);
  };

  const openShareSheet = (title = 'LEIDA OS • Fluid UI') => {
    setShareTargetTitle(title);
    setShareSheetOpen(true);
  };

  const closeShareSheet = () => setShareSheetOpen(false);

  const openKeyboard = (target: 'messages' | 'notes', initialText = '') => {
    setKeyboardTarget(target);
    setKeyboardValue(initialText);
    setKeyboardOpen(true);
  };

  const closeKeyboard = () => {
    setKeyboardOpen(false);
    setKeyboardTarget(null);
  };

  const sendMessage = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const now = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [
      ...prev,
      { id: `msg-${Date.now()}`, sender: 'Saya', text: clean, time: now },
    ]);
  };

  const addNoteTask = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setNotes((prev) => [...prev, { id: `note-${Date.now()}`, text: clean, done: false }]);
  };

  const toggleNoteTask = (id: string) => {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, done: !n.done } : n)));
  };

  const deleteNoteTask = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const submitKeyboard = () => {
    const clean = keyboardValue.trim();
    if (!clean) return;
    if (keyboardTarget === 'messages') {
      sendMessage(clean);
    } else if (keyboardTarget === 'notes') {
      addNoteTask(clean);
      showToast('Tugas ditambahkan ke Catatan');
    }
    setKeyboardValue('');
  };

  const addContact = (name: string, phone: string) => {
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    if (!cleanName || !cleanPhone) return;
    const initials = cleanName
      .split(' ')
      .map((s) => s[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    setContacts((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        name: cleanName,
        phone: cleanPhone,
        role: 'Kontak Baru',
        avatarBg: `linear-gradient(135deg, ${theme.accentPrimary}, ${theme.accentSecondary})`,
        initials,
      },
    ]);
    showToast(`Kontak ${cleanName} disimpan`);
  };

  const addCapturedPhoto = (photo: CapturedPhoto) => {
    setCapturedPhotos((prev) => [photo, ...prev]);
  };

  const triggerPowerAction = (action: 'shutdown' | 'restart' | 'emergency' | 'lock') => {
    if (action === 'lock') {
      setHardwareOverlay('none');
      goToScreen('aod');
      return;
    }
    if (action === 'emergency') {
      setHardwareOverlay('emergency');
      return;
    }
    if (action === 'shutdown') {
      setHardwareOverlay('shutting-down');
      window.setTimeout(() => {
        setHardwareOverlay('none');
        goToScreen('aod');
        showToast('Perangkat dihidupkan kembali (simulasi)');
      }, 1800);
      return;
    }
    if (action === 'restart') {
      setHardwareOverlay('restarting');
      window.setTimeout(() => {
        setHardwareOverlay('none');
        goToScreen('lock');
        showToast('LEIDA OS berhasil dimulai ulang');
      }, 2000);
    }
  };

  // Quick Jump to the 8 OS Blueprint Layers
  const jumpToLayer = (layer: number) => {
    setShadeOpen(false);
    setRecentsOpen(false);
    setAppDrawerOpen(false);
    setProductivityFolderOpen(false);
    setSplitScreenOpen(false);
    setFloatingCalcOpen(false);
    setPipMediaOpen(false);
    setHardwareOverlay('none');
    setPermissionDialog(null);
    setShareSheetOpen(false);
    setKeyboardOpen(false);

    switch (layer) {
      case 1:
        setScreen('lock');
        setActiveApp(null);
        break;
      case 2:
        setScreen('home');
        setActiveApp(null);
        break;
      case 3:
        setScreen('home');
        setActiveApp(null);
        setShadeTab('control');
        setShadeOpen(true);
        break;
      case 4:
        setScreen('home');
        setActiveApp(null);
        setRecentsOpen(true);
        break;
      case 5:
        setScreen('home');
        setActiveApp(null);
        setHardwareOverlay('volume');
        break;
      case 6:
        setScreen('home');
        setActiveApp(null);
        openPermissionDialog();
        break;
      case 7:
        openApp('settings');
        break;
      case 8:
        openApp('calculator');
        break;
      default:
        setScreen('home');
    }
  };

  return (
    <OSContext.Provider
      value={{
        launchOrigin,
        appExiting,
        shadeDragProgress,
        screen,
        activeApp,
        appDrawerOpen,
        productivityFolderOpen,
        shadeOpen,
        shadeTab,
        recentsOpen,
        splitScreenOpen,
        floatingCalcOpen,
        pipMediaOpen,
        hardwareOverlay,
        screenshotPreview,
        markupModalOpen,
        permissionDialog,
        shareSheetOpen,
        shareTargetTitle,
        keyboardOpen,
        keyboardValue,
        keyboardTarget,
        screenRecordActive,
        screenRecordPaused,
        screenRecordSeconds,
        brightness,
        batteryLevel,
        volume,
        toggles,
        theme,
        toast,
        mediaIndex,
        mediaPlaying,
        mediaShuffle,
        mediaRepeat,
        notifications,
        recentTasks,
        contacts,
        notes,
        messages,
        capturedPhotos,
        goToScreen,
        openApp,
        closeActiveApp,
        setShadeDragProgress,
        setAppDrawerOpen,
        setProductivityFolderOpen,
        openShade,
        closeShade,
        setShadeTab,
        setRecentsOpen,
        setSplitScreenOpen,
        setFloatingCalcOpen,
        setPipMediaOpen,
        setHardwareOverlay,
        triggerVolumeStep,
        triggerScreenshot,
        dismissScreenshot,
        setMarkupModalOpen,
        toggleScreenRecord,
        toggleScreenRecordPause,
        stopScreenRecord,
        setBrightness,
        setVolumeChannel,
        toggleMute,
        toggleLiveCaption,
        toggleControl,
        setThemePalette,
        setThemeIconShape,
        setThemeMode,
        showToast,
        toggleMediaPlay,
        nextTrack,
        prevTrack,
        toggleShuffle,
        toggleRepeat,
        markNotifRead,
        replyToNotif,
        clearNotifications,
        togglePinTask,
        closeRecentTask,
        closeAllRecentTasks,
        openPermissionDialog,
        resolvePermissionDialog,
        openShareSheet,
        closeShareSheet,
        openKeyboard,
        closeKeyboard,
        setKeyboardValue,
        submitKeyboard,
        addContact,
        toggleNoteTask,
        addNoteTask,
        deleteNoteTask,
        sendMessage,
        addCapturedPhoto,
        jumpToLayer,
        triggerPowerAction,
      }}
    >
      {children}
    </OSContext.Provider>
  );
};

export const useOS = () => {
  const ctx = useContext(OSContext);
  if (!ctx) throw new Error('useOS must be used inside OSProvider');
  return ctx;
};
