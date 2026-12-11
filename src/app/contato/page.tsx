'use client';

import { useState } from 'react';
import { CheckCircle2, Mail, AlertCircle } from 'lucide-react';

export default function ContatoPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const formData = new FormData(e.currentTarget);
    formData.append('access_key', 'a80b7e0b-8318-4e65-a3ad-be694be696f6');
    formData.append('subject', 'Novo Pedido de Orçamento — Pereira Anthony Co.');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Coluna Esquerda */}
        <div className="lg:col-span-5 space-y-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
            Contato & Orçamentos
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-white">
            Inicie uma conversa técnica.
          </h1>
          <p className="text-zinc-400 leading-relaxed text-sm">
            Preencha os detalhes básicos do seu projeto. Analisaremos sua necessidade e retornaremos com os próximos passos para uma reunião de alinhamento ou proposta.
          </p>

        <div className="pt-6 border-t border-zinc-900 space-y-4 text-sm">
            <div className="flex items-center gap-3 text-zinc-300">
              <Mail size={16} className="text-zinc-500" />
              <a href="mailto:contato.anthonypereira@gmail.com" className="hover:text-white">
                contato.anthonypereira@gmail.com
              </a>
            </div>
            <div className="flex flex-col gap-2.5 pt-2 text-zinc-400">
              <a
                href="https://www.instagram.com/pereiraanthony.co"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram Profissional (@pereiraanthony.co) ↗
              </a>
              <a
                href="https://www.instagram.com/zfelipeanthony"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram Pessoal (@zfelipeanthony) ↗
              </a>
            </div>
          </div>
          </div>

        {/* Coluna Direita */}
        <div className="lg:col-span-7">
          {status === 'success' ? (
            <div className="p-10 border border-zinc-700 bg-zinc-900/40 space-y-4">
              <CheckCircle2 size={32} className="text-zinc-100" />
              <h2 className="text-2xl font-semibold text-white">
                Solicitação recebida com sucesso.
              </h2>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Agradecemos o contato com a <strong className="text-white">Pereira Anthony Co.</strong>
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed">
                <strong>Próximo passo:</strong> Nossa equipe revisará as informações enviadas e responderá por e-mail ou WhatsApp em até 2 dias úteis.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-4 text-xs underline text-zinc-400 hover:text-white"
              >
                Enviar outra solicitação
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-8 sm:p-10 border border-zinc-800 bg-zinc-900/20 space-y-6"
            >
              {/* Campo anti-spam oculto */}
              <input type="checkbox" name="botcheck" className="hidden" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    Nome *
                  </label>
                  <input
                    type="text"
                    name="Nome"
                    required
                    placeholder="Seu nome completo"
                    className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-zinc-500"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    Empresa *
                  </label>
                  <input
                    type="text"
                    name="Empresa"
                    required
                    placeholder="Nome da empresa"
                    className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-zinc-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    E-mail profissional *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="voce@empresa.com"
                    className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-zinc-500"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    Telefone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    name="Telefone"
                    required
                    placeholder="(00) 00000-0000"
                    className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-zinc-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                  Tipo de projeto *
                </label>
                <select
                  name="Tipo_de_Projeto"
                  required
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-zinc-500"
                >
                  <option value="Website Institucional / Landing Page">Website Institucional / Landing Page</option>
                  <option value="Sistema Web / Dashboard">Sistema Web / Dashboard</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Automação de Processos">Automação de Processos</option>
                  <option value="Digital Care (Manutenção)">Digital Care (Manutenção)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                  Descrição do projeto *
                </label>
                <textarea
                  name="Descricao"
                  required
                  rows={4}
                  placeholder="Descreva brevemente o objetivo, funcionalidades desejadas ou problema que precisa resolver..."
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-zinc-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    Faixa de orçamento (Opcional)
                  </label>
                  <select
                    name="Orcamento"
                    className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 text-sm text-zinc-300 focus:outline-none focus:border-zinc-500"
                  >
                    <option value="Não informado">Prefiro definir após escopo</option>
                    <option value="Até R$ 1.000">Até R$ 1.000</option>
                    <option value="R$ 2.000 a R$ 6.000">R$ 2.000 a R$ 6.000</option>
                    <option value="R$ 7.000 a R$ 15.000">R$ 7.000 a R$ 15.000</option>
                    <option value="Acima de R$ 15.000">Acima de R$ 15.000</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    Prazo estimado (Opcional)
                  </label>
                  <input
                    type="text"
                    name="Prazo"
                    placeholder="Ex: 30 dias, próximo trimestre..."
                    className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 text-sm text-white focus:outline-none focus:border-zinc-500"
                  />
                </div>
              </div>

              {status === 'error' && (
                <div className="flex items-center gap-2 text-xs text-red-400">
                  <AlertCircle size={15} />
                  <span>Erro ao enviar. Verifique sua conexão ou envie direto por e-mail.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full sm:w-auto px-8 py-3.5 bg-zinc-100 text-zinc-950 font-medium text-sm hover:bg-white transition-colors rounded-sm disabled:opacity-50"
              >
                {status === 'loading' ? 'Enviando...' : 'Enviar solicitação'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}