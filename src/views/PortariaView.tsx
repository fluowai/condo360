import React, { useState } from 'react';
import { Package, UserCheck, Clock, Plus, Search, Filter, ShieldCheck, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export const PortariaView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'access' | 'deliveries'>('access');

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Portaria 360</h1>
          <p className="text-slate-500 text-sm mt-1">Controle de acessos, encomendas e segurança em tempo real.</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors shadow-sm">
            <Package size={18} className="mr-2 text-slate-400" />
            Nova Encomenda
          </button>
          <button className="flex items-center px-4 py-2 bg-blue-600 rounded-xl text-sm font-bold text-white hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20">
            <Plus size={18} className="mr-2" />
            Registrar Acesso
          </button>
        </div>
      </div>

      <div className="flex space-x-1 p-1 bg-slate-200/50 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab('access')}
          className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
            activeTab === 'access' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Entradas e Saídas
        </button>
        <button
          onClick={() => setActiveTab('deliveries')}
          className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${
            activeTab === 'deliveries' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Encomendas
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div className="relative flex-1 max-w-sm">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Filtrar por nome, placa ou unidade..."
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 rounded-lg text-sm outline-none border border-transparent focus:border-blue-500/30 transition-all font-medium"
                />
              </div>
              <button className="p-2 text-slate-400 hover:text-slate-600">
                <Filter size={18} />
              </button>
            </div>
            
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                  <th className="px-6 py-4">Pessoa / Veículo</th>
                  <th className="px-6 py-4">Unidade</th>
                  <th className="px-6 py-4">Tipo</th>
                  <th className="px-6 py-4">Entrada</th>
                  <th className="px-6 py-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { name: "Carlos Oliveira", meta: "Visitante • ABC-1234", unit: "101-A", type: "Visitante", time: "Há 12 min", status: "In", icon: UserCheck },
                  { name: "iFood - Rafael", meta: "Moto • Delivery", unit: "402-B", type: "Serviço", time: "Há 25 min", status: "In", icon: Clock },
                  { name: "Maria Clara", meta: "Morador • XYZ-9876", unit: "205-A", type: "Morador", time: "Há 42 min", status: "In", icon: UserCheck },
                ].map((row, i) => (
                  <tr key={i} className="group hover:bg-slate-50/50 transition-colors cursor-pointer">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                          <row.icon size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{row.name}</p>
                          <p className="text-xs text-slate-400 font-medium">{row.meta}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded-md">{row.unit}</span>
                    </td>
                    <td className="px-6 py-4">
                       <span className={`text-[10px] font-bold uppercase py-0.5 px-2 rounded-full border ${
                         row.type === 'Morador' ? 'text-blue-600 border-blue-200 bg-blue-50' : 'text-orange-600 border-orange-200 bg-orange-50'
                       }`}>
                         {row.type}
                       </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-medium text-slate-500">{row.time}</p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-blue-600 p-1">
                        <ChevronRight size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
           <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white shadow-lg shadow-blue-500/30">
                <ShieldCheck size={32} />
              </div>
              <h4 className="font-bold text-slate-900">Segurança Ativa</h4>
              <p className="text-xs text-slate-400 mt-1">Nenhum alerta de segurança nas últimas 24 horas.</p>
              <button className="w-full mt-6 py-2 bg-slate-100 text-slate-900 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors">
                Relatório de Segurança
              </button>
           </div>

           <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
             <h4 className="font-bold text-slate-900 mb-4 text-sm">Lista de Bloqueio</h4>
             <div className="space-y-3">
               {[1, 2].map(i => (
                 <div key={i} className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-red-100">
                    <div>
                      <p className="text-xs font-bold text-red-900">Empresa Fake</p>
                      <p className="text-[10px] text-red-600 mt-0.5 font-medium">Motivo: Tentativa de Golpe</p>
                    </div>
                    <ShieldCheck size={14} className="text-red-400" />
                 </div>
               ))}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};
