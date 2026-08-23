'use client';

import { useState } from 'react';
import { Search, Plus, ChevronRight, Calendar } from 'lucide-react';
import TopNav from '@/components/TopNav';
import CommandPalette from '@/components/CommandPalette';
import { patients } from '@/data/mock';

const tagColors: Record<string, string> = {
  'Recorrente': 'bg-forest/8 text-forest',
  'Novo': 'bg-champagne/15 text-champagne-dark',
  'Acompanhamento': 'bg-info-light text-info',
  'Retorno': 'bg-sage/15 text-sage-dark',
};

function getPatientTag(index: number) {
  const tags = ['Recorrente', 'Novo', 'Acompanhamento', 'Retorno'];
  return tags[index % tags.length];
}

export default function PacientesPage() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.phone.includes(searchQuery)
  );

  return (
    <div className="min-h-screen bg-ivory">
      <TopNav onCommandPaletteOpen={() => setCommandOpen(true)} />

      <div className="px-5 lg:px-8 py-6 max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="font-serif text-3xl text-charcoal">Pacientes</h1>
            <p className="text-text-secondary text-[14px] mt-1">{patients.length} pacientes cadastrados</p>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest text-white text-[13px] font-semibold hover:bg-forest-dark transition-all shadow-sm shadow-forest/20 self-start">
            <Plus size={16} strokeWidth={2.5} />
            Novo paciente
          </button>
        </div>

        <div className="mb-5">
          <div className="relative max-w-md">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar paciente por nome, telefone..."
              className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-border bg-white text-[13px] font-medium text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-forest/15 focus:border-forest/30 transition-all"
            />
          </div>
        </div>

        <div className="bg-white rounded-[20px] border border-border-light overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-light">
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider">Paciente</th>
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider hidden md:table-cell">Telefone</th>
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider hidden lg:table-cell">Última visita</th>
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider hidden lg:table-cell">Próximo</th>
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider hidden xl:table-cell">Profissional</th>
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider">Tag</th>
                  <th className="w-10"></th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map((patient, i) => (
                  <tr
                    key={patient.id}
                    className="border-b border-border-light/50 hover:bg-surface-hover/50 transition-colors cursor-pointer group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-forest to-sage flex items-center justify-center text-white text-[11px] font-bold">
                          {patient.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                        </div>
                        <div>
                          <p className="font-semibold text-[13px] text-charcoal">{patient.name}</p>
                          <p className="text-[11px] text-text-muted md:hidden">{patient.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <span className="text-[13px] text-text-secondary font-medium">{patient.phone}</span>
                    </td>
                    <td className="px-6 py-4 hidden lg:table-cell">
                      <span className="text-[13px] text-text-secondary font-medium">
                        {new Date(patient.lastVisit).toLocaleDateString('pt-BR')}
                      </span>
                    </td>
                    <td className="px-6 py-4 hidden lg:table-cell">
                      {patient.nextAppointment ? (
                        <div className="flex items-center gap-1.5">
                          <Calendar size={11} className="text-forest" />
                          <span className="text-[12px] font-semibold text-charcoal">
                            {new Date(patient.nextAppointment).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                          </span>
                        </div>
                      ) : (
                        <span className="text-[13px] text-text-muted">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 hidden xl:table-cell">
                      <span className="text-[13px] text-text-secondary font-medium">{patient.professional || '—'}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${tagColors[getPatientTag(i)]}`}>
                        {getPatientTag(i)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <ChevronRight size={14} className="text-text-muted group-hover:text-forest transition-colors" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredPatients.length === 0 && (
            <div className="text-center py-12 text-text-muted text-[13px] font-medium">
              Nenhum paciente encontrado
            </div>
          )}
        </div>
      </div>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}
