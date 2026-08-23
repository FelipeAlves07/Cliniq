'use client';

import { useState } from 'react';
import { ArrowLeft, Calendar, Users, Stethoscope, CreditCard, BarChart3, Clock, Download } from 'lucide-react';
import TopNav from '@/components/TopNav';
import CommandPalette from '@/components/CommandPalette';
import Link from 'next/link';

const reportCategories = [
  {
    title: 'Agenda',
    icon: Calendar,
    gradient: 'from-forest to-forest-light',
    reports: ['Ocupação por período', 'Horários mais movimentados', 'Distribuição por profissional'],
  },
  {
    title: 'Atendimentos',
    icon: Stethoscope,
    gradient: 'from-sage to-sage-light',
    reports: ['Total por período', 'Taxa de comparecimento', 'Cancelamentos'],
  },
  {
    title: 'Pacientes',
    icon: Users,
    gradient: 'from-champagne to-champagne-light',
    reports: ['Novos por período', 'Pacientes recorrentes', 'Origem dos agendamentos'],
  },
  {
    title: 'Financeiro',
    icon: CreditCard,
    gradient: 'from-success to-success/80',
    reports: ['Receita por período', 'Ticket médio', 'Formas de pagamento'],
  },
  {
    title: 'Ocupação',
    icon: BarChart3,
    gradient: 'from-info to-info/80',
    reports: ['Taxa de ocupação por sala', 'Horários de pico', 'Disponibilidade'],
  },
  {
    title: 'Profissionais',
    icon: Clock,
    gradient: 'from-danger to-danger/80',
    reports: ['Produtividade', 'Receita por profissional', 'Agenda semanal'],
  },
];

export default function RelatoriosPage() {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ivory">
      <TopNav onCommandPaletteOpen={() => setCommandOpen(true)} />

      <div className="px-5 lg:px-8 py-6 max-w-[1400px] mx-auto">
        <Link href="/gestao" className="inline-flex items-center gap-2 text-[13px] font-medium text-text-muted hover:text-text mb-5 transition-colors">
          <ArrowLeft size={15} />
          Gestão
        </Link>

        <div className="mb-8">
          <h1 className="font-serif text-3xl text-charcoal">Relatórios</h1>
          <p className="text-text-secondary text-[14px] mt-1">Central de relatórios e análises</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reportCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div key={category.title} className="bg-white rounded-[20px] border border-border-light p-6 hover:shadow-lg hover:shadow-black/5 transition-all">
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center`}>
                    <Icon size={16} className="text-white" />
                  </div>
                  <h3 className="font-bold text-[15px] text-charcoal">{category.title}</h3>
                </div>

                <div className="space-y-1.5">
                  {category.reports.map((report) => (
                    <button
                      key={report}
                      className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-surface-hover transition-colors text-left group"
                    >
                      <span className="text-[13px] text-text-secondary font-medium group-hover:text-text transition-colors">{report}</span>
                      <Download size={13} className="text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
    </div>
  );
}
