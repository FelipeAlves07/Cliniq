'use client';

import { useState } from 'react';
import TopNav from '@/components/TopNav';
import CommandPalette from '@/components/CommandPalette';
import { billings } from '@/data/mock';

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  pago: { label: 'Pago', color: 'text-success', bg: 'bg-success-light' },
  pendente: { label: 'Pendente', color: 'text-warning', bg: 'bg-warning-light' },
  atrasado: { label: 'Atrasado', color: 'text-danger', bg: 'bg-danger-light' },
  cancelado: { label: 'Cancelado', color: 'text-text-muted', bg: 'bg-surface-muted' },
};

const paymentMethodLabels: Record<string, string> = {
  pix: 'PIX',
  cartao_credito: 'Cartão Crédito',
  cartao_debito: 'Cartão Débito',
  dinheiro: 'Dinheiro',
  boleto: 'Boleto',
};

export default function CobrancasPage() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('todos');

  const filtered = statusFilter === 'todos'
    ? billings
    : billings.filter((b) => b.status === statusFilter);

  return (
    <div className="min-h-screen bg-ivory">
      <TopNav onCommandPaletteOpen={() => setCommandOpen(true)} />

      <div className="px-5 lg:px-8 py-6 max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="font-serif text-3xl text-charcoal">Cobranças</h1>
            <p className="text-text-secondary text-[14px] mt-1">Gestão de cobranças e pagamentos</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-5">
          {[
            { key: 'todos', label: 'Todos' },
            { key: 'pago', label: 'Pago' },
            { key: 'pendente', label: 'Pendente' },
            { key: 'atrasado', label: 'Atrasado' },
          ].map((filter) => (
            <button
              key={filter.key}
              onClick={() => setStatusFilter(filter.key)}
              className={`px-3.5 py-1.5 rounded-xl text-[12px] font-semibold transition-all ${
                statusFilter === filter.key
                  ? 'bg-forest text-white shadow-sm shadow-forest/20'
                  : 'bg-white border border-border-light text-text-muted hover:text-text-secondary'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-[20px] border border-border-light overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-light">
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider">Paciente</th>
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider hidden md:table-cell">Serviço</th>
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider hidden lg:table-cell">Vencimento</th>
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider">Valor</th>
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider hidden lg:table-cell">Pagamento</th>
                  <th className="text-left px-6 py-3.5 text-[11px] font-bold text-text-muted uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((billing) => {
                  const status = statusConfig[billing.status];
                  return (
                    <tr
                      key={billing.id}
                      className="border-b border-border-light/50 hover:bg-surface-hover/50 transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-forest to-sage flex items-center justify-center text-white text-[10px] font-bold">
                            {billing.patientName.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                          </div>
                          <span className="font-semibold text-[13px] text-charcoal">{billing.patientName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        <span className="text-[13px] text-text-secondary font-medium">{billing.service}</span>
                      </td>
                      <td className="px-6 py-4 hidden lg:table-cell">
                        <span className="text-[13px] text-text-secondary font-medium">
                          {new Date(billing.dueDate).toLocaleDateString('pt-BR')}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-[13px] text-charcoal">R$ {billing.value}</span>
                      </td>
                      <td className="px-6 py-4 hidden lg:table-cell">
                        <span className="text-[13px] text-text-secondary font-medium">
                          {billing.paymentMethod ? paymentMethodLabels[billing.paymentMethod] : '—'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${status.color} ${status.bg}`}>
                          {status.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-text-muted text-[13px] font-medium">
              Nenhuma cobrança encontrada
            </div>
          )}
        </div>
      </div>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}
