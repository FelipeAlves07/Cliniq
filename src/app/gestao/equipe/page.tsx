'use client';

import { useState } from 'react';
import { ArrowLeft, Mail, Phone, Shield, Plus } from 'lucide-react';
import TopNav from '@/components/TopNav';
import CommandPalette from '@/components/CommandPalette';
import Link from 'next/link';

const teamMembers = [
  { id: '1', name: 'Fernanda Costa', role: 'Recepcionista', email: 'fernanda@cliniq.com', phone: '(31) 99000-1111', status: 'ativo' },
  { id: '2', name: 'Ana Beatriz', role: 'Recepcionista', email: 'ana@cliniq.com', phone: '(31) 99000-2222', status: 'ativo' },
  { id: '3', name: 'Roberto Silva', role: 'Administrador', email: 'roberto@cliniq.com', phone: '(31) 99000-3333', status: 'ativo' },
  { id: '4', name: 'Mariana Souza', role: 'Gerente', email: 'mariana.s@cliniq.com', phone: '(31) 99000-4444', status: 'ativo' },
];

const roleColors: Record<string, string> = {
  Recepcionista: 'bg-sage/10 text-sage-dark',
  Administrador: 'bg-forest/8 text-forest',
  Gerente: 'bg-champagne/15 text-champagne-dark',
};

const roleGradients: Record<string, string> = {
  Recepcionista: 'from-sage to-sage-light',
  Administrador: 'from-forest to-forest-light',
  Gerente: 'from-champagne to-champagne-light',
};

export default function EquipePage() {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ivory">
      <TopNav onCommandPaletteOpen={() => setCommandOpen(true)} />

      <div className="px-5 lg:px-8 py-6 max-w-[1400px] mx-auto">
        <Link href="/gestao" className="inline-flex items-center gap-2 text-[13px] font-medium text-text-muted hover:text-text mb-5 transition-colors">
          <ArrowLeft size={15} />
          Gestão
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="font-serif text-3xl text-charcoal">Equipe</h1>
            <p className="text-text-secondary text-[14px] mt-1">{teamMembers.length} colaboradores</p>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest text-white text-[13px] font-semibold hover:bg-forest-dark transition-all shadow-sm shadow-forest/20 self-start">
            <Plus size={16} strokeWidth={2.5} />
            Novo colaborador
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {teamMembers.map((member) => (
            <div key={member.id} className="bg-white rounded-[20px] border border-border-light p-5 hover:shadow-md transition-all">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${roleGradients[member.role] || 'from-forest to-sage'} flex items-center justify-center text-white text-[13px] font-bold flex-shrink-0`}>
                  {member.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-[15px] text-charcoal">{member.name}</h3>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${roleColors[member.role] || 'bg-surface text-text-muted'}`}>
                      {member.role}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-[12px] text-text-secondary font-medium">
                    <span className="flex items-center gap-1.5">
                      <Mail size={11} className="text-text-muted" />
                      {member.email}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Phone size={11} className="text-text-muted" />
                      {member.phone}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-2 text-[11px] font-bold text-success">
                    <Shield size={11} />
                    <span className="capitalize">{member.status}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}
