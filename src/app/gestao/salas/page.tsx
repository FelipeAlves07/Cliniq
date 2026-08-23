'use client';

import { useState } from 'react';
import { ArrowLeft, Clock, Plus, Settings } from 'lucide-react';
import TopNav from '@/components/TopNav';
import CommandPalette from '@/components/CommandPalette';
import { rooms } from '@/data/mock';
import Link from 'next/link';

const statusConfig: Record<string, { label: string; color: string; bg: string; dot: string }> = {
  disponivel: { label: 'Disponível', color: 'text-success', bg: 'bg-success-light', dot: 'bg-success' },
  em_uso: { label: 'Em uso', color: 'text-forest', bg: 'bg-forest/8', dot: 'bg-forest' },
  manutencao: { label: 'Manutenção', color: 'text-warning', bg: 'bg-warning-light', dot: 'bg-warning' },
};

export default function SalasPage() {
  const [commandOpen, setCommandOpen] = useState(false);

  const timeline = [
    { time: '08:00', room1: 'Dra. Helena', room2: null, room3: null, room4: null },
    { time: '09:00', room1: 'Dra. Helena', room2: 'Dr. Lucas', room3: null, room4: null },
    { time: '10:00', room1: 'Dra. Helena', room2: 'Dr. Lucas', room3: 'Fernanda', room4: 'Amanda' },
    { time: '11:00', room1: 'Patricia', room2: 'Juliana', room3: null, room4: 'Bruno' },
    { time: '12:00', room1: null, room2: null, room3: null, room4: null },
    { time: '13:00', room1: null, room2: null, room3: null, room4: null },
    { time: '14:00', room1: 'Mariana', room2: 'Thiago', room3: 'Camila', room4: null },
    { time: '15:00', room1: 'Carlos', room2: 'Patricia', room3: 'Fernanda', room4: null },
    { time: '16:00', room1: null, room2: null, room3: null, room4: null },
  ];

  const roomColors = ['#315C4C', '#9CB7A6', '#D6A86E', '#5A8CA8'];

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
            <h1 className="font-serif text-3xl text-charcoal">Salas</h1>
            <p className="text-text-secondary text-[14px] mt-1">{rooms.length} salas cadastradas</p>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest text-white text-[13px] font-semibold hover:bg-forest-dark transition-all shadow-sm shadow-forest/20 self-start">
            <Plus size={16} strokeWidth={2.5} />
            Nova sala
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {rooms.map((room) => {
            const status = statusConfig[room.status];
            return (
              <div key={room.id} className="bg-white rounded-[20px] border border-border-light p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-[15px] text-charcoal">{room.name}</h3>
                  <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold ${status.color} ${status.bg}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                    {status.label}
                  </span>
                </div>

                {room.professional && (
                  <div className="mb-3">
                    <p className="text-[13px] font-semibold text-charcoal">{room.professional}</p>
                    <p className="text-[11px] text-text-muted">{room.currentAppointment}</p>
                  </div>
                )}

                {room.availableUntil && (
                  <div className="flex items-center gap-1.5 text-[12px] text-text-muted font-medium">
                    <Clock size={12} />
                    Disponível até {room.availableUntil}
                  </div>
                )}

                <div className="mt-4">
                  <div className="flex items-center justify-between text-[11px] text-text-muted font-semibold mb-1.5">
                    <span>Ocupação hoje</span>
                    <span>{room.todayOccupancy}%</span>
                  </div>
                  <div className="h-1.5 bg-surface-muted rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-forest to-forest-light rounded-full transition-all" style={{ width: `${room.todayOccupancy}%` }} />
                  </div>
                </div>

                <button className="w-full mt-4 p-2.5 rounded-xl border border-border-light hover:bg-surface-hover transition-colors flex items-center justify-center gap-2 text-[12px] font-semibold text-text-secondary">
                  <Settings size={13} />
                  Configurar
                </button>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-[20px] border border-border-light p-6">
          <h2 className="text-[11px] font-bold text-text-muted uppercase tracking-wider mb-5">Timeline de ocupação</h2>
          <div className="overflow-x-auto scrollbar-thin">
            <div className="min-w-[700px]">
              <div className="grid grid-cols-[70px_repeat(4,1fr)] gap-1 mb-2">
                <div />
                {rooms.map((room) => (
                  <div key={room.id} className="text-center text-[11px] font-bold text-text-muted">
                    {room.name}
                  </div>
                ))}
              </div>

              {timeline.map((slot) => (
                <div key={slot.time} className="grid grid-cols-[70px_repeat(4,1fr)] gap-1 mb-1">
                  <div className="text-[11px] text-text-muted font-semibold py-2">{slot.time}</div>
                  {['room1', 'room2', 'room3', 'room4'].map((roomKey, i) => {
                    const value = slot[roomKey as keyof typeof slot] as string | null;
                    return (
                      <div
                        key={roomKey}
                        className={`rounded-xl py-2 px-2 text-[11px] font-bold ${
                          value ? 'text-white' : 'bg-surface text-text-muted'
                        }`}
                        style={value ? { backgroundColor: roomColors[i] } : undefined}
                      >
                        {value || '—'}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}
