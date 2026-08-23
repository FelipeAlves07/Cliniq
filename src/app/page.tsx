'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Plus,
  Calendar,
  MapPin,
  ArrowRight,
  TrendingUp,
  CalendarDays,
} from 'lucide-react';
import Link from 'next/link';
import TopNav from '@/components/TopNav';
import CommandPalette from '@/components/CommandPalette';
import { appointments, professionals } from '@/data/mock';

const statusColors: Record<string, string> = {
  agendado: 'bg-info-light text-info',
  confirmado: 'bg-forest/8 text-forest',
  chegou: 'bg-warning-light text-warning',
  em_atendimento: 'bg-champagne/20 text-champagne-dark',
  finalizado: 'bg-success-light text-success',
};

const statusLabels: Record<string, string> = {
  agendado: 'Agendado',
  confirmado: 'Confirmado',
  chegou: 'Chegou',
  em_atendimento: 'Em atendimento',
  finalizado: 'Finalizado',
};

export default function HomePage() {
  const [commandOpen, setCommandOpen] = useState(false);
  const router = useRouter();

  const today = appointments.filter((a) => a.date === '2026-08-23');
  const completed = today.filter((a) => a.status === 'finalizado').length;
  const inProgress = today.filter((a) => a.status === 'em_atendimento').length;
  const waiting = today.filter((a) => a.status === 'chegou').length;

  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  const nextAppointment = today.find(
    (a) => a.status === 'agendado' || a.status === 'confirmado'
  );

  const sortedAppointments = [...today].sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <div className="min-h-screen bg-ivory">
      <TopNav onCommandPaletteOpen={() => setCommandOpen(true)} />

      <div className="px-5 lg:px-8 py-6 lg:py-8 max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-serif text-3xl lg:text-4xl text-charcoal leading-tight">
              Bom dia, Dra. Fernanda.
            </h1>
            <p className="text-text-secondary mt-2 text-[15px]">
              Aqui está o movimento da clínica hoje. <span className="text-text-muted">Sábado, 23 de agosto.</span>
            </p>
          </div>
          <button
            onClick={() => router.push('/agenda')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest text-white text-[13px] font-semibold hover:bg-forest-dark transition-all shadow-sm shadow-forest/20 self-start lg:self-auto"
          >
            <Plus size={16} strokeWidth={2.5} />
            Novo atendimento
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 mb-4">
              <Calendar size={16} className="text-forest" />
              <h2 className="text-[13px] font-bold text-forest uppercase tracking-wider">Agenda de hoje</h2>
              <span className="text-[11px] font-semibold text-text-muted bg-white px-2 py-0.5 rounded-full border border-border-light">
                {today.length} consultas
              </span>
            </div>

            <div className="bg-white rounded-[20px] border border-border-light overflow-hidden">
              {sortedAppointments.map((apt, i) => {
                const isNow = apt.startTime <= `${currentHour}:${String(currentMinute).padStart(2, '0')}` &&
                  apt.endTime > `${currentHour}:${String(currentMinute).padStart(2, '0')}`;

                return (
                  <div key={apt.id}>
                    <div
                      className={`flex items-stretch gap-0 transition-colors ${
                        isNow ? 'bg-champagne/8' : 'hover:bg-surface-hover/50'
                      }`}
                    >
                      <div className="w-[90px] flex-shrink-0 py-5 px-5 flex items-start">
                        <span className={`text-[14px] font-bold ${isNow ? 'text-champagne-dark' : 'text-text-muted'}`}>
                          {apt.startTime}
                        </span>
                      </div>

                      {isNow && (
                        <div className="w-0.5 flex-shrink-0 bg-champagne relative">
                          <div className="absolute -left-1.5 top-5 w-3 h-3 rounded-full bg-champagne border-2 border-white shadow-sm animate-pulse-soft" />
                        </div>
                      )}
                      {!isNow && (
                        <div className="w-px flex-shrink-0 bg-border-light" />
                      )}

                      <div className="flex-1 py-4 px-5">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-9 h-9 rounded-full flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0"
                            style={{ backgroundColor: apt.professionalColor }}
                          >
                            {apt.patientName.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-[14px] font-semibold text-charcoal truncate">
                                {apt.patientName}
                              </p>
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColors[apt.status]}`}>
                                {statusLabels[apt.status]}
                              </span>
                            </div>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-[12px] text-text-muted">{apt.service}</span>
                              <span className="text-[12px] text-text-muted">•</span>
                              <span className="text-[12px] text-text-muted">{apt.professionalName}</span>
                            </div>
                          </div>
                          <div className="hidden sm:flex items-center gap-1.5 text-[12px] text-text-muted">
                            <MapPin size={12} />
                            {apt.roomName}
                          </div>
                          {isNow && (
                            <div className="hidden sm:flex items-center gap-1 text-[11px] font-bold text-champagne-dark bg-champagne/15 px-2.5 py-1 rounded-full">
                              <div className="w-1.5 h-1.5 rounded-full bg-champagne animate-pulse-soft" />
                              AGORA
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    {i < sortedAppointments.length - 1 && (
                      <div className="ml-[91px] border-b border-border-light/60" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-5">
            <div className="bg-white rounded-[20px] border border-border-light p-5">
              <h3 className="text-[12px] font-bold text-text-muted uppercase tracking-wider mb-4">Resumo do dia</h3>
              
              <div className="relative mb-5">
                <svg className="w-full" viewBox="0 0 200 8">
                  <rect x="0" y="0" width="200" height="8" rx="4" fill="#EDE9E2" />
                  <rect x="0" y="0" width={Math.round((completed / today.length) * 200)} height="8" rx="4" fill="#315C4C" />
                  <rect x={Math.round((completed / today.length) * 200)} y="0" width={Math.round((inProgress / today.length) * 200)} height="8" rx="0" fill="#D6A86E" />
                </svg>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-surface">
                  <p className="text-2xl font-bold text-charcoal">{today.length}</p>
                  <p className="text-[11px] text-text-muted font-medium mt-0.5">atendimentos</p>
                </div>
                <div className="p-3 rounded-xl bg-surface">
                  <p className="text-2xl font-bold text-champagne-dark">{waiting + inProgress}</p>
                  <p className="text-[11px] text-text-muted font-medium mt-0.5">aguardando</p>
                </div>
                <div className="p-3 rounded-xl bg-forest/5">
                  <p className="text-2xl font-bold text-forest">{inProgress}</p>
                  <p className="text-[11px] text-text-muted font-medium mt-0.5">em atendimento</p>
                </div>
                <div className="p-3 rounded-xl bg-success-light/60">
                  <p className="text-2xl font-bold text-success">{completed}</p>
                  <p className="text-[11px] text-text-muted font-medium mt-0.5">finalizados</p>
                </div>
              </div>
            </div>

            {nextAppointment && (
              <div className="bg-white rounded-[20px] border border-border-light p-5">
                <h3 className="text-[12px] font-bold text-text-muted uppercase tracking-wider mb-3">Próximo atendimento</h3>
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center text-white text-[12px] font-bold flex-shrink-0"
                    style={{ backgroundColor: nextAppointment.professionalColor }}
                  >
                    {nextAppointment.patientName.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-charcoal truncate">{nextAppointment.patientName}</p>
                    <p className="text-[12px] text-text-muted">{nextAppointment.professionalName}</p>
                  </div>
                  <div className="ml-auto text-right flex-shrink-0">
                    <p className="text-[14px] font-bold text-forest">{nextAppointment.startTime}</p>
                    <p className="text-[11px] text-text-muted">{nextAppointment.roomName}</p>
                  </div>
                </div>
                <button
                  onClick={() => router.push('/agenda')}
                  className="w-full mt-4 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-surface hover:bg-surface-hover text-[12px] font-semibold text-text-secondary transition-all"
                >
                  Ver agenda completa
                  <ArrowRight size={13} />
                </button>
              </div>
            )}

            <div className="bg-white rounded-[20px] border border-border-light p-5">
              <h3 className="text-[12px] font-bold text-text-muted uppercase tracking-wider mb-3">Tempo médio de espera</h3>
              <div className="flex items-end gap-2">
                <span className="text-3xl font-bold text-charcoal">7</span>
                <span className="text-sm font-medium text-text-muted pb-1">min</span>
              </div>
              <div className="flex items-center gap-1.5 mt-2">
                <TrendingUp size={13} className="text-success" />
                <span className="text-[11px] font-semibold text-success">-2 min vs ontem</span>
              </div>
              <div className="mt-3 h-1.5 bg-surface-muted rounded-full overflow-hidden">
                <div className="h-full bg-forest rounded-full" style={{ width: '35%' }} />
              </div>
            </div>

            <div className="bg-white rounded-[20px] border border-border-light p-5">
              <h3 className="text-[12px] font-bold text-text-muted uppercase tracking-wider mb-3">Profissionais hoje</h3>
              <div className="space-y-3">
                {professionals.map((pro) => (
                  <div key={pro.id} className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0"
                      style={{ backgroundColor: pro.color }}
                    >
                      {pro.name.split(' ').filter(n => !n.match(/^(Dra\.|Dr\.)/)).map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-charcoal truncate">{pro.name}</p>
                      <p className="text-[11px] text-text-muted">{pro.specialty}</p>
                    </div>
                    <span className="text-[12px] font-bold text-text-secondary">{pro.todayAppointments}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-border-light z-30">
        <div className="grid grid-cols-4 gap-1 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <Link href="/" className="flex flex-col items-center gap-1 py-2 rounded-xl bg-forest/8 text-forest">
            <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>
            <span className="text-[10px] font-bold">Início</span>
          </Link>
          <Link href="/agenda" className="flex flex-col items-center gap-1 py-2 rounded-xl text-text-muted">
            <CalendarDays size={18} />
            <span className="text-[10px] font-bold">Agenda</span>
          </Link>
          <Link href="/pacientes" className="flex flex-col items-center gap-1 py-2 rounded-xl text-text-muted">
            <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>
            <span className="text-[10px] font-bold">Pacientes</span>
          </Link>
          <Link href="/recepcao" className="flex flex-col items-center gap-1 py-2 rounded-xl text-text-muted">
            <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" /></svg>
            <span className="text-[10px] font-bold">Recepção</span>
          </Link>
        </div>
      </div>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}
