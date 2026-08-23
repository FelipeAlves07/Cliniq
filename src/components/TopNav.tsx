'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Calendar,
  Users,
  CreditCard,
  Settings,
  Search,
  Plus,
  Bell,
  ClipboardList,
  Home,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import Logo from './Logo';

const navItems = [
  { label: 'Início', href: '/', icon: Home },
  { label: 'Agenda', href: '/agenda', icon: Calendar },
  { label: 'Pacientes', href: '/pacientes', icon: Users },
  { label: 'Recepção', href: '/recepcao', icon: ClipboardList },
  { label: 'Financeiro', href: '/financeiro', icon: CreditCard },
  { label: 'Gestão', href: '/gestao', icon: Settings },
];

const quickActions = [
  { label: 'Novo agendamento', icon: Calendar },
  { label: 'Novo paciente', icon: Users },
  { label: 'Novo recebimento', icon: CreditCard },
];

interface TopNavProps {
  onCommandPaletteOpen: () => void;
}

export default function TopNav({ onCommandPaletteOpen }: TopNavProps) {
  const pathname = usePathname();
  const [showNewMenu, setShowNewMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = useCallback(
    (href: string) => {
      if (href === '/') return pathname === '/';
      return pathname.startsWith(href);
    },
    [pathname]
  );

  const isGestaoActive = pathname.startsWith('/gestao');

  return (
    <>
      <header className="sticky top-0 z-50 bg-ivory/80 backdrop-blur-xl">
        <div className="flex items-center h-[68px] px-5 lg:px-8">
          <Link href="/" className="flex items-center mr-8 lg:mr-12 group">
            <Logo />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-[13px] font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-forest text-white shadow-sm shadow-forest/20'
                      : 'text-text-secondary hover:text-text hover:bg-surface-hover'
                  }`}
                >
                  <Icon size={15} strokeWidth={active ? 2.2 : 1.8} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex-1" />

          <div className="flex items-center gap-2">
            <button
              onClick={onCommandPaletteOpen}
              className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border bg-white text-text-muted text-[13px] font-medium hover:bg-surface-hover hover:text-text-secondary transition-all"
            >
              <Search size={14} />
              <span>Buscar...</span>
              <kbd className="ml-2 text-[10px] bg-surface-muted border border-border rounded-md px-1.5 py-0.5 font-mono">⌘K</kbd>
            </button>

            <div className="relative">
              <button
                onClick={() => setShowNewMenu(!showNewMenu)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-forest text-white text-[13px] font-semibold hover:bg-forest-dark transition-all shadow-sm shadow-forest/20"
              >
                <Plus size={15} strokeWidth={2.5} />
                <span className="hidden sm:inline">Novo</span>
              </button>

              {showNewMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowNewMenu(false)} />
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl shadow-black/8 border border-border-light z-50 py-2 overflow-hidden animate-fade-in">
                    {quickActions.map((action) => {
                      const Icon = action.icon;
                      return (
                        <button
                          key={action.label}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-text-secondary hover:bg-surface-hover hover:text-text transition-colors"
                          onClick={() => setShowNewMenu(false)}
                        >
                          <Icon size={15} className="text-text-muted" />
                          {action.label}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2.5 rounded-xl text-text-muted hover:bg-surface-hover hover:text-text-secondary transition-all"
              >
                <Bell size={17} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-champagne rounded-full ring-2 ring-ivory" />
              </button>

              {showNotifications && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-xl shadow-black/8 border border-border-light z-50 py-3 overflow-hidden animate-fade-in">
                    <div className="px-5 pb-3 border-b border-border-light">
                      <h3 className="font-semibold text-sm text-text">Notificações</h3>
                    </div>
                    <div className="py-1">
                      {[
                        { msg: '2 pacientes aguardando atendimento', time: 'agora', accent: true },
                        { msg: 'Próximo atendimento em 10 min', time: '5 min', accent: false },
                        { msg: '1 pagamento pendente de R$ 350', time: '1h', accent: false },
                        { msg: 'Sala 03 disponível', time: '2h', accent: false },
                      ].map((n, i) => (
                        <div key={i} className="px-5 py-3 hover:bg-surface-hover transition-colors cursor-pointer">
                          <p className="text-[13px] font-medium text-text leading-snug">{n.msg}</p>
                          <p className="text-[11px] text-text-muted mt-1">{n.time}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="hidden sm:flex items-center gap-3 ml-1 pl-3 border-l border-border">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-forest to-sage flex items-center justify-center text-white text-[11px] font-bold">
                FL
              </div>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl text-text-muted hover:bg-surface-hover transition-all ml-1"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {isGestaoActive && (
          <div className="hidden lg:flex items-center h-11 px-8 border-t border-border-light bg-white/50">
            <div className="flex items-center gap-1">
              <Link href="/gestao" className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all ${
                pathname === '/gestao' ? 'bg-forest/8 text-forest' : 'text-text-muted hover:text-text-secondary hover:bg-surface-hover'
              }`}>
                Visão Geral
              </Link>
              {[
                { label: 'Profissionais', href: '/gestao/profissionais' },
                { label: 'Salas', href: '/gestao/salas' },
                { label: 'Equipe', href: '/gestao/equipe' },
                { label: 'Relatórios', href: '/gestao/relatorios' },
                { label: 'Configurações', href: '/gestao/configuracoes' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all ${
                    pathname === item.href ? 'bg-forest/8 text-forest' : 'text-text-muted hover:text-text-secondary hover:bg-surface-hover'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-charcoal/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed top-[68px] left-0 right-0 bg-white border-b border-border shadow-xl z-50 animate-fade-in">
            <nav className="flex flex-col p-4 gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-semibold transition-all ${
                      active
                        ? 'bg-forest/8 text-forest'
                        : 'text-text-secondary hover:text-text hover:bg-surface-hover'
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.8} />
                    {item.label}
                  </Link>
                );
              })}
              <div className="border-t border-border-light mt-2 pt-2">
                <p className="px-4 text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2">Gestão</p>
                {[
                  { label: 'Profissionais', href: '/gestao/profissionais' },
                  { label: 'Salas', href: '/gestao/salas' },
                  { label: 'Equipe', href: '/gestao/equipe' },
                  { label: 'Relatórios', href: '/gestao/relatorios' },
                  { label: 'Configurações', href: '/gestao/configuracoes' },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                      pathname === item.href ? 'bg-forest/8 text-forest' : 'text-text-muted hover:text-text hover:bg-surface-hover'
                    }`}
                  >
                    <ChevronRight size={14} />
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
