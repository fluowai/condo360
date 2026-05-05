import React from 'react';
import { dbService } from '@/src/services/dbService';
import { Users, ClipboardList, ShieldAlert, Package, TrendingUp, Building } from 'lucide-react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const stats = dbService.getDashboardStats();

const charData = [
  { name: 'Seg', chamados: 4, encomendas: 12 },
  { name: 'Ter', chamados: 6, encomendas: 18 },
  { name: 'Qua', chamados: 3, encomendas: 15 },
  { name: 'Qui', chamados: 7, encomendas: 22 },
  { name: 'Sex', chamados: 5, encomendas: 28 },
  { name: 'Sáb', chamados: 2, encomendas: 14 },
  { name: 'Dom', chamados: 1, encomendas: 8 },
];

export const DashboardView: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Visão Geral 360</h1>
        <p className="text-slate-500 text-sm mt-1">Bem-vindo de volta! Aqui estão os destaques do Edifício Horizon.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Unidades Ativas', value: stats.occupiedUnits, total: stats.totalUnits, icon: Building, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Chamados Abertos', value: stats.openTickets, icon: ClipboardList, color: 'text-orange-600', bg: 'bg-orange-50' },
          { label: 'Ocorrências Recentes', value: stats.recentOccurrences, icon: ShieldAlert, color: 'text-red-600', bg: 'bg-red-50' },
          { label: 'Encomendas Pendentes', value: stats.collectedDeliveries, icon: Package, color: 'text-green-600', bg: 'bg-green-50' },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -4 }}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">+12%</span>
            </div>
            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
            <div className="flex items-baseline space-x-1 mt-1">
              <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
              {stat.total && <span className="text-slate-400 text-sm">/ {stat.total}</span>}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-bold text-slate-900">Fluxo Semanal</h3>
              <p className="text-xs text-slate-500">Volume de chamados e encomendas</p>
            </div>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-xs font-medium text-slate-500">Encomendas</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                <span className="text-xs font-medium text-slate-500">Chamados</span>
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                />
                <Bar dataKey="encomendas" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={32} />
                <Bar dataKey="chamados" fill="#e2e8f0" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-xl text-white">
          <div className="flex items-center space-x-2 mb-6">
            <TrendingUp size={20} className="text-blue-400" />
            <h3 className="font-bold">Finanças do Mês</h3>
          </div>
          <div className="space-y-6">
            <div>
              <p className="text-slate-400 text-sm font-medium">Receita Prevista</p>
              <h2 className="text-3xl font-bold mt-1">R$ 142.500,00</h2>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '82%' }}
                className="h-full bg-blue-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Arrecadado</p>
                <p className="text-lg font-bold text-slate-100">82%</p>
              </div>
              <div>
                <p className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">Inadimplência</p>
                <p className="text-lg font-bold text-red-400">18%</p>
              </div>
            </div>
            <div className="pt-6 border-t border-slate-800">
              <button className="w-full py-3 bg-blue-600 rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors">
                Ver Relatório Completo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
