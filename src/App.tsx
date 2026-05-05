/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { DashboardLayout } from './components/DashboardLayout';
import { DashboardView } from './views/DashboardView';
import { PortariaView } from './views/PortariaView';
import { ComunicacaoView } from './views/ComunicacaoView';

export default function App() {
  const [activeId, setActiveId] = useState('dash');

  const renderContent = () => {
    switch (activeId) {
      case 'dash':
        return <DashboardView />;
      case 'port':
        return <PortariaView />;
      case 'comm':
        return <ComunicacaoView />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
            <div className="p-4 bg-slate-100 rounded-full">
              <span className="text-4xl">🏗️</span>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-bold text-slate-800">Módulo em Construção</h2>
              <p className="text-sm">Estamos trabalhando para trazer esta funcionalidade para o Condo360.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <DashboardLayout activeId={activeId} onNavigate={setActiveId}>
      {renderContent()}
    </DashboardLayout>
  );
}
