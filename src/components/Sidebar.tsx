import React from 'react';
import { NAV_ITEMS } from '@/src/lib/navigation';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface SidebarProps {
  activeId: string;
  onNavigate: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeId, onNavigate }) => {
  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen border-r border-slate-800">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl magic-sparkle flex items-center justify-center text-white">
          <Sparkles size={24} />
        </div>
        <span className="text-xl font-bold text-white tracking-tight">Condo360</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            id={`nav-${item.id}`}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group",
              activeId === item.id 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-500/20" 
                : "hover:bg-slate-800 hover:text-white"
            )}
          >
            <item.icon className={cn(
              "mr-4 h-5 w-5",
              activeId === item.id ? "text-white" : "text-slate-400 group-hover:text-white"
            )} />
            {item.title}
          </button>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Status do Plano</p>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-white">Plano Pro</span>
            <span className="text-[10px] bg-green-500/10 text-green-500 px-2 py-0.5 rounded-full border border-green-500/20">Ativo</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
