/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Condominium {
  id: string;
  name: string;
  cnpj: string;
  type: 'Residencial' | 'Comercial' | 'Misto';
  address: string;
  status: 'Ativo' | 'Inadimplente' | 'Bloqueado';
}

export interface Unit {
  id: string;
  code: string;
  block: string;
  residentName: string;
  status: 'Ocupada' | 'Vazia' | 'Em obra';
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'Baixa' | 'Média' | 'Alta' | 'Urgente';
  status: 'Aberto' | 'Em andamento' | 'Resolvido';
  createdAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
}
