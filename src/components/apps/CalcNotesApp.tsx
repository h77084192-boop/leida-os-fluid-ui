import React, { useState } from 'react';
import {
  Check,
  ChevronLeft,
  Delete,
  ListChecks,
  PenLine,
  Plus,
  Settings,
  Tag,
  Trash2,
} from 'lucide-react';
import { useOS } from '../../context/OSContext';
import { LeidaMonogram } from '../common/LeidaIcons';
import { StatusBar } from '../shell/SmartphoneShell';

export const CalcNotesApp: React.FC<{ initialFocus?: 'calc' | 'notes' }> = ({
  initialFocus = 'calc',
}) => {
  const {
    closeActiveApp,
    openApp,
    theme,
    notes,
    toggleNoteTask,
    addNoteTask,
    deleteNoteTask,
    openKeyboard,
    showToast,
  } = useOS();

  const [expr, setExpr] = useState('1250 + 480');
  const [display, setDisplay] = useState('1,730');
  const [justEvaluated, setJustEvaluated] = useState(true);
  const [newTaskInput, setNewTaskInput] = useState('');
  const [showAddTask, setShowAddTask] = useState(initialFocus === 'notes');

  const formatNum = (val: number) => {
    if (!Number.isFinite(val)) return 'Error';
    const rounded = Math.round(val * 1000000) / 1000000;
    return rounded.toLocaleString('en-US', { maximumFractionDigits: 6 });
  };

  const evaluateExpression = (raw: string) => {
    const jsExpr = raw
      .replace(/,/g, '')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-');
    const result = Function(`"use strict"; return (${jsExpr})`)();
    if (typeof result !== 'number' || Number.isNaN(result)) return 'Error';
    return formatNum(result);
  };

  const handleCalcKey = (key: string) => {
    if (key === 'C') {
      setExpr('');
      setDisplay('0');
      setJustEvaluated(false);
      return;
    }

    if (key === '⌫') {
      if (justEvaluated) {
        setExpr('');
        setDisplay('0');
        setJustEvaluated(false);
        return;
      }
      const next = expr.trimEnd().slice(0, -1);
      setExpr(next);
      setDisplay(next || '0');
      return;
    }

    if (key === '(-)') {
      if (expr.startsWith('-')) {
        const next = expr.slice(1);
        setExpr(next);
        setDisplay(next || '0');
      } else {
        const next = '-' + expr;
        setExpr(next);
        setDisplay(next);
      }
      setJustEvaluated(false);
      return;
    }

    if (key === '%') {
      try {
        const val = Number(evaluateExpression(expr || display).replace(/,/g, '')) / 100;
        const formatted = formatNum(val);
        setDisplay(formatted);
        setExpr(String(val));
        setJustEvaluated(true);
      } catch {
        setDisplay('Error');
      }
      return;
    }

    if (key === '=') {
      if (!expr) return;
      try {
        const res = evaluateExpression(expr);
        setDisplay(res);
        setJustEvaluated(true);
      } catch {
        setDisplay('Error');
      }
      return;
    }

    const isOp = ['÷', '×', '−', '+'].includes(key);
    if (justEvaluated) {
      if (isOp) {
        const base = display === 'Error' ? '0' : display.replace(/,/g, '');
        const next = `${base} ${key} `;
        setExpr(next);
        setDisplay(next);
        setJustEvaluated(false);
      } else {
        const initial = key === '.' ? '0.' : key;
        setExpr(initial);
        setDisplay(initial);
        setJustEvaluated(false);
      }
      return;
    }

    // Prevent consecutive operators by replacing the trailing operator
    if (isOp) {
      const trimmed = expr.trimEnd();
      if (!trimmed) return;
      const lastChar = trimmed[trimmed.length - 1];
      if (['÷', '×', '−', '+'].includes(lastChar)) {
        const next = `${trimmed.slice(0, -1).trimEnd()} ${key} `;
        setExpr(next);
        setDisplay(next);
        return;
      }
    }

    // Prevent multiple decimals within the same operand
    if (key === '.') {
      const currentToken = expr.split(/[÷×−+]/).pop() || '';
      if (currentToken.includes('.')) return;
    }

    const next = isOp ? `${expr} ${key} ` : `${expr}${key}`;
    setExpr(next);
    setDisplay(next);
  };

  const buttons = [
    ['C', '(-)', '%', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '−'],
    ['1', '2', '3', '+'],
    ['⌫', '0', '.', '='],
  ];

  const handleAddInlineTask = () => {
    if (!newTaskInput.trim()) return;
    addNoteTask(newTaskInput);
    setNewTaskInput('');
    showToast('Tugas ditambahkan');
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <StatusBar time="10:18" />

      {/* Top Header */}
      <div className="px-4 pt-1 pb-1.5 flex items-center justify-between">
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
          <span className="text-sm font-bold">LEIDA OS</span>
        </div>
        <button
          type="button"
          onClick={() => openApp('settings')}
          className="w-7 h-7 rounded-full leida-glass flex items-center justify-center text-slate-600 cursor-pointer"
        >
          <Settings className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Calculator Section */}
      <div className="px-4">
        <div className="leida-glass leida-squircle px-4 py-2.5 text-right mb-2.5">
          <div className="text-xs font-medium text-os-secondary tabular-nums min-h-[16px] truncate">
            {expr || '0'}
          </div>
          <div className="text-[28px] font-bold tracking-tight tabular-nums text-os-primary truncate leading-tight">
            {justEvaluated && expr ? `= ${display}` : display}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {buttons.flat().map((btn) => {
            const isOp = ['÷', '×', '−', '+'].includes(btn);
            const isEq = btn === '=';
            const isTop = ['C', '(-)', '%'].includes(btn);

            return (
              <button
                key={btn}
                type="button"
                onClick={() => handleCalcKey(btn)}
                className={`h-10 rounded-2xl font-bold text-sm flex items-center justify-center leida-press cursor-pointer tabular-nums ${
                  isEq || isOp
                    ? 'text-white shadow-sm'
                    : isTop
                    ? 'bg-slate-200/75 text-slate-700 hover:bg-slate-200'
                    : 'leida-glass text-os-primary hover:bg-white'
                }`}
                style={
                  isEq
                    ? { background: 'linear-gradient(135deg, #FF5E3A, #FF9500)' }
                    : isOp
                    ? {
                        background: `linear-gradient(135deg, ${theme.accentPrimary}, ${theme.accentSecondary})`,
                      }
                    : undefined
                }
              >
                {btn === '⌫' ? <Delete className="w-4 h-4" /> : btn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Split Divider */}
      <div className="flex justify-center py-2">
        <div className="w-8 h-1 rounded-full bg-slate-300" />
      </div>

      {/* Notes Section: Rencana Produk LEIDA OS */}
      <div className="flex-1 px-4 pb-2 flex flex-col overflow-hidden">
        <div className="flex-1 leida-glass leida-squircle p-3.5 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xs font-bold text-os-primary">
              Rencana Produk LEIDA OS
            </h2>
            <span className="text-[10.5px] font-semibold text-os-secondary">30 Des</span>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar space-y-2 pr-0.5">
            {notes.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 group leida-transition-fluid"
              >
                <button
                  type="button"
                  onClick={() => toggleNoteTask(item.id)}
                  className="flex items-center gap-2 text-left flex-1 min-w-0 cursor-pointer"
                >
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center shrink-0 transition-all duration-200 ${
                      item.done
                        ? 'text-white animate-tactile-bounce'
                        : 'border border-slate-300 bg-white/80'
                    }`}
                    style={item.done ? { background: theme.accentPrimary } : undefined}
                  >
                    {item.done && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <span
                    className={`text-[11.5px] truncate transition-colors ${
                      item.done ? 'text-os-primary font-semibold' : 'text-os-secondary'
                    }`}
                  >
                    {item.text}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => deleteNoteTask(item.id)}
                  className="opacity-40 hover:opacity-100 text-rose-500 cursor-pointer shrink-0"
                  title="Hapus tugas"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}

            {showAddTask && (
              <div className="pt-1 flex items-center gap-1.5">
                <input
                  type="text"
                  value={newTaskInput}
                  onChange={(e) => setNewTaskInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddInlineTask()}
                  placeholder="Tambah tugas baru..."
                  className="flex-1 bg-white/90 rounded-full px-3 py-1 text-[11px] border border-slate-200 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddInlineTask}
                  className="w-6 h-6 rounded-full text-white flex items-center justify-center cursor-pointer"
                  style={{ background: theme.accentPrimary }}
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Notes Bottom Toolbar */}
          <div className="mt-2 pt-2 border-t border-slate-200/60 flex items-center justify-center gap-5 text-slate-600">
            <button
              type="button"
              onClick={() => openKeyboard('notes', '')}
              className="p-1 hover:text-sky-600 cursor-pointer"
              title="Tulis dengan Keyboard Virtual"
            >
              <PenLine className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setShowAddTask((s) => !s)}
              className="p-1 hover:text-sky-600 cursor-pointer"
              title="Tambah Checklist"
            >
              <ListChecks className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => showToast('Label proyek: Prioritas Fluid UI')}
              className="p-1 hover:text-sky-600 cursor-pointer"
              title="Tag Proyek"
            >
              <Tag className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
