'use client';

import { useState } from 'react';
import { X, Calendar, User, Stethoscope, MapPin, FileText } from 'lucide-react';
import { professionals, rooms, services, timeSlots, patients } from '@/data/mock';

interface NewAppointmentModalProps {
  open: boolean;
  onClose: () => void;
}

export default function NewAppointmentModal({ open, onClose }: NewAppointmentModalProps) {
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  if (!open) return null;

  const unavailableSlots = ['09:00', '09:30', '10:00', '14:00'];

  return (
    <>
      <div className="fixed inset-0 bg-charcoal/30 backdrop-blur-md z-[80]" onClick={onClose} />
      <div className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-lg bg-white rounded-[24px] shadow-2xl shadow-black/12 z-[90] flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-5 border-b border-border-light">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-forest/10 flex items-center justify-center">
              <Calendar size={16} className="text-forest" />
            </div>
            <h2 className="font-bold text-[15px] text-charcoal">Novo agendamento</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-surface-hover text-text-muted transition-colors"
          >
            <X size={17} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5 scrollbar-thin">
          <div>
            <label className="block text-[12px] font-bold text-text-muted uppercase tracking-wider mb-2">Paciente</label>
            <div className="relative">
              <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
              <select className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-white text-[13px] font-medium text-text focus:outline-none focus:ring-2 focus:ring-forest/15 focus:border-forest/30 appearance-none">
                <option value="">Selecione um paciente</option>
                {patients.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-bold text-text-muted uppercase tracking-wider mb-2">Profissional</label>
            <div className="relative">
              <Stethoscope size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
              <select className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-white text-[13px] font-medium text-text focus:outline-none focus:ring-2 focus:ring-forest/15 focus:border-forest/30 appearance-none">
                <option value="">Selecione um profissional</option>
                {professionals.map((p) => (
                  <option key={p.id} value={p.id}>{p.name} — {p.specialty}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-bold text-text-muted uppercase tracking-wider mb-2">Serviço</label>
            <div className="relative">
              <FileText size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
              <select className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-white text-[13px] font-medium text-text focus:outline-none focus:ring-2 focus:ring-forest/15 focus:border-forest/30 appearance-none">
                <option value="">Selecione o serviço</option>
                {services.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-bold text-text-muted uppercase tracking-wider mb-2">Data</label>
              <div className="relative">
                <Calendar size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="date"
                  defaultValue="2026-08-23"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-white text-[13px] font-medium text-text focus:outline-none focus:ring-2 focus:ring-forest/15 focus:border-forest/30"
                />
              </div>
            </div>
            <div>
              <label className="block text-[12px] font-bold text-text-muted uppercase tracking-wider mb-2">Sala</label>
              <div className="relative">
                <MapPin size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
                <select className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-white text-[13px] font-medium text-text focus:outline-none focus:ring-2 focus:ring-forest/15 focus:border-forest/30 appearance-none">
                  <option value="">Selecione</option>
                  {rooms.filter((r) => r.status === 'disponivel').map((r) => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-bold text-text-muted uppercase tracking-wider mb-2">Horário</label>
            <div className="grid grid-cols-4 gap-2">
              {timeSlots.map((slot) => {
                const isUnavailable = unavailableSlots.includes(slot);
                const isSelected = selectedTime === slot;
                return (
                  <button
                    key={slot}
                    disabled={isUnavailable}
                    onClick={() => setSelectedTime(slot)}
                    className={`px-3 py-2 rounded-xl text-[13px] font-semibold transition-all ${
                      isUnavailable
                        ? 'bg-surface-muted text-text-muted cursor-not-allowed line-through'
                        : isSelected
                        ? 'bg-forest text-white shadow-sm shadow-forest/20'
                        : 'bg-white border border-border text-text hover:border-forest/30 hover:bg-forest/5'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-bold text-text-muted uppercase tracking-wider mb-2">Observações</label>
            <textarea
              rows={3}
              placeholder="Observações administrativas..."
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-white text-[13px] font-medium text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-forest/15 focus:border-forest/30 resize-none"
            />
          </div>
        </div>

        <div className="px-6 py-4 border-t border-border-light bg-surface/30 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-xl border border-border text-[13px] font-semibold text-text-secondary hover:bg-white transition-colors"
          >
            Cancelar
          </button>
          <button className="flex-1 px-4 py-2.5 rounded-xl bg-forest text-white text-[13px] font-semibold hover:bg-forest-dark transition-colors shadow-sm shadow-forest/20">
            Agendar
          </button>
        </div>
      </div>
    </>
  );
}
