'use client';

import { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import TopNav from '@/components/TopNav';
import CommandPalette from '@/components/CommandPalette';
import { appointments } from '@/data/mock';

const statusColors: Record<string, string> = {
  agendado: 'bg-info-light text-info',
  confirmado: 'bg-forest/8 text-forest',
  chegou: 'bg-warning-light text-warning',
  em_atendimento: 'bg-champagne/15 text-champagne-dark',
  finalizado: 'bg-success-light text-success',
  cancelado: 'bg-danger-light text-danger',
  nao_compareceu: 'bg-surface-muted text-text-muted',
};

const statusLabels: Record<string, string> = {
  agendado: 'Agendado',
  confirmado: 'Confirmado',
  chegou: 'Chegou',
  em_atendimento: 'Em atendimento',
  finalizado: 'Finalizado',
  cancelado: 'Cancelado',
  nao_compareceu: 'Não compareceu',
};

type Period = 'hoje' | 'semana' | 'mes';

export default function AtendimentosPage() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [period, setPeriod] = useState<Period>('hoje');
  const [statusFilter, setStatusFilter] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    let result = [...appointments];
    if (statusFilter !== 'todos') {
      result = result.filter((a) => a.status === statusFilter);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.patientName.toLowerCase().includes(q) ||
          a.professionalName.toLowerCase().includes(q)
      );
    }
    return result;
  }, [statusFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-ivory">
      <TopNav onCommandPaletteOpen={() => setCommandOpen(true)} />

      <div className="px-5 lg:px-8 py-6 max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="font-serif text-3xl text-charcoal">Atendimentos</h1>
            <p className="text-text-secondary text-[14px] mt-1">Histórico administrativo de atendimentos</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="flex items-center gap-1 bg-white rounded-xl border border-border-light p-1">
            {(['hoje', 'semana', 'mes'] as Period[]).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3.5 py-1.5 rounded-lg text-[12px] font-semibold transition-all capitalize ${
                  period === p ? 'bg-forest text-white shadow-sm shadow-forest/20' : 'text-text-muted hover:text-text-secondary'
                }`}
              >
                {p === 'hoje' ? 'Hoje' : p === 'semana' ? 'Semana' : 'Mês'}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar..."
              className="pl-9 pr-4 py-2 rounded-xl border border-border bg-white text-[13px] font-medium text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-forest/15 focus:border-forest/30"
            />
          </div>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="pl-9 pr-8 py-2 rounded-xl border border-border bg-white text-[13px] font-medium text-text focus:outline-none focus:ring-2 focus:ring-forest/15 focus:border-forest/30 appearance-none"
            >
              <option value="todos">Todos os status</option>
              <option value="agendado">Agendado</option>
              <option value="confirmado">Confirmado</option>
              <option value="chegou">Chegou</option>
              <option value="em_atendimento">Em atendimento</option>
              <option value="finalizado">Finalizado</option>
              <option value="cancelado">Cancelado</option>
              <option value="nao_compareceu">Não compareceu</option>
            </select>
            <Filter size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
          </div>
        </div>

        <div className="bg-white rounded-[20px] border border-border-light overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-light">
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider">Paciente</th>
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider hidden md:table-cell">Profissional</th>
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider hidden lg:table-cell">Data</th>
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider hidden lg:table-cell">Horário</th>
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider hidden xl:table-cell">Duração</th>
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider hidden xl:table-cell">Sala</th>
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((apt) => (
                  <tr
                    key={apt.id}
                    className="border-b border-border-light/50 hover:bg-surface-hover/50 transition-colors cursor-pointer"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0"
                          style={{ backgroundColor: apt.professionalColor }}
                        >
                          {apt.patientName.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                        </div>
                        <div>
                          <p className="font-semibold text-[13px] text-charcoal">{apt.patientName}</p>
                          <p className="text-[11px] text-text-muted md:hidden">{apt.professionalName}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <span className="text-[13px] text-text-secondary font-medium">{apt.professionalName}</span>
                    </td>
                    <td className="px-6 py-4 hidden lg:table-cell">
                      <span className="text-[13px] text-text-secondary font-medium">
                        {new Date(apt.date).toLocaleDateString('pt-BR')}
                      </span>
                    </td>
                    <td className="px-6 py-4 hidden lg:table-cell">
                      <span className="text-[13px] text-text-secondary font-medium">
                        {apt.startTime} — {apt.endTime}
                      </span>
                    </td>
                    <td className="px-6 py-4 hidden xl:table-cell">
                      <span className="text-[13px] text-text-secondary font-medium">{apt.duration} min</span>
                    </td>
                    <td className="px-6 py-4 hidden xl:table-cell">
                      <span className="text-[13px] text-text-secondary font-medium">{apt.roomName}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${statusColors[apt.status]}`}>
                        {statusLabels[apt.status]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-text-muted text-[13px] font-medium">
              Nenhum atendimento encontrado
            </div>
          )}
        </div>
      </div>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}
