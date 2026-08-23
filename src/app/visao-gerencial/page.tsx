'use client';

import { useState } from 'react';
import { TrendingUp, TrendingDown, Users, Calendar, AlertTriangle, BarChart3, Activity } from 'lucide-react';
import TopNav from '@/components/TopNav';
import CommandPalette from '@/components/CommandPalette';
import { appointments, billings, rooms } from '@/data/mock';

export default function VisaoGerencialPage() {
  const [commandOpen, setCommandOpen] = useState(false);

  const stats = (() => {
    const today = appointments.filter((a) => a.date === '2026-08-23');
    const completed = today.filter((a) => a.status === 'finalizado').length;
    const total = today.length;
    const monthlyRevenue = billings.filter((b) => b.status === 'pago').reduce((sum, b) => sum + b.value, 0);
    return {
      totalToday: total,
      completed,
      occupancyRate: 78,
      monthlyRevenue,
      avgTicket: 230,
      cancellations: 2,
      noShows: 1,
      roomOccupancy: rooms.map((r) => ({ name: r.name, occupancy: r.todayOccupancy })),
    };
  })();

  const hourlyData = [
    { hour: '08:00', count: 2 },
    { hour: '09:00', count: 3 },
    { hour: '10:00', count: 4 },
    { hour: '11:00', count: 4 },
    { hour: '12:00', count: 0 },
    { hour: '13:00', count: 0 },
    { hour: '14:00', count: 4 },
    { hour: '15:00', count: 3 },
    { hour: '16:00', count: 1 },
    { hour: '17:00', count: 0 },
  ];

  const maxHourly = Math.max(...hourlyData.map((d) => d.count));

  return (
    <div className="min-h-screen bg-ivory">
      <TopNav onCommandPaletteOpen={() => setCommandOpen(true)} />

      <div className="px-5 lg:px-8 py-6 max-w-[1400px] mx-auto">
        <div className="mb-8">
          <h1 className="font-serif text-3xl text-charcoal">Visão Gerencial</h1>
          <p className="text-text-secondary text-[14px] mt-1">Panorama executivo da clínica</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Atendimentos mês', value: '186', trend: '+12%', up: true, icon: Calendar, color: 'bg-forest/8 text-forest' },
            { label: 'Taxa de ocupação', value: '78%', trend: '+5%', up: true, icon: Activity, color: 'bg-sage/10 text-sage-dark' },
            { label: 'Receita mês', value: 'R$ 42.850', trend: '+8%', up: true, icon: TrendingUp, color: 'bg-success-light text-success' },
            { label: 'Ticket médio', value: 'R$ 230', trend: '-2%', up: false, icon: BarChart3, color: 'bg-champagne/15 text-champagne-dark' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white rounded-[20px] border border-border-light p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                    <Icon size={16} />
                  </div>
                  <span className="text-[12px] text-text-muted font-medium">{stat.label}</span>
                </div>
                <p className="text-2xl font-bold text-charcoal">{stat.value}</p>
                <span className={`text-[11px] font-bold flex items-center gap-1 mt-1 ${stat.up ? 'text-success' : 'text-danger'}`}>
                  {stat.up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                  {stat.trend} vs mês anterior
                </span>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 bg-white rounded-[24px] border border-border-light p-6 lg:p-8">
            <h2 className="text-[11px] font-bold text-text-muted uppercase tracking-wider mb-6">Horários mais movimentados</h2>
            <div className="flex items-end gap-3 h-44">
              {hourlyData.map((data) => (
                <div key={data.hour} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-[11px] text-text-muted font-semibold">{data.count}</span>
                  <div
                    className="w-full rounded-xl bg-gradient-to-t from-forest/80 to-forest/40 transition-all"
                    style={{ height: `${(data.count / maxHourly) * 100}%` }}
                  />
                  <span className="text-[10px] text-text-muted font-semibold">{data.hour.slice(0, 5)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[20px] border border-border-light p-6">
            <h2 className="text-[11px] font-bold text-text-muted uppercase tracking-wider mb-5">Ocupação das salas</h2>
            <div className="space-y-5">
              {stats.roomOccupancy.map((room) => (
                <div key={room.name}>
                  <div className="flex items-center justify-between text-[13px] mb-2">
                    <span className="text-text-secondary font-medium">{room.name}</span>
                    <span className="font-bold text-charcoal">{room.occupancy}%</span>
                  </div>
                  <div className="h-2 bg-surface-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-forest to-forest-light rounded-full transition-all"
                      style={{ width: `${room.occupancy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-[20px] border border-border-light p-6">
            <h2 className="text-[11px] font-bold text-text-muted uppercase tracking-wider mb-4">Cancelamentos e não comparecimentos</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-danger-light/50 border border-danger/10">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle size={14} className="text-danger" />
                  <span className="text-[12px] text-text-muted font-medium">Cancelamentos</span>
                </div>
                <p className="text-2xl font-bold text-charcoal">{stats.cancellations}</p>
                <p className="text-[10px] text-text-muted font-semibold mt-1">este mês</p>
              </div>
              <div className="p-4 rounded-2xl bg-warning-light/50 border border-warning/10">
                <div className="flex items-center gap-2 mb-2">
                  <Users size={14} className="text-warning" />
                  <span className="text-[12px] text-text-muted font-medium">Não compareceu</span>
                </div>
                <p className="text-2xl font-bold text-charcoal">{stats.noShows}</p>
                <p className="text-[10px] text-text-muted font-semibold mt-1">este mês</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[20px] border border-border-light p-6">
            <h2 className="text-[11px] font-bold text-text-muted uppercase tracking-wider mb-4">Profissionais mais ocupados</h2>
            <div className="space-y-4">
              {[
                { name: 'Dra. Helena Costa', specialty: 'Odontologia', rate: 85, appointments: 8, color: '#8B7EC8' },
                { name: 'Dr. Lucas Martins', specialty: 'Fisioterapia', rate: 72, appointments: 6, color: '#6B9E8A' },
                { name: 'Dra. Camila Rocha', specialty: 'Dermatologia', rate: 65, appointments: 5, color: '#C4896B' },
              ].map((pro) => (
                <div key={pro.name} className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0"
                    style={{ backgroundColor: pro.color }}
                  >
                    {pro.name.split(' ').filter(n => !n.match(/^(Dra\.|Dr\.)/)).map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1.5">
                      <p className="text-[13px] font-bold text-charcoal">{pro.name}</p>
                      <span className="text-[11px] text-text-muted font-semibold">{pro.appointments} atendimentos</span>
                    </div>
                    <div className="h-1.5 bg-surface-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-forest to-forest-light rounded-full transition-all"
                        style={{ width: `${pro.rate}%` }}
                      />
                    </div>
                  </div>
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
