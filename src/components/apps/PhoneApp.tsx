import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  Delete,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Plus,
  Search,
  UserPlus,
  Video,
  Volume2,
  X,
} from 'lucide-react';
import { useOS } from '../../context/OSContext';
import { LeidaMonogram } from '../common/LeidaIcons';
import { StatusBar } from '../shell/SmartphoneShell';

export const PhoneApp: React.FC = () => {
  const { contacts, addContact, closeActiveApp, theme, showToast } = useOS();
  const [dial, setDial] = useState('081234567890');
  const [search, setSearch] = useState('');
  const [activeCall, setActiveCall] = useState<{
    name: string;
    number: string;
    video?: boolean;
  } | null>(null);
  const [callSec, setCallSec] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');

  useEffect(() => {
    if (!activeCall) {
      setCallSec(0);
      return;
    }
    const id = window.setInterval(() => setCallSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [activeCall]);

  const filteredContacts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.phone.replace(/\s/g, '').includes(q.replace(/\s/g, ''))
    );
  }, [contacts, search]);

  const formattedDial = useMemo(() => {
    const clean = dial.replace(/\s/g, '');
    if (clean.length <= 4) return clean;
    return clean.replace(/(\d{4})(?=\d)/g, '$1 ');
  }, [dial]);

  const dialKeys = [
    { d: '1', sub: '' },
    { d: '2', sub: 'ABC' },
    { d: '3', sub: 'DEF' },
    { d: '4', sub: 'GHI' },
    { d: '5', sub: 'JKL' },
    { d: '6', sub: 'MNO' },
    { d: '7', sub: 'PQRS' },
    { d: '8', sub: 'TUV' },
    { d: '9', sub: 'WXYZ' },
    { d: '*', sub: '' },
    { d: '0', sub: '+' },
    { d: '#', sub: '' },
  ];

  const startCall = (number: string, video = false) => {
    const clean = number.replace(/\s/g, '');
    if (!clean) {
      showToast('Masukkan nomor tujuan terlebih dahulu');
      return;
    }
    const match = contacts.find((c) => c.phone.replace(/\s/g, '') === clean);
    setActiveCall({
      name: match ? match.name : formattedDial || clean,
      number: clean,
      video,
    });
  };

  if (activeCall) {
    const mm = String(Math.floor(callSec / 60)).padStart(2, '0');
    const ss = String(callSec % 60).padStart(2, '0');
    return (
      <div className="flex-1 flex flex-col justify-between pb-10 px-6 bg-white/65 backdrop-blur-2xl">
        <StatusBar time="10:18" />
        <div className="flex flex-col items-center mt-8">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-xl"
            style={{
              background: `linear-gradient(135deg, ${theme.accentPrimary}, ${theme.accentSecondary})`,
            }}
          >
            {activeCall.name.slice(0, 2).toUpperCase()}
          </div>
          <h2 className="mt-4 text-xl font-bold text-slate-900">{activeCall.name}</h2>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">{activeCall.number}</p>
          <div
            className="mt-3 px-3.5 py-1 rounded-full text-xs font-bold tabular-nums"
            style={{ background: `${theme.accentPrimary}18`, color: theme.accentPrimary }}
          >
            {activeCall.video ? 'Panggilan Video (Simulasi)' : 'Terhubung'} • {mm}:{ss}
          </div>
        </div>

        <div className="flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className={`w-14 h-14 rounded-full flex items-center justify-center cursor-pointer active:scale-95 ${
              muted ? 'bg-slate-900 text-white' : 'leida-glass text-slate-700'
            }`}
            title="Bisukan"
          >
            {muted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveCall(null);
              showToast('Panggilan berakhir');
            }}
            className="w-16 h-16 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-lg cursor-pointer active:scale-95"
            title="Akhiri Panggilan"
          >
            <PhoneOff className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={() => setSpeaker((s) => !s)}
            className={`w-14 h-14 rounded-full flex items-center justify-center cursor-pointer active:scale-95 ${
              speaker ? 'text-white' : 'leida-glass text-slate-700'
            }`}
            style={speaker ? { background: theme.accentPrimary } : undefined}
            title="Speaker"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex-1 flex flex-col overflow-hidden">
      <StatusBar time="10:18" />

      {/* Header */}
      <div className="px-4 pt-1 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={closeActiveApp}
            className="w-7 h-7 rounded-full leida-glass flex items-center justify-center text-slate-700 cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center">
            <LeidaMonogram size={12} />
          </div>
          <span className="text-sm font-bold">LEIDA OS • Telepon</span>
        </div>
        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="w-7 h-7 rounded-full leida-glass flex items-center justify-center text-slate-700 cursor-pointer active:scale-95"
          title="Tambah Kontak"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Contact Avatars */}
      <div className="px-4 pb-2 flex items-center gap-3 overflow-x-auto no-scrollbar">
        {filteredContacts.map((c) => {
          const isSelected = dial === c.phone.replace(/\s/g, '');
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setDial(c.phone.replace(/\s/g, ''));
                showToast(`Nomor ${c.name} dipilih`);
              }}
              className="flex flex-col items-center gap-1 shrink-0 cursor-pointer active:scale-95"
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm transition-all"
                style={{
                  background: c.avatarBg,
                  border: isSelected
                    ? `2.5px solid ${theme.accentPrimary}`
                    : '2px solid #FFFFFF',
                }}
              >
                {c.initials}
              </div>
              <span className="text-[10.5px] font-semibold text-os-primary">{c.name}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="flex flex-col items-center gap-1 shrink-0 cursor-pointer leida-press"
        >
          <div className="w-11 h-11 rounded-full leida-glass flex items-center justify-center text-os-secondary">
            <Plus className="w-4 h-4" />
          </div>
          <span className="text-[10.5px] font-semibold text-os-secondary">Baru</span>
        </button>
      </div>

      {/* Search Contacts */}
      <div className="px-4 pb-2">
        <div className="leida-glass rounded-full px-3 py-1.5 flex items-center gap-2">
          <Search className="w-3.5 h-3.5 text-os-secondary" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kontak atau nomor..."
            className="w-full bg-transparent text-xs text-os-primary focus:outline-none placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Large Number Display */}
      <div className="px-5 py-2 flex items-center justify-center gap-2">
        <div className="text-[26px] font-bold tracking-tight tabular-nums text-os-primary truncate min-h-[34px]">
          {formattedDial || ' '}
        </div>
        {dial.length > 0 && (
          <button
            type="button"
            onClick={() => setDial((d) => d.slice(0, -1))}
            className="p-1.5 text-os-secondary hover:text-os-primary cursor-pointer leida-press"
            title="Hapus digit"
          >
            <Delete className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Glass Dialer Keypad */}
      <div className="flex-1 px-7 flex flex-col justify-center">
        <div className="grid grid-cols-3 gap-x-5 gap-y-2.5">
          {dialKeys.map((k) => (
            <button
              key={k.d}
              type="button"
              onClick={() => setDial((prev) => (prev.length < 16 ? prev + k.d : prev))}
              className="h-14 rounded-full leida-glass flex flex-col items-center justify-center hover:bg-white/95 cursor-pointer leida-press"
            >
              <span className="text-xl font-semibold tabular-nums leading-none text-os-primary">
                {k.d}
              </span>
              {k.sub && (
                <span className="text-[8.5px] font-bold tracking-wider text-os-secondary mt-0.5">
                  {k.sub}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Bottom Call Actions */}
        <div className="mt-4 flex items-center justify-around">
          <button
            type="button"
            onClick={() => {
              setNewPhone(formattedDial);
              setAddModalOpen(true);
            }}
            className="w-11 h-11 rounded-full leida-glass flex items-center justify-center text-slate-600 cursor-pointer active:scale-95"
            title="Simpan Nomor"
          >
            <UserPlus className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => startCall(dial, false)}
            className="w-14 h-14 rounded-full text-white shadow-lg flex items-center justify-center cursor-pointer active:scale-95"
            style={{
              background: `linear-gradient(135deg, ${theme.accentPrimary}, ${theme.accentSecondary})`,
            }}
            title="Panggil"
          >
            <Phone className="w-6 h-6 fill-current" />
          </button>

          <button
            type="button"
            onClick={() => startCall(dial, true)}
            className="w-11 h-11 rounded-full leida-glass flex items-center justify-center text-slate-600 cursor-pointer active:scale-95"
            title="Panggilan Video"
          >
            <Video className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Add Contact Modal */}
      {addModalOpen && (
        <div className="absolute inset-0 z-30 bg-slate-900/20 backdrop-blur-sm flex items-center justify-center px-5">
          <div className="w-full leida-glass-strong rounded-[26px] p-4 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">Tambah Kontak Baru</span>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="w-6 h-6 rounded-full bg-slate-200/70 flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Nama Kontak"
              className="w-full rounded-xl bg-white/90 px-3 py-2 text-xs border border-slate-200 focus:outline-none"
            />
            <input
              type="text"
              value={newPhone}
              onChange={(e) => setNewPhone(e.target.value)}
              placeholder="Nomor Telepon"
              className="w-full rounded-xl bg-white/90 px-3 py-2 text-xs border border-slate-200 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                addContact(newName, newPhone);
                setNewName('');
                setNewPhone('');
                setAddModalOpen(false);
              }}
              className="w-full py-2 rounded-xl text-white text-xs font-bold cursor-pointer active:scale-95"
              style={{ background: theme.accentPrimary }}
            >
              Simpan Kontak
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
