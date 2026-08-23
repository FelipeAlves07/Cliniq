'use client';

import { useState } from 'react';
import { ArrowRight, Stethoscope, Building2, Users, BarChart3 } from 'lucide-react';
import TopNav from '@/components/TopNav';
import CommandPalette from '@/components/CommandPalette';
import { professionals } from '@/data/mock';
import Link from 'next/link';

export default function GestaoPage() {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ivory">
      <TopNav onCommandPaletteOpen={() => setCommandOpen(true)} />

      <div className="px-5 lg:px-8 py-6 max-w-[1400px] mx-auto">
        <div className="mb-8">
          <h1 className="font-serif text-3xl text-charcoal">Gestão</h1>
          <p className="text-text-secondary text-[14px] mt-1">Gerencie profissionais, salas e equipe</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { href: '/gestao/profissionais', label: 'Profissionais', desc: `${professionals.length} profissionais`, icon: Stethoscope, color: 'from-forest to-forest-light' },
            { href: '/gestao/salas', label: 'Salas', desc: '4 salas', icon: Building2, color: 'from-sage to-sage-light' },
            { href: '/gestao/equipe', label: 'Equipe', desc: 'Colaboradores', icon: Users, color: 'from-champagne to-champagne-light' },
            { href: '/gestao/relatorios', label: 'Relatórios', desc: 'Análises', icon: BarChart3, color: 'from-info to-info/80' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="bg-white rounded-[20px] border border-border-light p-5 hover:shadow-lg hover:shadow-black/5 transition-all group"
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform`}>
                  <Icon size={18} className="text-white" />
                </div>
                <h3 className="font-bold text-[15px] text-charcoal mb-0.5">{item.label}</h3>
                <p className="text-[12px] text-text-muted font-medium mb-3">{item.desc}</p>
                <div className="flex items-center gap-1 text-[12px] font-semibold text-forest group-hover:gap-2 transition-all">
                  Gerenciar <ArrowRight size={12} />
                </div>
              </Link>
            );
          })}
        </div>

        <h2 className="text-[11px] font-bold text-text-muted uppercase tracking-wider mb-4">Profissionais ativos</h2>
        <div className="space-y-3">
          {professionals.map((pro) => (
            <Link
              key={pro.id}
              href="/gestao/profissionais"
              className="flex items-center gap-4 bg-white rounded-2xl border border-border-light p-5 hover:shadow-md transition-all group"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-[13px] font-bold flex-shrink-0"
                style={{ backgroundColor: pro.color }}
              >
                {pro.name.split(' ').filter(n => !n.match(/^(Dra\.|Dr\.)/)).map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-[14px] text-charcoal">{pro.name}</p>
                <p className="text-[12px] text-text-muted font-medium">{pro.specialty}</p>
              </div>
              <div className="hidden sm:flex items-center gap-6 text-[13px]">
                <div className="text-center">
                  <p className="font-bold text-charcoal">{pro.todayAppointments}</p>
                  <p className="text-[10px] text-text-muted font-semibold">atendimentos</p>
                </div>
                {pro.nextAppointment && (
                  <div className="text-center">
                    <p className="font-bold text-forest">{pro.nextAppointment}</p>
                    <p className="text-[10px] text-text-muted font-semibold">próximo</p>
                  </div>
                )}
              </div>
              <ArrowRight size={16} className="text-text-muted group-hover:text-forest transition-colors" />
            </Link>
          ))}
        </div>
      </div>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}
