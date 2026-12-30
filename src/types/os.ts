export type OSLayerScreen = 'aod' | 'lock' | 'pin' | 'home' | 'app';

export type AppId =
  | 'leida-hub'
  | 'optic-cam'
  | 'arrow-browser'
  | 'workspace'
  | 'design'
  | 'acoustics'
  | 'vault'
  | 'settings'
  | 'phone'
  | 'messages'
  | 'calculator'
  | 'notes'
  | 'weather'
  | 'calendar'
  | 'music';

export type AppCategory = 'Semua' | 'Produktivitas' | 'Kreatif' | 'Sistem';

export type IconShape = 'frameless' | 'circle' | 'squircle';

export type ThemePaletteId = 'cyan' | 'coral' | 'pearl' | 'lavender';

export interface ThemeConfig {
  palette: ThemePaletteId;
  accentPrimary: string;
  accentSecondary: string;
  iconShape: IconShape;
  mode: 'light' | 'dark';
}

export interface OSAppDefinition {
  id: AppId;
  name: string;
  shortName?: string;
  category: Exclude<AppCategory, 'Semua'>;
  frequent?: boolean;
  inHomeGrid?: boolean;
  inProductivityFolder?: boolean;
  description: string;
  ramUsage: string;
}

export interface OSNotification {
  id: string;
  appId: AppId;
  appName: string;
  sender: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  replies?: string[];
}

export interface MediaTrack {
  id: string;
  title: string;
  artist: string;
  durationSec: number;
  gradient: string;
}

export interface VolumeState {
  media: number;
  ring: number;
  notification: number;
  alarm: number;
  muted: boolean;
  liveCaption: boolean;
}

export interface ControlToggles {
  wifi: boolean;
  bluetooth: boolean;
  cellular: boolean;
  focusMode: boolean;
  flashlight: boolean;
  location: boolean;
  airplane: boolean;
  deviceControl: boolean;
  eyeComfort: boolean;
  autoRotate: boolean;
  powerSaver: boolean;
  screenRecord: boolean;
  hotspot: boolean;
}

export interface ContactItem {
  id: string;
  name: string;
  phone: string;
  role: string;
  avatarBg: string;
  initials: string;
}

export interface NoteTask {
  id: string;
  text: string;
  done: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'Hidayat' | 'Saya';
  text: string;
  time: string;
}

export interface CapturedPhoto {
  id: string;
  title: string;
  mode: string;
  zoom: string;
  time: string;
  source: 'sim' | 'webcam';
  dataUrl?: string;
}

export type HardwareOverlay =
  | 'none'
  | 'volume'
  | 'power'
  | 'shutting-down'
  | 'restarting'
  | 'emergency';

export interface RecentTaskItem {
  appId: AppId;
  pinned: boolean;
  ramLabel: string;
}

export interface PermissionRequest {
  id: string;
  appName: string;
  title: string;
  description: string;
}
