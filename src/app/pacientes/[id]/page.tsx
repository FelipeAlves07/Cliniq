'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { ArrowLeft, Phone, Mail, Calendar } from 'lucide-react';
import TopNav from '@/components/TopNav';
import CommandPalette from '@/components/CommandPalette';
import { patients, appointments } from '@/data/mock';
import Link from 'next/link';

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

export default function PatientProfilePage() {
  const params = useParams();
  const [commandOpen, setCommandOpen] = useState(false);

  const patient = patients.find((p) => p.id === params.id);
  const patientAppointments = appointments
    .filter((a) => a.patientId === params.id)
    .sort((a, b) => b.date.localeCompare(a.date));

  if (!patient) {
    return (
      <div className="min-h-screen bg-ivory">
        <TopNav onCommandPaletteOpen={() => setCommandOpen(true)} />
        <div className="px-8 py-12 text-center text-text-muted text-[14px] font-medium">Paciente não encontrado</div>
        <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
      </div>
    );
  }

  const nextAppointment = patientAppointments.find(
    (a) => a.status === 'agendado' || a.status === 'confirmado'
  );

  return (
    <div className="min-h-screen bg-ivory">
      <TopNav onCommandPaletteOpen={() => setCommandOpen(true)} />

      <div className="px-5 lg:px-8 py-6 max-w-[1400px] mx-auto">
        <Link
          href="/pacientes"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-text-muted hover:text-text mb-5 transition-colors"
        >
          <ArrowLeft size={15} />
          Pacientes
        </Link>

        <div className="bg-white rounded-[24px] border border-border-light overflow-hidden">
          <div className="p-6 lg:p-8 border-b border-border-light">
            <div className="flex flex-col sm:flex-row sm:items-start gap-5">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-forest to-sage flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                {patient.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-charcoal mb-1">{patient.name}</h1>
                <p className="text-[14px] text-text-secondary">Paciente desde {new Date(patient.createdAt).getFullYear()}</p>
                <div className="flex flex-wrap items-center gap-4 mt-4">
                  <div className="flex items-center gap-2 text-[13px] text-text-secondary font-medium">
                    <Phone size={13} className="text-text-muted" />
                    {patient.phone}
                  </div>
                  <div className="flex items-center gap-2 text-[13px] text-text-secondary font-medium">
                    <Mail size={13} className="text-text-muted" />
                    {patient.email}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
            <div className="lg:col-span-2 p-6 lg:p-8 border-r border-border-light">
              <h2 className="text-[11px] font-bold text-text-muted uppercase tracking-wider mb-4">Próximo atendimento</h2>
              {nextAppointment ? (
                <div className="bg-surface rounded-2xl p-5 flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-forest/10 flex flex-col items-center justify-center flex-shrink-0">
                    <span className="text-[10px] font-bold text-forest uppercase">
                      {new Date(nextAppointment.date).toLocaleDateString('pt-BR', { month: 'short' })}
                    </span>
                    <span className="text-xl font-bold text-forest">
                      {new Date(nextAppointment.date).getDate()}
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-[15px] text-charcoal">{nextAppointment.service}</p>
                    <p className="text-[13px] text-text-secondary mt-0.5">{nextAppointment.professionalName}</p>
                    <p className="text-[12px] text-text-muted mt-0.5">{nextAppointment.startTime} — {nextAppointment.roomName}</p>
                  </div>
                </div>
              ) : (
                <p className="text-[13px] text-text-muted">Nenhum agendamento futuro</p>
              )}

              <h2 className="text-[11px] font-bold text-text-muted uppercase tracking-wider mb-4 mt-8">Histórico de atendimentos</h2>
              <div className="space-y-2">
                {patientAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="flex items-center gap-4 p-4 rounded-2xl border border-border-light hover:bg-surface-hover/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center flex-shrink-0">
                      <Calendar size={15} className="text-text-muted" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-[13px] text-charcoal">{apt.service}</p>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusColors[apt.status]}`}>
                          {statusLabels[apt.status]}
                        </span>
                      </div>
                      <p className="text-[11px] text-text-muted mt-0.5 font-medium">
                        {new Date(apt.date).toLocaleDateString('pt-BR')} • {apt.startTime} • {apt.professionalName}
                      </p>
                    </div>
                    <span className="text-[13px] font-bold text-charcoal">R$ {apt.value}</span>
                  </div>
                ))}

                {patientAppointments.length === 0 && (
                  <p className="text-[13px] text-text-muted text-center py-8 font-medium">Nenhum atendimento registrado</p>
                )}
              </div>
            </div>

            <div className="p-6 lg:p-8">
              <h2 className="text-[11px] font-bold text-text-muted uppercase tracking-wider mb-4">Informações</h2>
              <div className="space-y-4">
                {[
                  { label: 'Telefone', value: patient.phone },
                  { label: 'E-mail', value: patient.email },
                  { label: 'Data de nascimento', value: new Date(patient.birthDate).toLocaleDateString('pt-BR') },
                  { label: 'CPF', value: patient.cpf },
                  { label: 'Profissional', value: patient.professional || '—' },
                  { label: 'Última visita', value: new Date(patient.lastVisit).toLocaleDateString('pt-BR') },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="text-[11px] text-text-muted font-bold uppercase tracking-wider mb-1">{item.label}</p>
                    <p className="text-[13px] text-charcoal font-medium">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-border-light">
                <h2 className="text-[11px] font-bold text-text-muted uppercase tracking-wider mb-3">Resumo</h2>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-text-secondary font-medium">Total de atendimentos</span>
                    <span className="font-bold text-charcoal">{patientAppointments.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-text-secondary font-medium">Valor total</span>
                    <span className="font-bold text-charcoal">
                      R$ {patientAppointments.reduce((sum, a) => sum + a.value, 0)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}
