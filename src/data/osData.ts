import {
  ChatMessage,
  ContactItem,
  MediaTrack,
  NoteTask,
  OSAppDefinition,
  OSNotification,
  ThemePaletteId,
} from '../types/os';

export const THEME_PALETTES: Record<
  ThemePaletteId,
  {
    name: string;
    hex: string;
    primary: string;
    secondary: string;
    swatchBg: string;
  }
> = {
  cyan: {
    name: 'Cyan',
    hex: '#0088FF',
    primary: '#0088FF',
    secondary: '#00C6FF',
    swatchBg: 'linear-gradient(135deg, #0088FF, #00C6FF)',
  },
  coral: {
    name: 'Coral',
    hex: '#FF5E3A',
    primary: '#FF5E3A',
    secondary: '#FF9500',
    swatchBg: 'linear-gradient(135deg, #FF5E3A, #FF9500)',
  },
  pearl: {
    name: 'Pearl',
    hex: '#F0F4F8',
    primary: '#475569',
    secondary: '#94A3B8',
    swatchBg: 'linear-gradient(135deg, #E2E8F0, #F8FAFC)',
  },
  lavender: {
    name: 'Lavender',
    hex: '#9C88FF',
    primary: '#8B74FF',
    secondary: '#C4B5FD',
    swatchBg: 'linear-gradient(135deg, #8B74FF, #B8A9FF)',
  },
};

export const OS_APPS: OSAppDefinition[] = [
  {
    id: 'leida-hub',
    name: 'LEIDA Hub',
    category: 'Sistem',
    frequent: true,
    inHomeGrid: true,
    inProductivityFolder: true,
    description: 'Pusat kontrol ekosistem & status AI LEIDA OS',
    ramUsage: '1.2 GB • Aktif',
  },
  {
    id: 'optic-cam',
    name: 'Optic Cam',
    category: 'Kreatif',
    frequent: true,
    inHomeGrid: true,
    description: 'Kamera optik presisi dengan HDR & mode Pro',
    ramUsage: '640 MB',
  },
  {
    id: 'arrow-browser',
    name: 'Arrow Browser',
    category: 'Produktivitas',
    frequent: true,
    inHomeGrid: true,
    inProductivityFolder: true,
    description: 'Peramban ringan dengan engine Fluid Render',
    ramUsage: '510 MB',
  },
  {
    id: 'workspace',
    name: 'Workspace',
    category: 'Produktivitas',
    frequent: true,
    inHomeGrid: true,
    inProductivityFolder: true,
    description: 'Editor kode & ruang kerja kolaboratif',
    ramUsage: '480 MB',
  },
  {
    id: 'design',
    name: 'Design',
    category: 'Kreatif',
    inHomeGrid: true,
    inProductivityFolder: true,
    description: 'Studio vektor geometris & palet Fluid UI',
    ramUsage: '390 MB',
  },
  {
    id: 'acoustics',
    name: 'Acoustics',
    category: 'Kreatif',
    inHomeGrid: true,
    description: 'Pemroses gelombang audio & studio suara',
    ramUsage: '260 MB',
  },
  {
    id: 'vault',
    name: 'Files/Vault',
    shortName: 'Vault',
    category: 'Sistem',
    inHomeGrid: true,
    inProductivityFolder: true,
    description: 'Penyimpanan aman, tangkapan layar & berkas',
    ramUsage: '190 MB',
  },
  {
    id: 'settings',
    name: 'Settings/System',
    shortName: 'System',
    category: 'Sistem',
    inHomeGrid: true,
    description: 'Pengaturan perangkat & Mesin Tema LEIDA',
    ramUsage: '210 MB',
  },
  {
    id: 'phone',
    name: 'Telepon',
    category: 'Sistem',
    description: 'Panggilan suara & daftar kontak cepat',
    ramUsage: '160 MB',
  },
  {
    id: 'messages',
    name: 'Pesan',
    category: 'Produktivitas',
    description: 'Pesan instan terenkripsi tim LEIDA',
    ramUsage: '185 MB',
  },
  {
    id: 'calculator',
    name: 'Calculator',
    category: 'Produktivitas',
    inProductivityFolder: true,
    description: 'Kalkulator presisi & catatan rencana produk',
    ramUsage: '120 MB',
  },
  {
    id: 'notes',
    name: 'Catatan',
    category: 'Produktivitas',
    description: 'Catatan & checklist proyek harian',
    ramUsage: '140 MB',
  },
  {
    id: 'weather',
    name: 'Weather',
    category: 'Sistem',
    description: 'Prakiraan cuaca & indeks kualitas udara',
    ramUsage: '110 MB',
  },
  {
    id: 'calendar',
    name: 'Calendar',
    category: 'Produktivitas',
    description: 'Jadwal sinkronisasi & agenda fokus harian',
    ramUsage: '130 MB',
  },
  {
    id: 'music',
    name: 'Music',
    category: 'Kreatif',
    description: 'Pemutar musik lossless LEIDA Audio',
    ramUsage: '230 MB',
  },
];

export const INITIAL_NOTIFICATIONS: OSNotification[] = [
  {
    id: 'notif-1',
    appId: 'leida-hub',
    appName: 'Tim LEIDA',
    sender: 'Hidayat • Tim LEIDA (2)',
    title: 'AI Architecture Review siap...',
    body: 'AI Architecture Review siap ditinjau sebelum sinkronisasi sprint pukul 11:00 WIB.',
    time: 'Baru saja',
    unread: true,
  },
  {
    id: 'notif-2',
    appId: 'messages',
    appName: 'Pesan',
    sender: 'Hidayat',
    title: 'Desain Antarmuka',
    body: 'Ayo selesaikan desain antarmuka LEIDA OS hari ini!',
    time: '5m lalu',
    unread: true,
  },
  {
    id: 'notif-3',
    appId: 'calendar',
    appName: 'Kalender',
    sender: 'Focus & Schedule',
    title: 'AI Architecture Sync',
    body: 'Sesi sinkronisasi 95 menit dimulai dalam 15 menit.',
    time: '12m lalu',
    unread: false,
  },
];

export const MEDIA_TRACKS: MediaTrack[] = [
  {
    id: 'track-1',
    title: 'Future Horizon',
    artist: 'LEIDA Soundscapes',
    durationSec: 214,
    gradient: 'linear-gradient(135deg, #38BDF8 0%, #818CF8 50%, #FB923C 100%)',
  },
  {
    id: 'track-2',
    title: 'Alabaster Dawn',
    artist: 'Fluid Acoustics',
    durationSec: 186,
    gradient: 'linear-gradient(135deg, #00C6FF 0%, #60A5FA 55%, #F472B6 100%)',
  },
  {
    id: 'track-3',
    title: 'Glass Resonance',
    artist: 'Hidayat Studio',
    durationSec: 242,
    gradient: 'linear-gradient(135deg, #A78BFA 0%, #38BDF8 50%, #FDBA74 100%)',
  },
];

export const INITIAL_CONTACTS: ContactItem[] = [
  {
    id: 'c1',
    name: 'Ayah',
    phone: '0811 2233 4455',
    role: 'Keluarga',
    avatarBg: 'linear-gradient(135deg, #60A5FA, #2563EB)',
    initials: 'AY',
  },
  {
    id: 'c2',
    name: 'Ibu',
    phone: '0812 9876 5432',
    role: 'Keluarga',
    avatarBg: 'linear-gradient(135deg, #FB7185, #E11D48)',
    initials: 'IB',
  },
  {
    id: 'c3',
    name: 'Budi',
    phone: '0813 8899 1020',
    role: 'Lead Engineer',
    avatarBg: 'linear-gradient(135deg, #34D399, #059669)',
    initials: 'BD',
  },
  {
    id: 'c4',
    name: 'Sarah',
    phone: '0815 7766 5544',
    role: 'UI Designer',
    avatarBg: 'linear-gradient(135deg, #FBBF24, #EA580C)',
    initials: 'SR',
  },
];

export const INITIAL_NOTES: NoteTask[] = [
  { id: 'n1', text: 'Finalisasi UI/UX Aplikasi Inti', done: true },
  { id: 'n2', text: 'Desain Ikon Geometris Fluid', done: true },
  { id: 'n3', text: 'Prototipe HDY OS & Maker Portfolio', done: false },
  { id: 'n4', text: 'Review Desain Kamera & Optik', done: false },
];

export const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    sender: 'Hidayat',
    text: 'Ayo selesaikan desain antarmuka LEIDA OS...',
    time: '10:16',
  },
];

export const SETTINGS_CATEGORIES = [
  {
    id: 'network',
    title: 'Jaringan & Konektivitas',
    subtitle: 'Wi-Fi, 5G LEIDA, Bluetooth, Hotspot',
    color: '#0088FF',
  },
  {
    id: 'display',
    title: 'Tampilan & Kecerahan',
    subtitle: 'Kecerahan adaptif, Teduh Mata, Refresh 120Hz',
    color: '#FF9500',
  },
  {
    id: 'sound',
    title: 'Suara & Getaran',
    subtitle: 'LEIDA Audio, haptik Fluid, Live Caption',
    color: '#8B5CF6',
  },
  {
    id: 'battery',
    title: 'Baterai & Penghemat',
    subtitle: '92% • Estimasi 18 jam tersisa',
    color: '#10B981',
  },
  {
    id: 'security',
    title: 'Keamanan & Privasi',
    subtitle: 'Face Unlock, Sidik Jari, PIN 6-digit',
    color: '#0EA5E9',
  },
];
