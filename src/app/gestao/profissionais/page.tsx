'use client';

import { useState } from 'react';
import { ArrowLeft, Clock, Phone, Mail, Edit, Plus } from 'lucide-react';
import TopNav from '@/components/TopNav';
import CommandPalette from '@/components/CommandPalette';
import { professionals, appointments } from '@/data/mock';
import Link from 'next/link';

export default function ProfissionaisPage() {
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
            <h1 className="font-serif text-3xl text-charcoal">Profissionais</h1>
            <p className="text-text-secondary text-[14px] mt-1">{professionals.length} profissionais ativos</p>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest text-white text-[13px] font-semibold hover:bg-forest-dark transition-all shadow-sm shadow-forest/20 self-start">
            <Plus size={16} strokeWidth={2.5} />
            Novo profissional
          </button>
        </div>

        <div className="space-y-5">
          {professionals.map((pro) => {
            const proAppointments = appointments.filter(
              (a) => a.professionalId === pro.id && a.date === '2026-08-23'
            );

            return (
              <div key={pro.id} className="bg-white rounded-[24px] border border-border-light overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start gap-5">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-lg font-bold flex-shrink-0"
                      style={{ backgroundColor: pro.color }}
                    >
                      {pro.name.split(' ').filter(n => !n.match(/^(Dra\.|Dr\.)/)).map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-bold text-charcoal">{pro.name}</h3>
                          <p className="text-[13px] text-text-muted font-medium">{pro.specialty}</p>
                        </div>
                        <button className="p-2 rounded-xl hover:bg-surface-hover text-text-muted transition-colors">
                          <Edit size={15} />
                        </button>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 mt-3 text-[13px] text-text-secondary font-medium">
                        <span className="flex items-center gap-1.5">
                          <Phone size={12} className="text-text-muted" />
                          {pro.phone}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Mail size={12} className="text-text-muted" />
                          {pro.email}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border-light p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-[12px] font-bold text-text-muted uppercase tracking-wider">Agenda de hoje</h4>
                    <span className="text-[11px] text-text-muted font-semibold">{proAppointments.length} atendimentos</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {proAppointments.slice(0, 4).map((apt) => (
                      <div key={apt.id} className="p-3 rounded-xl bg-surface">
                        <div className="flex items-center gap-2 mb-1">
                          <Clock size={11} className="text-text-muted" />
                          <span className="text-[11px] font-bold text-charcoal">{apt.startTime}</span>
                        </div>
                        <p className="text-[13px] font-semibold text-charcoal truncate">{apt.patientName}</p>
                        <p className="text-[11px] text-text-muted">{apt.service}</p>
                      </div>
                    ))}
                    {proAppointments.length === 0 && (
                      <p className="text-[12px] text-text-muted col-span-full py-4 text-center font-medium">Nenhum agendamento hoje</p>
                    )}
                  </div>
                </div>

                <div className="border-t border-border-light p-6">
                  <h4 className="text-[12px] font-bold text-text-muted uppercase tracking-wider mb-3">Horário semanal</h4>
                  <div className="grid grid-cols-7 gap-2">
                    {pro.weeklySchedule.map((day) => (
                      <div key={day.day} className="text-center">
                        <p className="text-[10px] text-text-muted font-semibold mb-1">{day.day.slice(0, 3)}</p>
                        <div className={`h-9 rounded-xl flex items-center justify-center text-[10px] font-bold ${
                          day.available ? 'bg-success-light text-success' : 'bg-surface text-text-muted'
                        }`}>
                          {day.available ? `${day.startTime?.slice(0, 5)}` : '—'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}
