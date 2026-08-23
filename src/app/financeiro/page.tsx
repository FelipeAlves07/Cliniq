'use client';

import { useState, useMemo } from 'react';
import { TrendingUp, Clock, AlertTriangle, ArrowUpRight } from 'lucide-react';
import TopNav from '@/components/TopNav';
import CommandPalette from '@/components/CommandPalette';
import { billings } from '@/data/mock';

const paymentMethodLabels: Record<string, string> = {
  pix: 'PIX',
  cartao_credito: 'Cartão',
  cartao_debito: 'Cartão',
  dinheiro: 'Dinheiro',
  boleto: 'Boleto',
};

export default function FinanceiroPage() {
  const [commandOpen, setCommandOpen] = useState(false);

  const stats = useMemo(() => {
    const paid = billings.filter((b) => b.status === 'pago');
    const pending = billings.filter((b) => b.status === 'pendente');
    const overdue = billings.filter((b) => b.status === 'atrasado');
    return {
      received: paid.reduce((sum, b) => sum + b.value, 0),
      toReceive: pending.reduce((sum, b) => sum + b.value, 0),
      overdue: overdue.reduce((sum, b) => sum + b.value, 0),
    };
  }, []);

  const recentPayments = billings
    .filter((b) => b.status === 'pago')
    .sort((a, b) => (b.paidDate || '').localeCompare(a.paidDate || ''))
    .slice(0, 6);

  const monthlyData = [
    { month: 'Jan', value: 38200 },
    { month: 'Fev', value: 41500 },
    { month: 'Mar', value: 39800 },
    { month: 'Abr', value: 43200 },
    { month: 'Mai', value: 42100 },
    { month: 'Jun', value: 44600 },
    { month: 'Jul', value: 42850 },
    { month: 'Ago', value: 42850 },
  ];

  const maxMonthly = Math.max(...monthlyData.map((d) => d.value));

  return (
    <div className="min-h-screen bg-ivory">
      <TopNav onCommandPaletteOpen={() => setCommandOpen(true)} />

      <div className="px-5 lg:px-8 py-6 max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-serif text-3xl text-charcoal">Financeiro</h1>
            <p className="text-text-secondary text-[14px] mt-1">Resumo financeiro do mês</p>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold text-charcoal">R$ {stats.received.toLocaleString('pt-BR')}</span>
            <span className="flex items-center gap-1 text-[13px] font-bold text-success mb-1">
              <ArrowUpRight size={14} /> +12,4%
            </span>
          </div>
        </div>

        <div className="bg-white rounded-[24px] border border-border-light p-6 lg:p-8 mb-6">
          <h2 className="text-[11px] font-bold text-text-muted uppercase tracking-wider mb-6">Fluxo do mês</h2>
          <div className="flex items-end gap-3 h-52">
            {monthlyData.map((data, i) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-[11px] text-text-muted font-semibold">
                  R$ {(data.value / 1000).toFixed(0)}k
                </span>
                <div
                  className={`w-full rounded-xl transition-all ${
                    i === monthlyData.length - 1
                      ? 'bg-gradient-to-t from-forest to-forest-light'
                      : 'bg-surface-muted hover:bg-sage-light/30'
                  }`}
                  style={{ height: `${(data.value / maxMonthly) * 100}%` }}
                />
                <span className="text-[11px] text-text-muted font-semibold">{data.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-2xl border border-border-light p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-success-light flex items-center justify-center">
                <TrendingUp size={16} className="text-success" />
              </div>
              <span className="text-[13px] text-text-muted font-medium">Recebido</span>
            </div>
            <p className="text-2xl font-bold text-charcoal">R$ {stats.received.toLocaleString('pt-BR')}</p>
          </div>

          <div className="bg-white rounded-2xl border border-border-light p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-info-light flex items-center justify-center">
                <Clock size={16} className="text-info" />
              </div>
              <span className="text-[13px] text-text-muted font-medium">A receber</span>
            </div>
            <p className="text-2xl font-bold text-charcoal">R$ {stats.toReceive.toLocaleString('pt-BR')}</p>
          </div>

          <div className="bg-white rounded-2xl border border-border-light p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-danger-light flex items-center justify-center">
                <AlertTriangle size={16} className="text-danger" />
              </div>
              <span className="text-[13px] text-text-muted font-medium">Em atraso</span>
            </div>
            <p className="text-2xl font-bold text-charcoal">R$ {stats.overdue.toLocaleString('pt-BR')}</p>
          </div>
        </div>

        <div className="bg-white rounded-[20px] border border-border-light p-6">
          <h2 className="text-[11px] font-bold text-text-muted uppercase tracking-wider mb-4">Recebimentos recentes</h2>
          <div className="space-y-1">
            {recentPayments.map((payment) => (
              <div key={payment.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-hover/50 transition-colors">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-forest to-sage flex items-center justify-center text-white text-[10px] font-bold">
                  {payment.patientName.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-charcoal truncate">{payment.patientName}</p>
                  <p className="text-[11px] text-text-muted">{payment.service}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[14px] font-bold text-success">R$ {payment.value}</p>
                  <p className="text-[10px] text-text-muted font-semibold uppercase">{paymentMethodLabels[payment.paymentMethod || '']}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}
