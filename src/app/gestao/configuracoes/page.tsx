'use client';

import { useState } from 'react';
import { ArrowLeft, Bell, Palette, Globe, Shield, Save } from 'lucide-react';
import TopNav from '@/components/TopNav';
import CommandPalette from '@/components/CommandPalette';
import Link from 'next/link';

const settingSections = [
  {
    title: 'Notificações',
    icon: Bell,
    gradient: 'from-forest to-forest-light',
    settings: [
      { label: 'Alerta de próximo atendimento', description: 'Notificar 10 minutos antes', enabled: true },
      { label: 'Paciente aguardando', description: 'Notificar quando paciente faz check-in', enabled: true },
      { label: 'Pagamento pendente', description: 'Notificar cobranças atrasadas', enabled: true },
    ],
  },
  {
    title: 'Aparência',
    icon: Palette,
    gradient: 'from-sage to-sage-light',
    settings: [
      { label: 'Modo escuro', description: 'Alternar tema da interface', enabled: false },
      { label: 'Compacto', description: 'Reduzir espaçamentos', enabled: false },
    ],
  },
  {
    title: 'Idioma e Região',
    icon: Globe,
    gradient: 'from-champagne to-champagne-light',
    settings: [
      { label: 'Idioma', description: 'Português (Brasil)', enabled: false },
      { label: 'Fuso horário', description: 'America/Sao_Paulo', enabled: false },
    ],
  },
  {
    title: 'Segurança',
    icon: Shield,
    gradient: 'from-danger to-danger/80',
    settings: [
      { label: 'Autenticação em duas etapas', description: 'Adicionar camada extra de segurança', enabled: false },
      { label: 'Sessão automática', description: 'Encerrar após 30 minutos de inatividade', enabled: true },
    ],
  },
];

export default function ConfiguracoesPage() {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <div className="min-h-screen bg-ivory">
      <TopNav onCommandPaletteOpen={() => setCommandOpen(true)} />

      <div className="px-5 lg:px-8 py-6 max-w-[1400px] mx-auto">
        <Link href="/gestao" className="inline-flex items-center gap-2 text-[13px] font-medium text-text-muted hover:text-text mb-5 transition-colors">
          <ArrowLeft size={15} />
          Gestão
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-serif text-3xl text-charcoal">Configurações</h1>
            <p className="text-text-secondary text-[14px] mt-1">Personalize o sistema</p>
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest text-white text-[13px] font-semibold hover:bg-forest-dark transition-all shadow-sm shadow-forest/20 self-start">
            <Save size={15} />
            Salvar alterações
          </button>
        </div>

        <div className="space-y-6">
          {settingSections.map((section) => {
            const Icon = section.icon;
            return (
              <div key={section.title} className="bg-white rounded-[24px] border border-border-light overflow-hidden">
                <div className="p-6 border-b border-border-light">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${section.gradient} flex items-center justify-center`}>
                      <Icon size={16} className="text-white" />
                    </div>
                    <h3 className="font-bold text-[15px] text-charcoal">{section.title}</h3>
                  </div>
                </div>
                <div className="divide-y divide-border-light/50">
                  {section.settings.map((setting) => (
                    <div key={setting.label} className="px-6 py-4 flex items-center justify-between">
                      <div>
                        <p className="text-[13px] font-semibold text-charcoal">{setting.label}</p>
                        <p className="text-[11px] text-text-muted font-medium mt-0.5">{setting.description}</p>
                      </div>
                      {setting.enabled !== undefined && (
                        <div className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${
                          setting.enabled ? 'bg-forest' : 'bg-border'
                        }`}>
                          <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all shadow-sm ${
                            setting.enabled ? 'left-[20px]' : 'left-0.5'
                          }`} />
                        </div>
                      )}
                    </div>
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
