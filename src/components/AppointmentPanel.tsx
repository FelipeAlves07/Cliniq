'use client';

import { X, Phone, MessageCircle, Calendar, Clock, MapPin, ChevronRight } from 'lucide-react';
import { appointments, patients } from '@/data/mock';

interface AppointmentPanelProps {
  appointmentId: string | null;
  onClose: () => void;
}

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  agendado: { label: 'Agendado', color: 'text-info', bg: 'bg-info-light' },
  confirmado: { label: 'Confirmado', color: 'text-forest', bg: 'bg-forest/8' },
  chegou: { label: 'Chegou', color: 'text-warning', bg: 'bg-warning-light' },
  em_atendimento: { label: 'Em atendimento', color: 'text-champagne-dark', bg: 'bg-champagne/15' },
  finalizado: { label: 'Finalizado', color: 'text-success', bg: 'bg-success-light' },
  cancelado: { label: 'Cancelado', color: 'text-danger', bg: 'bg-danger-light' },
  nao_compareceu: { label: 'Não compareceu', color: 'text-text-muted', bg: 'bg-surface-muted' },
};

export default function AppointmentPanel({ appointmentId, onClose }: AppointmentPanelProps) {
  if (!appointmentId) return null;

  const appointment = appointments.find((a) => a.id === appointmentId);
  if (!appointment) return null;

  const patient = patients.find((p) => p.id === appointment.patientId);
  const status = statusConfig[appointment.status];

  const patientAppointments = appointments.filter(
    (a) => a.patientId === appointment.patientId
  ).length;

  const lastVisit = appointments
    .filter((a) => a.patientId === appointment.patientId && a.status === 'finalizado')
    .sort((a, b) => b.date.localeCompare(a.date))[0];

  return (
    <>
      <div className="fixed inset-0 bg-charcoal/15 z-40 lg:hidden" onClick={onClose} />
      <div className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl shadow-black/10 z-50 flex flex-col animate-slide-in-right">
        <div className="flex items-center justify-between px-6 py-5 border-b border-border-light">
          <h2 className="font-semibold text-[15px] text-charcoal">Detalhes do atendimento</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-surface-hover text-text-muted transition-colors"
          >
            <X size={17} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 scrollbar-thin">
          <div className="mb-6">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white text-[12px] font-bold flex-shrink-0"
                  style={{ backgroundColor: appointment.professionalColor }}
                >
                  {appointment.patientName.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-charcoal">{appointment.patientName}</h3>
                  <p className="text-[13px] text-text-secondary">{appointment.service}</p>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${status.color} ${status.bg}`}>
                {status.label}
              </span>
            </div>

            <div className="space-y-3 mt-5">
              <div className="flex items-center gap-3 text-[13px]">
                <Clock size={14} className="text-text-muted" />
                <span className="text-text-secondary">
                  {appointment.startTime} — {appointment.endTime}
                </span>
                <span className="text-text-muted text-[12px]">({appointment.duration} min)</span>
              </div>
              <div className="flex items-center gap-3 text-[13px]">
                <Calendar size={14} className="text-text-muted" />
                <span className="text-text-secondary">{appointment.professionalName}</span>
              </div>
              <div className="flex items-center gap-3 text-[13px]">
                <MapPin size={14} className="text-text-muted" />
                <span className="text-text-secondary">{appointment.roomName}</span>
              </div>
            </div>
          </div>

          <div className="border-t border-border-light pt-5 mb-6">
            <h4 className="text-[11px] font-bold text-text-muted uppercase tracking-wider mb-3">Contato</h4>
            {patient && (
              <div className="space-y-2.5">
                <div className="flex items-center gap-3 text-[13px]">
                  <Phone size={14} className="text-text-muted" />
                  <span className="text-text-secondary">{patient.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-[13px]">
                  <MessageCircle size={14} className="text-text-muted" />
                  <span className="text-text-secondary">{patient.email}</span>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-border-light pt-5 mb-6">
            <h4 className="text-[11px] font-bold text-text-muted uppercase tracking-wider mb-3">Histórico</h4>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-text-secondary">Total de atendimentos</span>
                <span className="font-bold text-charcoal">{patientAppointments}</span>
              </div>
              {lastVisit && (
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-text-secondary">Último atendimento</span>
                  <span className="font-bold text-charcoal">
                    {new Date(lastVisit.date).toLocaleDateString('pt-BR')}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-text-secondary">Valor</span>
                <span className="font-bold text-charcoal">R$ {appointment.value}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-border-light bg-surface/50">
          <div className="flex gap-3">
            {patient && (
              <a
                href={`/pacientes/${patient.id}`}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-border text-[13px] font-semibold text-text-secondary hover:bg-white transition-colors"
              >
                Ver paciente
                <ChevronRight size={13} />
              </a>
            )}
            <button className="flex-1 px-4 py-2.5 rounded-xl bg-forest text-white text-[13px] font-semibold hover:bg-forest-dark transition-colors">
              Iniciar atendimento
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
