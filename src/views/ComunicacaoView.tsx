import React, { useState } from 'react';
import { MagicEditor } from '../components/MagicEditor';
import { Mail, Send, History, Sparkles, Filter } from 'lucide-react';

export const ComunicacaoView: React.FC = () => {
  const [view, setView] = useState<'create' | 'history'>('create');

  const handleSave = (content: string) => {
    console.log("Saving announcement:", content);
    alert("Comunicado salvo com sucesso!");
    setView('history');
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Comunicação e Mural</h1>
          <p className="text-slate-500 text-sm mt-1">Crie comunicados impactantes usando nossa inteligência artificial.</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => setView('history')}
            className={`flex items-center px-4 py-2 rounded-xl text-sm font-bold transition-all ${
              view === 'history' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <History size={18} className="mr-2" />
            Histórico
          </button>
          <button 
            onClick={() => setView('create')}
            className={`flex items-center px-4 py-2 rounded-xl text-sm font-bold transition-all ${
              view === 'create' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Sparkles size={18} className="mr-2" />
            Novo Comunicado
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          {view === 'create' ? (
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <div className="mb-6 pb-6 border-b border-slate-100 flex flex-col space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Título do Comunicado</label>
                    <input 
                      type="text" 
                      placeholder="Ex: Manutenção Preventiva dos Elevadores"
                      className="w-full text-xl font-bold text-slate-900 outline-none placeholder:text-slate-200"
                    />
                  </div>
                  <div className="flex space-x-4">
                    <div className="flex-1 space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Destinatários</label>
                      <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium outline-none">
                        <option>Todos os Blocos</option>
                        <option>Somente Bloco A</option>
                        <option>Somente Bloco B</option>
                        <option>Somente Proprietários</option>
                      </select>
                    </div>
                    <div className="flex-1 space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Prioridade</label>
                      <div className="flex space-x-2">
                        {['Normal', 'Alta', 'Urgente'].map((p) => (
                          <button key={p} className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:border-blue-500/30 hover:text-blue-600 transition-all">
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">Conteúdo</label>
                <MagicEditor onSave={handleSave} />
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-bold text-slate-900">Enviados Recentemente</h3>
                    <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                        <Filter size={18} />
                    </button>
                </div>
                <div className="divide-y divide-slate-100">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="p-6 hover:bg-slate-50 transition-colors cursor-pointer group">
                             <div className="flex items-start justify-between">
                                <div className="space-y-1">
                                    <div className="flex items-center space-x-2">
                                        <h4 className="font-bold text-slate-800">Circular {i}: Reforma Áreas Comuns</h4>
                                        <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Público</span>
                                    </div>
                                    <p className="text-sm text-slate-500 line-clamp-1">Gostaria de informar que a partir de amanhã iniciaremos a pintura das áreas de lazer...</p>
                                    <div className="flex items-center space-x-4 pt-2 text-xs font-medium text-slate-400">
                                        <span>Há {i * 2} dias</span>
                                        <span>•</span>
                                        <span>Enviado por Síndico</span>
                                        <span>•</span>
                                        <span className="flex items-center"><Send size={12} className="mr-1" /> 142 leituras</span>
                                    </div>
                                </div>
                                <History size={16} className="text-slate-200 group-hover:text-blue-400 transition-colors" />
                             </div>
                        </div>
                    ))}
                </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
            <div className="bg-blue-600 p-6 rounded-2xl shadow-lg shadow-blue-500/20 text-white relative overflow-hidden">
                <div className="relative z-10">
                    <h4 className="font-bold mb-2">Dica de Escrita</h4>
                    <p className="text-xs text-blue-100 leading-relaxed">
                        Comunicados objetivos e com listas de itens (bullets) têm 40% mais visualização pelos moradores. Use a AI para formatar!
                    </p>
                </div>
                <Sparkles size={64} className="absolute -bottom-4 -right-4 text-blue-500 opacity-20" />
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-900 mb-4 text-sm">Resumo da Semana</h4>
                <div className="space-y-4">
                    <div className="flex justify-between items-end border-b border-slate-100 pb-3">
                        <div>
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Enviados</p>
                            <p className="text-xl font-bold text-slate-800">12</p>
                        </div>
                        <span className="text-[10px] text-green-600 font-bold">+2 este mês</span>
                    </div>
                    <div className="flex justify-between items-end pb-3">
                        <div>
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Taxa de Leitura</p>
                            <p className="text-xl font-bold text-slate-800">74%</p>
                        </div>
                        <span className="text-[10px] text-blue-600 font-bold">Média Alta</span>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
