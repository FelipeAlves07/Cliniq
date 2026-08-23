'use client';

import { useState, useMemo } from 'react';
import { Timer, Users, ArrowRight, MapPin } from 'lucide-react';
import Link from 'next/link';
import TopNav from '@/components/TopNav';
import CommandPalette from '@/components/CommandPalette';
import { receptionPatients } from '@/data/mock';

type Stage = 'agendado' | 'chegou' | 'em_atendimento' | 'finalizado';

const stages: { key: Stage; label: string; color: string; bgColor: string; borderColor: string; dotColor: string }[] = [
  { key: 'agendado', label: 'Agendados', color: 'text-info', bgColor: 'bg-info-light/40', borderColor: 'border-info/15', dotColor: 'bg-info' },
  { key: 'chegou', label: 'Chegaram', color: 'text-warning', bgColor: 'bg-warning-light/40', borderColor: 'border-warning/15', dotColor: 'bg-warning' },
  { key: 'em_atendimento', label: 'Em Atendimento', color: 'text-forest', bgColor: 'bg-forest/5', borderColor: 'border-forest/15', dotColor: 'bg-forest' },
  { key: 'finalizado', label: 'Finalizados', color: 'text-success', bgColor: 'bg-success-light/40', borderColor: 'border-success/15', dotColor: 'bg-success' },
];

export default function RecepcaoPage() {
  const [commandOpen, setCommandOpen] = useState(false);

  const groupedPatients = useMemo(() => {
    const grouped: Record<Stage, typeof receptionPatients> = {
      agendado: [],
      chegou: [],
      em_atendimento: [],
      finalizado: [],
    };
    receptionPatients.forEach((p) => {
      grouped[p.stage].push(p);
    });
    return grouped;
  }, []);

  const stats = useMemo(() => ({
    agendados: groupedPatients.agendado.length,
    aguardando: groupedPatients.chegou.length,
    emAtendimento: groupedPatients.em_atendimento.length,
    finalizados: groupedPatients.finalizado.length,
    tempoMedio: 7,
  }), [groupedPatients]);

  return (
    <div className="min-h-screen bg-ivory">
      <TopNav onCommandPaletteOpen={() => setCommandOpen(true)} />

      <div className="px-5 lg:px-8 py-6 max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="font-serif text-3xl text-charcoal">Recepção</h1>
            <p className="text-text-secondary text-[14px] mt-1">Fluxo de atendimento do dia</p>
          </div>
        </div>

        <div className="flex items-center gap-6 mb-6 p-4 bg-white rounded-2xl border border-border-light">
          <div className="flex items-center gap-2 text-[13px] font-medium text-text-secondary">
            <Timer size={14} className="text-text-muted" />
            <span>Tempo médio de espera:</span>
            <span className="font-bold text-charcoal">{stats.tempoMedio} min</span>
          </div>
          <div className="h-4 w-px bg-border" />
          <div className="flex items-center gap-2 text-[13px] font-medium text-text-secondary">
            <Users size={14} className="text-text-muted" />
            <span>Total hoje:</span>
            <span className="font-bold text-charcoal">{stats.agendados + stats.aguardando + stats.emAtendimento + stats.finalizados}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {stages.map((stage) => (
            <div key={stage.key} className={`rounded-[20px] border ${stage.borderColor} ${stage.bgColor} p-4`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${stage.dotColor}`} />
                  <h3 className="text-[13px] font-bold text-charcoal">{stage.label}</h3>
                </div>
                <span className={`text-[12px] font-bold ${stage.color} bg-white px-2 py-0.5 rounded-full`}>
                  {groupedPatients[stage.key].length}
                </span>
              </div>

              <div className="space-y-2.5">
                {groupedPatients[stage.key].map((item) => (
                  <button
                    key={item.appointment.id}
                    className="w-full text-left bg-white rounded-2xl p-3.5 border border-border-light hover:shadow-md hover:border-border transition-all group"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0"
                        style={{ backgroundColor: item.appointment.professionalColor }}
                      >
                        {item.patient.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="text-[13px] font-bold text-charcoal truncate">
                            {item.patient.name}
                          </span>
                          {item.waitingTime && (
                            <span className="text-[10px] font-bold bg-warning-light text-warning px-2 py-0.5 rounded-full flex-shrink-0 ml-2">
                              {item.waitingTime} min
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-text-muted font-medium">
                          <span>{item.appointment.startTime}</span>
                          <span>•</span>
                          <span>{item.appointment.professionalName}</span>
                        </div>
                        {item.appointment.roomName && (
                          <div className="flex items-center gap-1 text-[11px] text-text-muted mt-1">
                            <MapPin size={10} />
                            {item.appointment.roomName}
                          </div>
                        )}
                        {stage.key === 'em_atendimento' && (
                          <div className="mt-2 flex items-center gap-1.5 text-[10px] font-bold text-forest bg-forest/8 px-2 py-0.5 rounded-full w-fit">
                            <Timer size={10} />
                            Em atendimento há 22 min
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-end mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight size={12} className="text-text-muted" />
                    </div>
                  </button>
                ))}

                {groupedPatients[stage.key].length === 0 && (
                  <div className="text-center py-8 text-[12px] text-text-muted font-medium">
                    Nenhum paciente
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-border-light z-30">
        <div className="grid grid-cols-4 gap-1 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <Link href="/" className="flex flex-col items-center gap-1 py-2 rounded-xl text-text-muted">
            <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>
            <span className="text-[10px] font-bold">Início</span>
          </Link>
          <Link href="/agenda" className="flex flex-col items-center gap-1 py-2 rounded-xl text-text-muted">
            <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
            <span className="text-[10px] font-bold">Agenda</span>
          </Link>
          <Link href="/pacientes" className="flex flex-col items-center gap-1 py-2 rounded-xl text-text-muted">
            <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>
            <span className="text-[10px] font-bold">Pacientes</span>
          </Link>
          <Link href="/recepcao" className="flex flex-col items-center gap-1 py-2 rounded-xl bg-forest/8 text-forest">
            <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" /></svg>
            <span className="text-[10px] font-bold">Recepção</span>
          </Link>
        </div>
      </div>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}
