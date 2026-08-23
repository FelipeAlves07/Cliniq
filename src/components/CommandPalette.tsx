'use client';

import { useEffect, useRef, useState } from 'react';
import { Search, Calendar, Users, Home, CreditCard, Settings, Stethoscope, BarChart3, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

const searchItems = [
  { label: 'Mariana Oliveira', category: 'Pacientes', href: '/pacientes/1', icon: Users },
  { label: 'Ricardo Mendes', category: 'Pacientes', href: '/pacientes/2', icon: Users },
  { label: 'Fernanda Souza', category: 'Pacientes', href: '/pacientes/3', icon: Users },
  { label: 'Dra. Helena Costa', category: 'Profissionais', href: '/gestao/profissionais', icon: Stethoscope },
  { label: 'Dr. Lucas Martins', category: 'Profissionais', href: '/gestao/profissionais', icon: Stethoscope },
  { label: 'Dra. Camila Rocha', category: 'Profissionais', href: '/gestao/profissionais', icon: Stethoscope },
  { label: 'Agenda de hoje', category: 'Atalho', href: '/agenda', icon: Calendar },
  { label: 'Novo agendamento', category: 'Ação', href: '/agenda', icon: Calendar },
  { label: 'Recepção', category: 'Atalho', href: '/recepcao', icon: Home },
  { label: 'Financeiro', category: 'Atalho', href: '/financeiro', icon: CreditCard },
  { label: 'Visão Gerencial', category: 'Atalho', href: '/visao-gerencial', icon: BarChart3 },
  { label: 'Profissionais', category: 'Atalho', href: '/gestao/profissionais', icon: Settings },
];

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export default function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const prevOpenRef = useRef(false);

  const filtered = searchItems.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (open && !prevOpenRef.current) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
    prevOpenRef.current = open;
  }, [open]);

  const handleSelect = (href: string) => {
    router.push(href);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      handleSelect(filtered[selectedIndex].href);
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (open) {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[18vh]">
      <div className="fixed inset-0 bg-charcoal/30 backdrop-blur-md" onClick={onClose} />
      <div className="relative w-full max-w-xl bg-white rounded-[20px] shadow-2xl shadow-black/12 border border-border-light overflow-hidden z-10 mx-4">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border-light">
          <Search size={18} className="text-text-muted flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Buscar no CLINIQ..."
            className="flex-1 text-[15px] text-text placeholder:text-text-muted outline-none bg-transparent font-medium"
          />
          <button onClick={onClose} className="text-text-muted hover:text-text transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto py-2 scrollbar-thin">
          {filtered.length === 0 && (
            <div className="px-5 py-10 text-center text-text-muted text-sm">
              Nenhum resultado encontrado
            </div>
          )}
          {filtered.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={`${item.label}-${item.category}`}
                onClick={() => handleSelect(item.href)}
                onMouseEnter={() => setSelectedIndex(index)}
                className={`w-full flex items-center gap-3 px-5 py-3 text-left transition-all ${
                  index === selectedIndex ? 'bg-forest/5' : 'hover:bg-surface-hover'
                }`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                  index === selectedIndex ? 'bg-forest/10 text-forest' : 'bg-surface-muted text-text-muted'
                }`}>
                  <Icon size={15} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-[13px] font-semibold truncate ${index === selectedIndex ? 'text-forest' : 'text-text'}`}>
                    {item.label}
                  </p>
                </div>
                <span className="text-[11px] font-medium text-text-muted bg-surface-muted px-2 py-0.5 rounded-md">
                  {item.category}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 px-5 py-2.5 border-t border-border-light text-[11px] text-text-muted font-medium">
          <span className="flex items-center gap-1.5">
            <kbd className="bg-surface-muted border border-border rounded-md px-1.5 py-0.5 font-mono text-[10px]">↑↓</kbd> navegar
          </span>
          <span className="flex items-center gap-1.5">
            <kbd className="bg-surface-muted border border-border rounded-md px-1.5 py-0.5 font-mono text-[10px]">↵</kbd> selecionar
          </span>
          <span className="flex items-center gap-1.5">
            <kbd className="bg-surface-muted border border-border rounded-md px-1.5 py-0.5 font-mono text-[10px]">esc</kbd> fechar
          </span>
        </div>
      </div>
    </div>
  );
}
