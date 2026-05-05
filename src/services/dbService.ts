import { Condominium, Unit, Ticket, Announcement } from '../types';

class MockDB {
  condos: Condominium[] = [{
    id: '1',
    name: 'Edifício Horizon',
    cnpj: '12.345.678/0001-90',
    type: 'Residencial',
    address: 'Av. Paulista, 1000 - São Paulo, SP',
    status: 'Ativo'
  }];

  units: Unit[] = [
    { id: '1', code: '101', block: 'A', residentName: 'Ana Silva', status: 'Ocupada' },
    { id: '2', code: '102', block: 'A', residentName: '-', status: 'Vazia' },
    { id: '3', code: '103', block: 'A', residentName: 'Bruno Gomez', status: 'Em obra' },
  ];

  tickets: Ticket[] = [
    { id: '1', title: 'Luz queimada no corredor', description: 'Bloco B, andar 3', category: 'Elétrica', priority: 'Média', status: 'Aberto', createdAt: new Date().toISOString() },
    { id: '2', title: 'Vazamento garagem', description: 'Vaga 45', category: 'Hidráulica', priority: 'Alta', status: 'Em andamento', createdAt: new Date().toISOString() },
  ];

  announcements: Announcement[] = [
    { id: '1', title: 'Manutenção Elevador', content: 'Elevador social bloco A estará em manutenção amanhã.', date: '2024-05-04', author: 'Síndico' },
  ];

  getDashboardStats() {
    return {
      totalUnits: this.units.length,
      occupiedUnits: this.units.filter(u => u.status === 'Ocupada').length,
      openTickets: this.tickets.filter(t => t.status === 'Aberto').length,
      recentOccurrences: 4,
      collectedDeliveries: 12,
    };
  }
}

export const dbService = new MockDB();
