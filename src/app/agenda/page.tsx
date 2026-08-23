'use client';

import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Plus, CalendarDays } from 'lucide-react';
import Link from 'next/link';
import TopNav from '@/components/TopNav';
import CommandPalette from '@/components/CommandPalette';
import AppointmentPanel from '@/components/AppointmentPanel';
import NewAppointmentModal from '@/components/NewAppointmentModal';
import { appointments, rooms } from '@/data/mock';

const timeSlots = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '12:00', '13:00', '13:30', '14:00',
  '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
];

const statusColors: Record<string, string> = {
  agendado: 'bg-info-light border-info/20 text-info',
  confirmado: 'bg-forest/8 border-forest/15 text-forest',
  chegou: 'bg-warning-light border-warning/20 text-warning',
  em_atendimento: 'bg-champagne/15 border-champagne/25 text-champagne-dark',
  finalizado: 'bg-success-light border-success/20 text-success',
  cancelado: 'bg-danger-light border-danger/20 text-danger',
  nao_compareceu: 'bg-surface-muted border-border text-text-muted',
};

type ViewMode = 'dia' | 'semana' | 'mes';

export default function AgendaPage() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<string | null>(null);
  const [newAppointmentOpen, setNewAppointmentOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('dia');
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 23));

  const dayName = currentDate.toLocaleDateString('pt-BR', { weekday: 'long' });
  const dayNumber = currentDate.getDate();
  const monthName = currentDate.toLocaleDateString('pt-BR', { month: 'long' });

  const todayAppointments = useMemo(
    () => appointments.filter((a) => a.date === '2026-08-23'),
    []
  );

  const getAppointmentsForSlot = (time: string, roomId: string) => {
    return todayAppointments.filter(
      (a) => a.startTime <= time && a.endTime > time && a.roomId === roomId
    );
  };

  const navigateDay = (direction: number) => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + direction);
    setCurrentDate(newDate);
  };

  const stats = useMemo(() => {
    const total = todayAppointments.length;
    const completed = todayAppointments.filter((a) => a.status === 'finalizado').length;
    const inProgress = todayAppointments.filter((a) => a.status === 'em_atendimento').length;
    const waiting = todayAppointments.filter((a) => a.status === 'chegou').length;
    const occupancy = Math.round((todayAppointments.filter((a) => a.status !== 'cancelado').length / (rooms.length * timeSlots.length)) * 100);
    return { total, completed, inProgress, waiting, occupancy };
  }, [todayAppointments]);

  return (
    <div className="min-h-screen bg-ivory">
      <TopNav onCommandPaletteOpen={() => setCommandOpen(true)} />

      <div className="px-5 lg:px-8 py-6 max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="font-serif text-3xl text-charcoal">Agenda</h1>
            <p className="text-text-secondary text-[14px] mt-1 capitalize">
              {dayName}, {dayNumber} de {monthName}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-white rounded-xl border border-border-light p-1">
              {(['dia', 'semana', 'mes'] as ViewMode[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`px-3.5 py-1.5 rounded-lg text-[12px] font-semibold transition-all capitalize ${
                    viewMode === mode ? 'bg-forest text-white shadow-sm shadow-forest/20' : 'text-text-muted hover:text-text-secondary'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            <button
              onClick={() => setNewAppointmentOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-forest text-white text-[12px] font-semibold hover:bg-forest-dark transition-all shadow-sm shadow-forest/20"
            >
              <Plus size={14} strokeWidth={2.5} />
              Agendar
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-5">
          <div className="flex items-center gap-1.5 bg-white rounded-xl border border-border-light px-2.5 py-1.5">
            <button
              onClick={() => navigateDay(-1)}
              className="p-1 rounded-lg hover:bg-surface-hover text-text-muted transition-colors"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              onClick={() => setCurrentDate(new Date(2026, 7, 23))}
              className="px-3 py-1 rounded-lg bg-forest/8 text-forest text-[12px] font-semibold hover:bg-forest/12 transition-colors"
            >
              Hoje
            </button>
            <button
              onClick={() => navigateDay(1)}
              className="p-1 rounded-lg hover:bg-surface-hover text-text-muted transition-colors"
            >
              <ChevronRight size={15} />
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-5 ml-auto">
            <div className="flex items-center gap-5 text-[12px] font-medium text-text-muted">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-champagne" />
                {stats.inProgress} em atendimento
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-warning" />
                {stats.waiting} aguardando
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-success" />
                {stats.completed} finalizados
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[20px] border border-border-light overflow-hidden">
          <div className="overflow-x-auto scrollbar-thin">
            <div className="min-w-[800px]">
              <div className="grid grid-cols-[80px_repeat(4,1fr)] border-b border-border-light">
                <div className="p-3" />
                {rooms.map((room) => (
                  <div key={room.id} className="p-3 text-center border-l border-border-light">
                    <span className="text-[13px] font-bold text-charcoal">{room.name}</span>
                    {room.status === 'em_uso' && (
                      <span className="block text-[10px] text-text-muted mt-0.5 font-medium">
                        até {room.availableUntil}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {timeSlots.map((time) => (
                <div key={time} className="grid grid-cols-[80px_repeat(4,1fr)] border-b border-border-light/50">
                  <div className="p-3 text-[12px] font-bold text-text-muted flex items-start pt-4">
                    {time}
                  </div>
                  {rooms.map((room) => {
                    const slotAppointments = getAppointmentsForSlot(time, room.id);
                    const appointment = slotAppointments[0];

                    if (appointment && appointment.startTime === time) {
                      return (
                        <div key={room.id} className="border-l border-border-light p-1.5">
                          <button
                            onClick={() => setSelectedAppointment(appointment.id)}
                            className={`w-full text-left p-3 rounded-2xl border-l-[3px] transition-all hover:shadow-md cursor-pointer ${
                              statusColors[appointment.status]
                            }`}
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <div
                                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[8px] font-bold flex-shrink-0"
                                style={{ backgroundColor: appointment.professionalColor }}
                              >
                                {appointment.patientName.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                              </div>
                              <span className="text-[12px] font-bold truncate">
                                {appointment.patientName}
                              </span>
                            </div>
                            <div className="text-[11px] opacity-70 ml-8">
                              {appointment.professionalName}
                            </div>
                            <div className="text-[11px] opacity-70 ml-8">
                              {appointment.service}
                            </div>
                          </button>
                        </div>
                      );
                    }

                    if (slotAppointments.length > 0) {
                      return <div key={room.id} className="border-l border-border-light" />;
                    }

                    return (
                      <div key={room.id} className="border-l border-border-light p-1.5 min-h-[60px]" />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="sm:hidden fixed bottom-20 right-4 z-40">
          <button
            onClick={() => setNewAppointmentOpen(true)}
            className="w-14 h-14 rounded-2xl bg-forest text-white shadow-lg shadow-forest/30 flex items-center justify-center hover:bg-forest-dark transition-colors"
          >
            <Plus size={24} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-border-light z-30">
        <div className="grid grid-cols-4 gap-1 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <Link href="/" className="flex flex-col items-center gap-1 py-2 rounded-xl text-text-muted">
            <CalendarDays size={18} />
            <span className="text-[10px] font-bold">Início</span>
          </Link>
          <Link href="/agenda" className="flex flex-col items-center gap-1 py-2 rounded-xl bg-forest/8 text-forest">
            <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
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
      <AppointmentPanel appointmentId={selectedAppointment} onClose={() => setSelectedAppointment(null)} />
      <NewAppointmentModal open={newAppointmentOpen} onClose={() => setNewAppointmentOpen(false)} />
    </div>
  );
}
